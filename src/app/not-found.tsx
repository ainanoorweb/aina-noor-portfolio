import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="min-h-[100svh] flex flex-col items-center justify-center text-center px-[4vw]">
      <p className="mono text-graphite-text">Reel missing · 404</p>
      <h1 className="display text-[clamp(3rem,10vw,9rem)] mt-4">This scene was <em>cut.</em></h1>
      <Link href="/" className="btn btn-primary mt-10">Back to the opening titles</Link>
    </main>
  );
}
