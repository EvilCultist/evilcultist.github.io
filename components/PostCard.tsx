import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatPostDate } from "@/lib/posts";
import { asset } from "@/lib/paths";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="post-card">
      <Link className="post-card-link" href={`/blog/${post.slug}/`}>
        {post.cover ? (
          <div className="post-card-cover">
            <img
              src={asset(post.cover)}
              alt={post.coverAlt ?? ""}
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : null}
        <div className="post-card-body">
          <p className="eyebrow">
            {formatPostDate(post.date)} · {post.readingTime} min read
          </p>
          <h2>{post.title}</h2>
          <p>{post.description}</p>
          <div className="post-card-footer">
            <ul className="tech-list" aria-label="Tags">
              {post.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <span className="card-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
