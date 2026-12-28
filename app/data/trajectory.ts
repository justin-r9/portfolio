export interface TrajectoryEntry {
  period: string;
  role: string;
  org: string;
  summary: string;
}

export const TRAJECTORY: TrajectoryEntry[] = [
  {
    period: "2022 – Aug 2028",
    role: "500L M.B.B.S. Candidate",
    org: "University of Nigeria, Enugu Campus (UNEC)",
    summary:
      "Clinical training in Medicine & Surgery (passed 2nd MB Professional Examinations) while building web software and internal tools.",
  },
  {
    period: "Oct 2026 – Present",
    role: "Member, House of Representatives",
    org: "Student Union Government (SUG), UNEC",
    summary:
      "Serving in the Student Union Government House of Representatives at the University of Nigeria, Enugu Campus.",
  },
  {
    period: "2026",
    role: "Thanksgiving Chairman (2nd MB Thanksgiving)",
    org: "FECAMDS, UNEC",
    summary:
      "Chaired the planning committee for the 2026 2nd MB Thanksgiving service.",
  },
  {
    period: "2026",
    role: "Deputy Local Officer, SCOPH",
    org: "NiMSA / UNMSA",
    summary:
      "Served as Deputy Local Officer for the Standing Committee on Public Health (SCOPH), supporting campus public health campaigns and student coordination.",
  },
  {
    period: "2025",
    role: "Chief of Staff",
    org: "South-East NiMSA Emerging Leaders Forum (NiMSA ELF)",
    summary:
      "Directed administrative operations for the zonal executive council and coordinated logistics for regional leadership summits.",
  },
  {
    period: "2025",
    role: "Deputy Campus Representative",
    org: "NiMSA ELF, UNMSA",
    summary:
      "Co-managed campus-level NiMSA ELF activities for UNMSA, represented UNEC at zonal and national caucuses, and hosted a 2nd MB mental-health webinar.",
  },
  {
    period: "2024 – 2025",
    role: "Director of Academics (200L–300L MBBS)",
    org: "Class of 2028, UNN College of Medicine",
    summary:
      "Elected academic liaison for 450+ MBBS students across 200L and 300L, coordinating peer-led Anatomy, Physiology, and Biochemistry tutorials and maintaining the class digital library.",
  },
  {
    period: "2024",
    role: "Director of Academics",
    org: "FYMDSA (First Year Medical & Dental Students Association), UNN",
    summary:
      "Served as academic liaison for 150+ first-year medical and dental students, running Physics and Chemistry tutorials, building the digital study library, and organizing the end-of-session debate and awards.",
  },
  {
    period: "2024 – 2025",
    role: "Clinical & Public Health Screening Volunteer",
    org: "UNMSA / FYMDSA Health Drives",
    summary:
      "Performed Hepatitis A/B/C and HIV rapid diagnostic tests (RDTs), patient intake, and pre-screening counseling during high-volume campus campaigns.",
  },
  {
    period: "Jul – Aug 2021",
    role: "Volunteer Caregiver",
    org: "Holy Child Motherless Babies Centre, Enugu",
    summary:
      "Tutored resident children in Mathematics, English, and Moral Education and supported daily facility operations.",
  },
];

export const EVERYDAY_STACK = [
  { group: "Interface & Web", items: ["TypeScript", "React Router v7", "Next.js", "Astro", "Tailwind CSS v4"] },
  { group: "Edge & Data", items: ["Cloudflare Workers", "Cloudflare D1 / R2", "Neon Postgres", "Drizzle ORM", "Turnstile"] },
  { group: "AI & Scientific", items: ["Python", "scipy", "Workers AI", "RunPod Serverless", "SPSS"] },
  { group: "Daily Workflow", items: ["Antigravity", "Git / GitHub", "Wrangler", "Lichess"] },
];
