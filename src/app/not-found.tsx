import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-brand-cream-soft px-4 py-20 text-center">
      <p className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-brand-primary">
        404
      </p>
      <h1 className="mt-2 font-heading text-4xl font-bold text-black sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-base text-brand-slate">
        Sorry, the page you are looking for doesn’t exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-brand-primary px-7 py-3 font-heading text-sm font-semibold text-white hover:bg-brand-hover"
        >
          Back to Home
        </Link>
        <Link
          href="/services"
          className="rounded-full border border-brand-primary px-7 py-3 font-heading text-sm font-semibold text-brand-primary hover:bg-brand-primary hover:text-white"
        >
          Explore Services
        </Link>
      </div>
    </div>
  );
}
