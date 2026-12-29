import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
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
      {/* Dark Photo Hero Banner */}
      <section
        className="relative flex min-h-[280px] items-center bg-cover bg-center py-16 lg:min-h-[320px]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/02/KOM07935-copy-scaled-e1772065865713.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 w-full text-white">
          <div className="flex items-center gap-2 font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#FBCBA4]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>
          <h2 className="mt-3 font-heading text-[36px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
            Contact Us
          </h2>
        </div>
      </section>

      {/* Main White Section: Info + MetForm-styled Contact Form */}
      <section className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Info Column */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h6 className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                General Inquiries
              </h6>
              <a
                href="mailto:csm@pawparazzistore.com"
                className="mt-2 flex items-center gap-2.5 font-heading text-[17px] font-medium text-black hover:text-[#A3342D]"
              >
                <Mail className="h-4 w-4 text-[#A3342D]" />
                csm@pawparazzistore.com
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="mt-2 flex items-center gap-2.5 font-heading text-[17px] font-medium text-black hover:text-[#A3342D]"
              >
                <Phone className="h-4 w-4 text-[#A3342D]" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>

            <div>
              <h6 className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                Studio Address
              </h6>
              <p className="mt-2 flex items-start gap-2.5 font-sans text-[16px] leading-[26px] text-[#86898C]">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#A3342D]" />
                {LOCATIONS[0].address}
              </p>
            </div>

            <div>
              <h6 className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                Hours
              </h6>
              <p className="mt-2 flex items-center gap-2.5 font-heading text-[17px] font-medium text-black">
                <Clock className="h-4 w-4 text-[#A3342D]" />
                {SITE_INFO.hours}
              </p>
            </div>

            <div>
              <h6 className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                Socials
              </h6>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#EAEAEA] px-4 py-2 font-heading text-[14px] font-medium text-black hover:border-[#A3342D] hover:text-[#A3342D]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  WhatsApp
                </a>
                <a
                  href={SITE_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#EAEAEA] px-4 py-2 font-heading text-[14px] font-medium text-black hover:border-[#A3342D] hover:text-[#A3342D]"
                >
                  <Instagram className="h-4 w-4 text-[#A3342D]" />
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <h3 className="font-heading text-[28px] font-medium leading-[34px] text-[#A3342D] lg:text-[35px] lg:leading-[39.025px]">
              Send us a message
            </h3>
            <p className="mt-2 font-sans text-[16px] leading-[26px] text-[#86898C]">
              Fill out your details below and connect directly with our team.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h1 className="font-heading text-[36px] font-medium leading-[1.1] text-[#A3342D] lg:text-[57px] lg:leading-[62.985px]">
            Office Locations
          </h1>
          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-3">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between rounded-[16px] border border-[#E5E5DC] bg-white p-7"
              >
                <div>
                  <h3 className="font-heading text-[28px] font-medium leading-[34px] text-black lg:text-[35px]">
                    {loc.name}
                  </h3>
                  <p className="mt-3 flex items-start gap-2 font-sans text-[16px] leading-[26px] text-[#86898C]">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#A3342D]" />
                    {loc.address}
                  </p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="mt-3 inline-flex items-center gap-2 font-heading text-[16px] font-medium text-black hover:text-[#A3342D]"
                  >
                    <Phone className="h-4 w-4 text-[#A3342D]" />
                    {loc.phone}
                  </a>
                </div>
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block rounded-[6px] border border-[#A3342D] px-5 py-2.5 text-center font-heading text-[15px] font-medium text-[#A3342D] transition-colors hover:bg-[#A3342D] hover:text-white"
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
