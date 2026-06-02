import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#080808] flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-orange-500/05 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 dot-bg opacity-20 pointer-events-none" />

      <div className="text-center relative z-10">
        <p className="font-display font-bold text-[180px] md:text-[260px] leading-none text-white/04 select-none mb-0">
          404
        </p>
        <div className="-mt-12 md:-mt-20">
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-4">Page Not Found</h1>
          <p className="text-white/40 text-[15px] mb-8 max-w-sm mx-auto">
            Looks like this page doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/" className="btn-orange">Go Home →</Link>
            <Link href="/portfolio" className="btn-ghost">View Work</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
