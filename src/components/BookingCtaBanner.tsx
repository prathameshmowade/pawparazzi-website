import { SITE_INFO } from "@/data/site";

export function BookingCtaBanner() {
  return (
    <section className="bg-brand-cream py-16 sm:py-20">
      <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm sm:p-14">
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold leading-tight text-brand-primary sm:text-5xl">
            Book today. See the difference from the very first visit.
          </h2>
          <p className="mt-4 font-heading text-lg font-medium text-brand-slate">
            Your Pet Deserves the Pawparazzi Experience
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-primary px-8 py-3.5 font-heading text-base font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Book Now
            </a>
            <a
              href={SITE_INFO.bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-brand-primary px-8 py-3.5 font-heading text-base font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
            >
              Book Online via Odoo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
