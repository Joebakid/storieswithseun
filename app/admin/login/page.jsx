// app/admin/login/page.jsx
"use client";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  return (
    <main className="max-w-sm mx-auto px-4 py-12 grid gap-4">
      <h1 className="text-2xl font-semibold">Admin Login</h1>
      <button
        className="px-4 py-2 rounded-2xl border bg-white hover:bg-gray-50"
        onClick={() => {
          localStorage.setItem("sws_admin", "true");
          router.replace("/admin");
        }}
      >
        Sign in (demo)
      </button>
    </main>
  );
}
