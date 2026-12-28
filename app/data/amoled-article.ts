export const AMOLED_POSTMORTEM = {
  slug: "amoled-dsc-forensics",
  title: "The 36°C Wallpaper Bug",
  subtitle:
    "How invisible synthetic film grain in a wallpaper PNG crashed an aftermarket AMOLED display's 3:1 VESA DSC hardware decompressor, proven 147 out of 147 times.",
  published: "November 2026",
  readTime: "7 min read",
  tags: ["Linux Kernel", "MIPI DSI", "VESA DSC 1.1", "Perfetto", "Hardware Forensics"],
  summaryMetrics: [
    { label: "Warm Crash Match", value: "147 / 147", note: "strictly when wallpaper was visible" },
    { label: "Noisy Pixels", value: "99.26%", note: "66.88% jumped >8 RGB steps per pixel" },
    { label: "After De-Grain", value: "1.01%", note: "0 brownouts up to 40°C @ 60 Hz" },
    { label: "Longest Live Hang", value: "17.87 min", note: "SurfaceFlinger Fence::waitForever" },
  ],
  eliminationTable: [
    {
      test: "USB screen mirror (scrcpy --turn-screen-off)",
      result: "0 crashes over hours",
      conclusion: "SoC, RAM, and Android compositor stayed completely healthy.",
    },
    {
      test: "Register 0x0A MIPI BTA probe",
      result: "7/8 silent 1,024 ms timeout · 1/8 0xdf corruption",
      conclusion: "Total DDIC chip death (rolled probe back so blinks stayed 0.6s instead of 3s).",
    },
    {
      test: "Brightness droop (4.6% dim wallpaper vs 100% white Chrome)",
      result: "44 crashes dim · 0 crashes at 21.5× OLED current",
      conclusion: "Power rail droop cleared; crashed 0.75s after returning to dim home screen.",
    },
    {
      test: "Disable hardware plane scaling (MTK_DRM_OPT_RPO=0)",
      result: "46 crashes",
      conclusion: "Plane scaler innocent; pushed total wallpaper correlation to 147/147.",
    },
    {
      test: "De-grain 6.72 MB PNG wallpaper (66.88% → 1.01% jumps)",
      result: "0 brownouts up to 40°C @ 100% brightness",
      conclusion: "Synthetic grain was defeating 3:1 VESA DSC spatial prediction.",
    },
  ],
  milestones: [
    { version: "v1", state: "Capped · 40°C", change: "Disabled factory fence waitForever, enabled ESD ~100ms recovery, dropped idle-mgr micro-sleep, smoothed wallpaper." },
    { version: "v2", state: "Uncapped · 40°C", change: "Restored full Dimensity 9000 CPU/GPU clocks with zero brownouts." },
    { version: "v3", state: "Full Bright · 40°C", change: "Restored 100% factory 3,508 DBV panel brightness and kept a self-pruning 24h display logger." },
    { version: "v4", state: "Blurs On · 41°C", change: "Unlocked frosted SurfaceFlinger / SystemUI depth blurs with 0 brownouts across AnTuTu and blurred UI." },
  ],
};
