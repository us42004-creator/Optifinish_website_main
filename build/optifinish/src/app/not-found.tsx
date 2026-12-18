import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-[#f1efea] px-6 text-center text-ink">
      <p className="font-serif text-[clamp(5rem,22vw,12rem)] font-semibold leading-none tracking-[-0.05em]">404</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">This page got a bad coat.</h1>
      <p className="mt-4 max-w-md text-sm text-black/60">It peeled off, or never stuck. Our plants, booths and Z-TAP are all still where you left them.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-yellow px-7 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-ink">Home</Link>
        <Link href="/products" className="rounded-full border border-black/20 px-7 py-3.5 text-[10px] font-black uppercase tracking-[0.2em]">Products</Link>
        <Link href="/resources/blog" className="rounded-full border border-black/20 px-7 py-3.5 text-[10px] font-black uppercase tracking-[0.2em]">Blog</Link>
      </div>
    </main>
  );
}
