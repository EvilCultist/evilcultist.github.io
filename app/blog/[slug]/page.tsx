import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { formatPostDate, getAllPosts, getPost } from "@/lib/posts";
import { absoluteUrl, asset } from "@/lib/paths";

type BlogPostProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.meta.title,
    description: post.meta.description,
    alternates: { canonical: absoluteUrl(`/blog/${post.meta.slug}/`) },
    openGraph: {
      type: "article",
      title: post.meta.title,
      description: post.meta.description,
      url: absoluteUrl(`/blog/${post.meta.slug}/`),
      publishedTime: `${post.meta.date}T00:00:00Z`,
      images: post.meta.cover
        ? [
            {
              url: absoluteUrl(post.meta.cover),
              alt: post.meta.coverAlt,
            },
          ]
        : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="post">
      <header className="post-header wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/blog/">Blog</Link>
          <span aria-hidden="true">/</span>
          <span>{post.meta.title}</span>
        </nav>

        <p className="eyebrow">
          {formatPostDate(post.meta.date)} · {post.meta.readingTime} min read
        </p>
        <h1>{post.meta.title}</h1>
        <p className="post-description">{post.meta.description}</p>
        <div className="post-tags">
          {post.meta.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </header>

      {post.meta.cover ? (
        <figure className="wrap post-cover">
          <img
            src={asset(post.meta.cover)}
            alt={post.meta.coverAlt ?? ""}
            decoding="async"
          />
        </figure>
      ) : null}

      <div className="wrap prose">
        <MDXRemote
          source={post.content}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>

      <footer className="wrap post-footer">
        <div>
          <p className="eyebrow">Written by</p>
          <p>Keshav Singh · Graphics programmer</p>
        </div>
        <div className="button-row">
          <Link className="button" href="/blog/">
            ← All posts
          </Link>
          <Link className="button button--primary" href="/contact/">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}
