import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on rendering, shaders, graphics engineering, and building things by Keshav Singh.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="page">
      <PageIntro
        eyebrow="02 / Writing"
        title="Blog"
        intro="Working notes on rendering, shaders, tools, and the parts of a project that do not fit in a case study."
      />
      <div className="wrap post-list">
        {posts.length > 0 ? (
          posts.map((post) => <PostCard key={post.slug} post={post} />)
        ) : (
          <p className="empty-state">The first post is on its way.</p>
        )}
      </div>
    </div>
  );
}
