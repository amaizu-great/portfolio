import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70dvh] max-w-6xl flex-col justify-center px-5 pt-24 sm:px-8">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">404</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-[-0.045em] sm:text-7xl">This page doesn&apos;t exist.</h1>
      <Link href="/" className="mt-8 w-fit rounded-full bg-fg px-6 py-3.5 font-medium text-bg">
        Back home
      </Link>
    </section>
  );
}
