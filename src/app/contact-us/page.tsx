import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS, SITE_INFO } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Pawparazzi in Madhapur, Nallagandla, or Banjara Hills, Hyderabad. Open Mon–Sun 9:30 AM – 10:30 PM.",
};

export default function ContactUsPage() {
  return (
    <div>
      {/* Dark Photo Hero Banner (Centered) */}
      <section
        className="relative flex min-h-[280px] items-center justify-center bg-cover bg-center py-16 text-center lg:min-h-[320px]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/02/KOM07935-copy-scaled-e1772065865713.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 w-full text-center text-white">
          <div className="font-heading text-[14px] font-medium text-[#FBCBA4]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>
          <h2 className="mt-2 font-heading text-[36px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
            Contact Us
          </h2>
        </div>
      </section>

      {/* Main White Section: Left Info (19px #000000 headings) + Right Contact Form */}
      <section className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Info Column */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h6 className="font-heading text-[19px] font-medium text-black">
                General Inquiries
              </h6>
              <a
                href="mailto:csm@pawparazzistore.com"
                className="mt-2 inline-block font-sans text-[16px] text-[#86898C] hover:text-[#A3342D]"
              >
                csm@pawparazzistore.com
              </a>
            </div>

            <div>
              <h6 className="font-heading text-[19px] font-medium text-black">
                Address
              </h6>
              <p className="mt-2 font-sans text-[16px] leading-[26px] text-[#86898C]">
                {LOCATIONS[0].address}
              </p>
            </div>

            <div>
              <h6 className="font-heading text-[19px] font-medium text-black">
                Hours
              </h6>
              <p className="mt-2 font-sans text-[16px] leading-[26px] text-[#86898C]">
                {SITE_INFO.hours}
              </p>
            </div>

            <div>
              <h6 className="font-heading text-[19px] font-medium text-black">
                Socials
              </h6>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#EAEAEA] px-4 py-2 font-heading text-[14px] font-medium text-black hover:border-[#A3342D] hover:text-[#A3342D]"
                >
                  WhatsApp
                </a>
                <a
                  href={SITE_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#EAEAEA] px-4 py-2 font-heading text-[14px] font-medium text-black hover:border-[#A3342D] hover:text-[#A3342D]"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Form Column (No Subtitle) */}
          <div className="lg:col-span-7">
            <h3 className="mb-6 font-heading text-[28px] font-medium leading-[34px] text-[#A3342D] lg:text-[35px] lg:leading-[39.025px]">
              Send us a message
            </h3>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Office Locations (3 Stacked Horizontal Rows) */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h1 className="font-heading text-[36px] font-medium leading-[1.1] text-[#A3342D] lg:text-[57px] lg:leading-[62.985px]">
            Office Locations
          </h1>
          <div className="mt-10 divide-y divide-[#86898C] border-b border-t border-[#86898C]">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between gap-4 py-7 lg:flex-row lg:items-center"
              >
                <h3 className="font-heading text-[28px] font-medium leading-[34px] text-black lg:w-[230px] lg:text-[35px]">
                  {loc.name}
                </h3>
                <p className="font-sans text-[16px] leading-[26px] text-[#86898C] lg:max-w-[440px]">
                  {loc.shortAddress}
                </p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-heading text-[16px] font-medium text-black hover:text-[#A3342D]"
                >
                  {loc.phone}
                </a>
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block self-start rounded-[6px] border border-[#A3342D] px-5 py-2.5 text-center font-heading text-[15px] font-medium text-[#A3342D] transition-colors hover:bg-[#A3342D] hover:text-white lg:self-auto"
                >
                  Get Directions
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
