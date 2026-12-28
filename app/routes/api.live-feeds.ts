import { getLiveFeeds } from "~/lib/live-feeds.server";

export async function loader() {
  const payload = await getLiveFeeds();
  return Response.json(payload, {
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      Pragma: "no-cache",
    },
  });
}
