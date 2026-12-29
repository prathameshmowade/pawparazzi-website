import { Star } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/data/site";

interface ReviewsSectionProps {
  eyebrow?: string;
  heading?: string;
}

export function ReviewsSection({
  eyebrow = "GOOGLE REVIEWS",
  heading = "Loved by Hyderabad Pet Parents",
}: ReviewsSectionProps) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              {eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              {heading}
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-brand-border bg-brand-cream-soft px-4 py-3">
            <div className="flex items-center gap-0.5 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <div className="text-sm">
              <span className="font-heading font-bold text-black">EXCELLENT</span>
              <span className="ml-2 text-brand-muted">Based on 61 Google reviews</span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map((rev) => (
            <article
              key={rev.author}
              className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-cream-soft/60 p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-brand-muted">
                    Posted on Google
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-neutral-800">
                  “{rev.text}”
                </p>
              </div>
              <p className="mt-5 font-heading text-sm font-bold text-black">
                {rev.author}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
