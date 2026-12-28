export const SITE_URL = "https://iyidobi.com";
export const SITE_NAME = "Chinonye Iyidobi";

export function buildMeta({
  title,
  description,
  path = "/",
  ogImage = "/og/default.png",
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  type?: "website" | "article";
}) {
  const fullUrl = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const fullImage = ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage}`;

  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: fullUrl },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:image", content: fullImage },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@tvice_" },
    { name: "twitter:creator", content: "@tvice_" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: fullImage },
  ];
}
