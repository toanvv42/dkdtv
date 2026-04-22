import { getCollection } from "astro:content";

export function entrySlug(id: string) {
  return id.replace(/\.md$/, "");
}

export async function getPublishedPosts() {
  const entries = await getCollection("posts", ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getPublishedVideos() {
  const entries = await getCollection("videos", ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getFeaturedContent() {
  const [posts, videos] = await Promise.all([getPublishedPosts(), getPublishedVideos()]);

  return {
    featuredPosts: posts.filter((entry) => entry.data.featured).slice(0, 3),
    featuredVideos: videos.filter((entry) => entry.data.featured).slice(0, 3)
  };
}
