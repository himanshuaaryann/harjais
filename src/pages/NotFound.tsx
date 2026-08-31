import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex h-[100svh] flex-col items-center justify-center bg-[#0b0b0b] px-5 text-center">
      <p className="text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)]">404</p>
      <h1 className="mt-6 font-serif text-4xl text-[#f4efe6] sm:text-5xl">This page has stepped away.</h1>
      <p className="mt-5 max-w-md text-sm text-[#afa99f]">
        The page you are looking for could not be found. Let us guide you back.
      </p>
      <Link
        to="/"
        className="mt-10 rounded-full border border-[var(--color-gold)] px-8 py-3 text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)]"
      >
        Return Home
      </Link>
    </section>
  );
}
