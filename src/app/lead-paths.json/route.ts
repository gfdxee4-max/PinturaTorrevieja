import sitemap from "@/app/sitemap";

export const dynamic = "force-static";

// Keep the route catalogue out of the client bundle and the initial HTML.
export function GET() {
  const paths = sitemap().map(({ url }) => {
    const { origin, pathname } = new URL(url);
    if (origin !== "https://www.pinturatorrevieja.com" || url !== origin + pathname) {
      throw new Error("Expected an exact public canonical URL");
    }
    return pathname;
  });
  return Response.json(paths, { headers: { "X-Robots-Tag": "noindex" } });
}
