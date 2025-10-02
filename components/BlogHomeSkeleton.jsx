"use client";

export default function BlogHomeSkeleton() {
  return (
    <div className="grid gap-8">
      {/* Title + subtitle */}
      <header className="text-center space-y-2">
        <div className="mx-auto h-7 w-40 rounded-lg bg-gray-200/60 relative overflow-hidden
                        before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                        before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                        before:animate-[shimmer_1.4s_infinite]"/>
        <div className="mx-auto h-4 w-64 rounded-lg bg-gray-200/60 relative overflow-hidden
                        before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                        before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                        before:animate-[shimmer_1.4s_infinite]"/>
      </header>

      {/* Category pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-8 w-24 rounded-full border bg-white/60 relative overflow-hidden
                       before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                       before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                       before:animate-[shimmer_1.4s_infinite]"
          />
        ))}
      </div>

      {/* Featured block */}
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div className="aspect-[16/9] w-full rounded-2xl border bg-gray-200/60 relative overflow-hidden
                        before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                        before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                        before:animate-[shimmer_1.4s_infinite]"/>
        <div className="space-y-3">
          <div className="h-5 w-28 rounded-full bg-gray-200/60 relative overflow-hidden
                          before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                          before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                          before:animate-[shimmer_1.4s_infinite]"/>
          <div className="h-7 w-3/4 rounded-lg bg-gray-200/60 relative overflow-hidden
                          before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                          before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                          before:animate-[shimmer_1.4s_infinite]"/>
          <div className="h-4 w-full rounded-lg bg-gray-200/60 relative overflow-hidden
                          before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                          before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                          before:animate-[shimmer_1.4s_infinite]"/>
          <div className="h-4 w-2/3 rounded-lg bg-gray-200/60 relative overflow-hidden
                          before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                          before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                          before:animate-[shimmer_1.4s_infinite]"/>
        </div>
      </section>

      {/* Card grid (responsive) */}
      <section className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <article key={i} className="rounded-2xl border bg-white overflow-hidden">
            <div className="aspect-[16/11] bg-gray-200/60 relative overflow-hidden
                            before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                            before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                            before:animate-[shimmer_1.4s_infinite]"/>
            <div className="p-4 space-y-3">
              <div className="h-4 w-28 rounded-full bg-gray-200/60 relative overflow-hidden
                              before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                              before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                              before:animate-[shimmer_1.4s_infinite]"/>
              <div className="h-5 w-3/4 rounded-lg bg-gray-200/60 relative overflow-hidden
                              before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                              before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                              before:animate-[shimmer_1.4s_infinite]"/>
              <div className="h-4 w-full rounded-lg bg-gray-200/60 relative overflow-hidden
                              before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                              before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                              before:animate-[shimmer_1.4s_infinite]"/>
              <div className="h-4 w-2/3 rounded-lg bg-gray-200/60 relative overflow-hidden
                              before:content-[''] before:absolute before:inset-0 before:-translate-x-full
                              before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
                              before:animate-[shimmer_1.4s_infinite]"/>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
