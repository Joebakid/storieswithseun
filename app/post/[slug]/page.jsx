"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { backend } from "@/lib/backend";
import * as Marked from "marked";

// Version-safe access to marked
const marked = Marked.marked || Marked.default || Marked;

// (Optional) lightweight marked config – keeps header ids without email mangling
if (marked && typeof marked.setOptions === "function") {
  marked.setOptions({ mangle: false, headerIds: true });
}

// Fallback image helper
const fallbackImg = (seed, w = 1200, h = 800) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;

export default function PostPage() {
  const params = useParams(); // ✅ get route params in a client component
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!slug) return;
      try {
        const p = await backend.getPostBySlug(slug);
        if (!alive) return;
        if (!p) {
          setMissing(true);
        } else {
          setPost(p);
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [slug]);

  const html = useMemo(() => marked.parse(post?.content || ""), [post]);

  // Loading
  if (!slug || loading) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center text-sm text-gray-500">
        Loading…
      </div>
    );
  }

  // Not found (client-safe 404 UI)
  if (missing) {
    return (
      <main className="max-w-3xl mx-auto py-16 text-center">
        <h1 className="text-3xl font-semibold">404 — Post not found</h1>
        <p className="text-gray-500 mt-2">
          We couldn’t find the article you’re looking for.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 rounded-2xl border bg-white hover:bg-gray-50"
          >
            Go back home
          </Link>
        </div>
      </main>
    );
  }

  // Normal render
  return (
    <article className="max-w-3xl mx-auto">
      {/* Meta row */}
      <div className="text-sm mb-3 flex items-center gap-2 flex-wrap">
        {post.category && (
          <span className="text-green-700 bg-green-50 inline-block rounded-full px-2 py-0.5">
            {post.category}
          </span>
        )}
        <span className="text-gray-400">•</span>
        <span className="text-gray-500">
          {new Date(post.createdAt).toLocaleDateString()}
        </span>
        {typeof post.readMinutes === "number" && (
          <>
            <span className="text-gray-400">•</span>
            <span className="text-gray-500">{post.readMinutes} min read</span>
          </>
        )}
        {post.author && (
          <>
            <span className="text-gray-400">•</span>
            <span className="text-gray-500">By {post.author}</span>
          </>
        )}
      </div>

      <h1 className="text-3xl md:text-4xl font-semibold leading-tight mb-4">
        {post.title}
      </h1>

      {/* Cover image */}
      <div className="mb-6 rounded-2xl overflow-hidden border">
        <img
          src={post.coverImage || fallbackImg(post.slug)}
          alt={post.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackImg(post.slug + "-f");
          }}
          className="w-full aspect-[16/9] object-cover"
        />
      </div>

      {/* Content */}
      <div
        className="prose max-w-none prose-headings:scroll-mt-24 prose-a:text-blue-600 hover:prose-a:underline"
        // NOTE: You control content; if user-generated, consider sanitizing before injecting.
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {/* Back link */}
      <div className="mt-10">
        <Link
          href="/"
          className="inline-flex items-center px-4 py-2 rounded-2xl border bg-white hover:bg-gray-50 text-sm"
        >
          ← Back to all posts
        </Link>
      </div>
    </article>
  );
}
