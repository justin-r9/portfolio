import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { AMOLED_POSTMORTEM } from "~/data/amoled-article";
import { buildMeta } from "~/lib/meta";

export function meta() {
  return buildMeta({
    title: "The 36°C Wallpaper Bug (AMOLED VESA DSC Forensics) — Chinonye Iyidobi",
    description: AMOLED_POSTMORTEM.subtitle,
    path: "/writing/amoled-dsc-forensics",
    ogImage: "/og/amoled-dsc-forensics.png",
    type: "article",
  });
}

export default function AmoledForensicsPage() {
  return (
    <main className="annual-container py-10 md:py-14">
      <Link
        to="/writing"
        className="inline-flex items-center gap-1.5 text-[13px] ink-tertiary no-underline hover:text-[var(--accent)] mb-8"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
        Back to writing
      </Link>

      <article className="max-w-3xl">
        <header className="pb-8 rule-heavy">
          <div className="text-[13px] tnum flex flex-wrap gap-3 mb-4">
            <span className="ink-accent font-medium">Hardware postmortem</span>
            <span className="ink-tertiary">{AMOLED_POSTMORTEM.published}</span>
            <span className="ink-tertiary">{AMOLED_POSTMORTEM.readTime}</span>
          </div>
          <h1
            className="font-serif text-[clamp(2.5rem,5.4vw,4.2rem)] leading-[0.98] tracking-[-0.02em] ink-primary mb-5"
            style={{ viewTransitionName: "essay-title-amoled" }}
          >
            {AMOLED_POSTMORTEM.title}
          </h1>
          <p className="text-[18px] leading-[1.58] ink-secondary max-w-[60ch]">
            {AMOLED_POSTMORTEM.subtitle}
          </p>
        </header>

        {/* Key Numbers Strip */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 rule-hairline m-0 tnum">
          {AMOLED_POSTMORTEM.summaryMetrics.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-[10.5px] uppercase ink-tertiary mb-1">{m.label}</dt>
              <dd className="m-0 font-mono text-[20px] font-semibold ink-primary">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="prose-essay mt-8">
          <p>
            After shattering a TECNO PHANTOM X2 Pro 5G (Dimensity 9000) and installing an aftermarket
            AMOLED panel, the phone turned unreliable overnight. Mid-scroll, the screen would drop to
            black while music kept playing for a few seconds, hang hard, and reboot.
          </p>
          <p>
            The confusing part was what refused to fail: the boot logo always lit up even when warm,
            and mirroring over USB with <code>scrcpy --turn-screen-off</code> ran smoothly for hours.
            Charging heat made crashes drastically worse, yet skin sensors sat at 45.8°C, well below
            Android&apos;s thermal cutoffs.
          </p>

          <h2>1. Reading the black-box traces</h2>
          <p>
            Pulling a Perfetto trace and kernel crash logs (<code>SYSTEM_LAST_KMSG</code>) narrowed
            the fault fast. The GPU delivered every frame on time, memory stayed clean, and
            <code>audioserver</code> kept running in the dark:
          </p>
          <pre>
{`PrevGpuFrameMissed = 0
smi hang: 0
SurfaceFlinger: blocked in Fence::waitForever (longest live hang: 17.87 min)
NT37701A vendor driver: esd_check_enable = 0   // panel recovery disabled from factory`}
          </pre>
          <p>
            Android&apos;s compositor was freezing indefinitely waiting on a display sync pulse that
            never came back from the replacement Novatek <code>NT37701A</code> display IC.
          </p>

          <h2>2. Turning hard reboots into 0.6s blinks</h2>
          <p>
            Moving to clean PixelOS 15 with KernelSU enabled direct patching of the display stack:
          </p>
          <pre>
{`1. Patched libui.so / libsync.so so SurfaceFlinger stopped waitForever deadlocks
2. Enabled ESD check in kernel .ko (~100 ms fast panel re-init)
3. Dropped Command Mode link speed from 864 Mbps (120 Hz) to 640 Mbps (60 Hz)
4. Added 350 ms wake-up settle delay, switched HWUI to skiagl
5. Disabled MediaTek Idle Manager micro-sleep (MTK_DRM_OPT_IDLE_MGR=0)`}
          </pre>
          <p>
            Cool-temperature crashes dropped to zero. Heavy 3D games and benchmarks at 38–39°C ran
            for over an hour without a single blink. Yet when warm, the phone still blinked, and
            cross-referencing kernel timestamps against Android window events exposed an absurd
            correlation: <strong>all 39 of 39 warm crashes happened strictly while the wallpaper was
            visible</strong> (Home screen, Recents, or Notification Shade).
          </p>

          <h2>3. Controlled elimination matrix</h2>
          <div className="overflow-x-auto my-6">
            <table className="w-full border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b-2 border-[var(--rule-heavy)] font-mono text-[11px] uppercase ink-tertiary">
                  <th className="py-2.5 pr-4">Isolated A/B Test</th>
                  <th className="py-2.5 pr-4">Observed Result</th>
                  <th className="py-2.5">What It Proved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {AMOLED_POSTMORTEM.eliminationTable.map((row) => (
                  <tr key={row.test}>
                    <td className="py-3 pr-4 font-medium ink-primary align-top">{row.test}</td>
                    <td className="py-3 pr-4 font-mono text-[12px] ink-accent align-top tnum">
                      {row.result}
                    </td>
                    <td className="py-3 ink-secondary align-top">{row.conclusion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>4. The root cause: synthetic film grain vs 3:1 VESA DSC 1.1</h2>
          <p>
            Pulling the actual 6.72 MB PNG off <code>/data/system/users/0/wallpaper</code> and running
            a pixel-delta audit revealed the culprit: <strong>99.26% of adjacent pixels differed</strong>,
            with <strong>66.88% jumping by more than 8 RGB steps every single pixel</strong>. That was
            artificial film grain spread across all 2.5 million pixels.
          </p>
          <p>
            The panel receives every <code>1080×2400</code> frame compressed 3:1 using VESA Display
            Stream Compression (DSC 1.1). DSC assumes neighboring pixels share predictable gradients.
            Full-screen noise defeats spatial prediction on nearly every pixel simultaneously. Above
            36°C, worst-case sustained DSC decoding tripped the aftermarket <code>NT37701A</code>{" "}
            chip roughly once per second.
          </p>
          <p>
            Smoothing that invisible grain (66.88% harsh jumps down to 1.01%) kept the exact same
            artwork and dropped brownouts to <strong>zero</strong> up to 40°C at 100% brightness.
            Re-testing 120 Hz confirmed the decoder margin precisely: clean UI stayed stable at
            40°C, while dense grass and crowd textures tripped 28 brownouts at 39°C under the halved
            <code>8.33 ms</code> frame budget (whereas 60 Hz gives <code>16.67 ms</code>).
          </p>

          <h2>5. Peeling back every workaround (v1 → v4)</h2>
          <div className="space-y-3 my-5">
            {AMOLED_POSTMORTEM.milestones.map((m) => (
              <div
                key={m.version}
                className="surface-plate rounded-[6px] p-4 grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-2 sm:gap-4"
              >
                <div className="font-mono text-[12px] font-semibold ink-accent tnum">
                  {m.version} · {m.state}
                </div>
                <div className="text-[14px] ink-secondary leading-relaxed">{m.change}</div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
