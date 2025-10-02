// app/not-found.jsx
export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-3">
      <h1 className="text-3xl font-semibold">404 — Page not found</h1>
      <p className="text-gray-500">We couldn’t find what you’re looking for.</p>
      <a
        href="/"
        className="mt-2 inline-flex items-center px-4 py-2 rounded-2xl border bg-white hover:bg-gray-50"
      >
        Go home
      </a>
    </main>
  );
}
