import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("work", "routes/work.tsx"),
  route("work/:slug", "routes/work.$slug.tsx"),
  route("writing", "routes/writing.tsx"),
  route("writing/amoled-dsc-forensics", "routes/writing.amoled-dsc-forensics.tsx"),
  route("reading", "routes/reading.tsx"),
  route("contact", "routes/contact.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("api/live-feeds", "routes/api.live-feeds.ts"),
  route("robots.txt", "routes/robots[.]txt.ts"),
  route("sitemap.xml", "routes/sitemap[.]xml.ts"),
  route("*", "routes/$.tsx"),
] satisfies RouteConfig;
