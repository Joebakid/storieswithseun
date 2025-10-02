"use client";

import {
  useEffect,
  useMemo,
  useState,
  useLayoutEffect,
  useRef,
  useDeferredValue,
  useCallback,
} from "react";
import Link from "next/link";
import { backend } from "@/lib/backend";
import BlogHomeSkeleton from "@/components/BlogHomeSkeleton";
import gsap from "gsap";

// Stable random image fallback
const fallbackImg = (seed, w = 900, h = 600) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;

// Stable date text (same on server & client)
const fmtDate = (iso) =>
  new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  }).format(new Date(iso));

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState("ALL");
  const [query, setQuery] = useState("");
  const [showCount, setShowCount] = useState(12);

  // Debounced-ish search
  const deferredQuery = useDeferredValue(query);

  // GSAP Refs
  const pageRef = useRef(null);
  const headerRef = useRef(null);
  const controlsRef = useRef(null);
  const featuredRef = useRef(null);
  const gridRef = useRef(null);

  // Fetch (runs once)
  useEffect(() => {
    (async () => {
      try {
        const list = await backend.listPosts({ status: "published" });
        setPosts(list);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Derived data
  const categories = useMemo(() => {
    const cats = Array.from(new Set(posts.map((p) => p.category))).sort();
    return ["ALL", ...cats];
  }, [posts]);

  const filtered = useMemo(() => {
    let list = posts;
    if (activeCat !== "ALL") list = list.filter((p) => p.category === activeCat);
    if (deferredQuery.trim()) {
      const q = deferredQuery.toLowerCase();
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
      );
    }
    return list;
  }, [posts, activeCat, deferredQuery]);

  const visible = filtered.slice(0, showCount);

  // Prefers-reduced-motion
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  // INITIAL PAGE ANIM
  useLayoutEffect(() => {
    if (!pageRef.current || loading) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      const dur = prefersReducedMotion ? 0 : 0.4;
      const durS = prefersReducedMotion ? 0 : 0.35;

      tl.from(headerRef.current, { autoAlpha: 0, y: 12, duration: dur })
        .from(
          controlsRef.current?.querySelectorAll("button, input"),
          { autoAlpha: 0, y: 10, stagger: prefersReducedMotion ? 0 : 0.04, duration: durS },
          "-=0.2"
        )
        .from(
          featuredRef.current,
          { autoAlpha: 0, y: 16, duration: prefersReducedMotion ? 0 : 0.45 },
          "-=0.1"
        )
        .from(
          gridRef.current?.querySelectorAll(".card-anim"),
          { autoAlpha: 0, y: 16, stagger: prefersReducedMotion ? 0 : 0.05, duration: durS },
          "-=0.2"
        );
    }, pageRef);
    return () => ctx.revert();
  }, [loading, prefersReducedMotion]);

  // RE-ANIMATE GRID when filters/search/showCount change
  useLayoutEffect(() => {
    if (!gridRef.current || loading) return;
    const ctx = gsap.context(() => {
      const items = gridRef.current.querySelectorAll(".card-anim");
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: prefersReducedMotion ? 0 : 0.35,
          stagger: prefersReducedMotion ? 0 : 0.04,
          ease: "power2.out",
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [activeCat, deferredQuery, showCount, filtered.length, loading, prefersReducedMotion]);

  // Handlers
  const onSelectCat = useCallback((c) => {
    setActiveCat(c);
    setShowCount(12);
    if (gridRef.current) {
      const top = gridRef.current.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  }, [prefersReducedMotion]);

  const onChangeQuery = useCallback((e) => {
    setQuery(e.target.value);
    setShowCount(12);
  }, []);

  if (loading) return <BlogHomeSkeleton />;

  if (!posts.length) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center text-gray-500">
        No posts yet.
      </div>
    );
  }

  return (
    <div ref={pageRef} className="grid gap-8">
      {/* Header (serif title) */}
      <header ref={headerRef} className="text-center space-y-1">
        <h1 className="font-serif tracking-tight text-3xl md:text-4xl font-semibold">
          StoriesWithSeun
        </h1>
        <p className="text-gray-500">
          Fresh guides, close-ups, recipes, and product picks.
        </p>
      </header>

      {/* Controls */}
      <div
        ref={controlsRef}
        className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between"
      >
        {/* Categories */}
        <div className="flex gap-2 flex-wrap" role="tablist" aria-label="Categories">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => onSelectCat(c)}
              role="tab"
              aria-selected={activeCat === c}
              className={`px-3 py-1.5 rounded-full border text-sm transition ${
                activeCat === c ? "bg-black text-white" : "bg-white hover:bg-gray-50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-80">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <input
            id="blog-search"
            value={query}
            onChange={onChangeQuery}
            placeholder="Search articles…"
            className="w-full rounded-2xl border px-4 py-2 pr-9 outline-none focus:ring-2 focus:ring-black/20"
            aria-label="Search articles"
            autoComplete="off"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 select-none">
            ⌘K
          </span>
        </div>
      </div>

      {/* Featured (serif h2) */}
      {filtered.length > 0 && (
        <Link
          ref={featuredRef}
          href={`/post/${filtered[0].slug}`}
          className="grid md:grid-cols-2 gap-6 items-center"
        >
          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border">
            <img
              src={filtered[0].coverImage || fallbackImg(filtered[0].slug, 1200, 800)}
              alt={filtered[0].title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = fallbackImg(filtered[0].slug + "-f", 1200, 800);
              }}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="inline-block text-xs font-medium rounded-full bg-green-50 text-green-700 px-2 py-0.5 mb-3">
              {filtered[0].category || "FEATURED"}
            </span>
            <h2 className="font-serif tracking-tight text-2xl md:text-3xl font-semibold mb-2">
              {filtered[0].title}
            </h2>
            <p className="text-gray-600 mb-3 line-clamp-3">{filtered[0].excerpt}</p>
            <div className="text-sm text-gray-500">
              {fmtDate(filtered[0].createdAt)} · {filtered[0].readMinutes} min
            </div>
            <div className="mt-2 font-medium text-gray-900">See more →</div>
          </div>
        </Link>
      )}

      {/* Grid (serif card titles) */}
      <section
        ref={gridRef}
        className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {(filtered.length > 0 ? filtered.slice(1) : filtered)
          .slice(0, Math.max(0, showCount - 1))
          .map((p) => (
            <Link key={p.id ?? p.slug} href={`/post/${p.slug}`} className="group">
              <article className="card-anim rounded-2xl border bg-white overflow-hidden h-full flex flex-col">
                <div className="aspect-[16/11] overflow-hidden">
                  <img
                    src={p.coverImage || fallbackImg(p.slug)}
                    alt={p.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackImg(p.slug + "-f");
                    }}
                    className="h-full w-full object-cover transition-transform group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                      {p.category}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{fmtDate(p.createdAt)}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{p.readMinutes} min</span>
                  </div>
                  <h3 className="font-serif tracking-tight text-base font-semibold leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{p.excerpt}</p>
                  <div className="mt-auto pt-2 text-sm font-medium text-gray-900 opacity-0 group-hover:opacity-100 transition">
                    Read more →
                  </div>
                </div>
              </article>
            </Link>
          ))}
      </section>

      {/* Empty state for filters */}
      {filtered.length === 0 && (
        <div className="text-center text-gray-500">
          No results. Try a different category or search.
        </div>
      )}

      {/* Load more */}
      {filtered.length > visible.length && (
        <div className="flex justify-center">
          <button
            className="px-4 py-2 rounded-2xl border bg-white hover:bg-gray-50"
            onClick={() => setShowCount((c) => c + 8)}
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
}
