import { instagramPosts } from "@/photos";

export type Post = { href: string; date: string; image: string | null; code: string | null };

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

// Latest posts from @catraisonne.
// With INSTAGRAM_TOKEN set (in Vercel), the newest 3 posts are fetched from
// Instagram and refreshed every hour, so new posts show up on their own.
// Without it, or if Instagram is down, the list in src/photos.ts is used.
export async function latestPosts(count = 3): Promise<Post[]> {
  const token = process.env.INSTAGRAM_TOKEN;
  if (token) {
    try {
      const url =
        "https://graph.instagram.com/me/media?fields=id,media_type,media_url,thumbnail_url,permalink,timestamp" +
        `&limit=${count}&access_token=${encodeURIComponent(token)}`;
      const res = await fetch(url, { next: { revalidate: 3600 } });
      if (res.ok) {
        const json = (await res.json()) as {
          data?: { media_type: string; media_url?: string; thumbnail_url?: string; permalink: string; timestamp: string }[];
        };
        const posts = (json.data ?? []).slice(0, count).map((m) => ({
          href: m.permalink,
          date: fmt(m.timestamp),
          image: (m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url) ?? null,
          code: null,
        }));
        if (posts.length) return posts;
      }
    } catch {
      // fall through to the saved list
    }
  }
  return instagramPosts.slice(0, count).map((p) => ({
    href: `https://www.instagram.com/p/${p.code}/`,
    date: p.date,
    image: null,
    code: p.code,
  }));
}
