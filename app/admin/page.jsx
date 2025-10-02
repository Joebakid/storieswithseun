"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { backend } from "@/lib/backend";

export default function AdminDashboard() {
  const router = useRouter();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  // Simple client auth gate
  useEffect(() => {
    const isAuthed = typeof window !== "undefined" && localStorage.getItem("sws_admin") === "true";
    if (!isAuthed) {
      router.replace("/admin/login");
      return;
    }

    (async () => {
      try {
        const list = await backend.listPosts({ includeDrafts: true });
        setPosts(list);
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(needle) ||
        (p.excerpt || "").toLowerCase().includes(needle) ||
        (p.category || "").toLowerCase().includes(needle) ||
        (p.status || "").toLowerCase().includes(needle)
    );
  }, [posts, q]);

  if (loading) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold mb-4">Admin</h1>
        <div className="rounded-2xl border p-4">
          <div className="h-6 w-48 bg-gray-200/60 rounded mb-4 animate-pulse" />
          <div className="grid gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 bg-gray-200/60 rounded animate-pulse" />
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 grid gap-6">
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Admin</h1>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/new"
            className="px-3 py-2 rounded-2xl border bg-white hover:bg-gray-50 text-sm"
          >
            + New post
          </Link>
          <button
            onClick={() => {
              localStorage.removeItem("sws_admin");
              router.push("/");
            }}
            className="px-3 py-2 rounded-2xl border bg-white hover:bg-gray-50 text-sm"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Search */}
      <div className="flex items-center justify-between gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by title, category, status…"
          className="w-full rounded-2xl border px-4 py-2 outline-none focus:ring-2 focus:ring-black/20"
        />
      </div>

      {/* Table / list */}
      <section className="rounded-2xl border overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left">
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="px-4 py-3">
                  <div className="font-medium">{p.title}</div>
                  <div className="text-gray-500 line-clamp-1">{p.excerpt}</div>
                </td>
                <td className="px-4 py-3">{p.category || "-"}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      p.status === "published"
                        ? "bg-green-50 text-green-700"
                        : "bg-yellow-50 text-yellow-700"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {p.updatedAt
                    ? new Date(p.updatedAt).toLocaleDateString()
                    : new Date(p.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/edit/${p.id}`}
                      className="px-2 py-1 rounded-xl border bg-white hover:bg-gray-50"
                    >
                      Edit
                    </Link>
                    <Link
                      href={`/post/${p.slug}`}
                      className="px-2 py-1 rounded-xl border bg-white hover:bg-gray-50"
                    >
                      View
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  No posts match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
}
