export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  external?: boolean;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "x", label: "X / Twitter", handle: "@tvice_", href: "https://x.com/tvice_", external: true },
  { id: "github", label: "GitHub", handle: "justin-r9", href: "https://github.com/justin-r9", external: true },
  { id: "linkedin", label: "LinkedIn", handle: "iyidobice", href: "https://www.linkedin.com/in/iyidobice/", external: true },
  { id: "quora", label: "Quora", handle: "1.6M+ views", href: "https://www.quora.com/profile/Chinonye-32", external: true },
  { id: "lichess", label: "Lichess", handle: "justinr9", href: "https://lichess.org/@/justinr9", external: true },
  { id: "whatsapp", label: "WhatsApp", handle: "+234 816 645 4746", href: "https://wa.me/2348166454746", external: true },
  { id: "email", label: "Email", handle: "contact@iyidobi.com", href: "mailto:contact@iyidobi.com", external: false },
];

export const QUORA_HIGHLIGHTS = {
  username: "Chinonye",
  followers: 482,
  following: 34,
  totalViews: "1.6M+",
  profileUrl: "https://www.quora.com/profile/Chinonye-32",
};
