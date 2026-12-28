import fs from "node:fs";
import path from "node:path";

const ROOTS = ["app", "workers"];
const BANNED_CONTENT = [
  { regex: /\bsanity\b/i, rule: "no-sanity", msg: "Remove Sanity CMS leftovers" },
  { regex: /placehold\.co/i, rule: "no-placeholder-img", msg: "No placehold.co URLs" },
  { regex: /\b4\.95\b/, rule: "no-100l-gpa", msg: "Old 100L GPA (4.95) must stay removed" },
  { regex: /whatsmeow|wa-workstation/i, rule: "no-private-wa", msg: "WhatsApp workstation must not appear publicly" },
  { regex: /00 - Telegram Desktop|Class Transcriptions/i, rule: "no-private-transcripts", msg: "Private school transcript reference detected" },
  { regex: /\btransition-all\b/, rule: "no-transition-all", msg: "Specify explicit transition properties instead of transition-all" },
];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const files = ROOTS.flatMap((r) => walk(r));
const failures = [];

for (const file of files) {
  const rel = file.replace(/\\/g, "/");
  const isTsx = rel.endsWith(".tsx");
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;

    for (const check of BANNED_CONTENT) {
      if (check.regex.test(line)) {
        failures.push(`${rel}:${lineNo} [${check.rule}] ${check.msg} -> ${line.trim()}`);
      }
    }

    // Guard client .json() calls against non-JSON error responses
    if (isTsx && /\.json\(\)/.test(line) && !/\.json\(\)\.catch\(/.test(line)) {
      failures.push(`${rel}:${lineNo} [unguarded-json] Guard client .json() with .catch(() => ({})) -> ${line.trim()}`);
    }

    // Every JSX <img> should either declare onError or use local /favicon icon with width & height
    if (isTsx && /<img\b/.test(line)) {
      const block = lines.slice(idx, Math.min(lines.length, idx + 10)).join(" ");
      const isFavicon = /src=["']\/favicon/.test(block) && /width=/.test(block) && /height=/.test(block);
      if (!isFavicon && !/onError=/.test(block)) {
        failures.push(`${rel}:${lineNo} [img-onerror] Add onError fallback to <img> -> ${line.trim()}`);
      }
    }
  });
}

if (failures.length > 0) {
  console.error(`\ncheck:ui failed with ${failures.length} issue(s):\n`);
  for (const f of failures) console.error("  - " + f);
  process.exit(1);
}

console.log(`check:ui passed cleanly across ${files.length} file(s).`);
