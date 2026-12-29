import Link from "next/link";
import { Calendar, Instagram, MessageCircle } from "lucide-react";
import { LOCATIONS, SITE_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#A3342D] pt-[65px] text-white lg:pt-[100px]">
      <div className="p6-section-px">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:gap-10">
          {/* Left Column: Brand Logo, Addresses, Social Circles */}
          <div className="w-full lg:w-[44%]">
            <Link href="/" className="inline-block">
              <img
                src={SITE_INFO.logoWhite}
                alt="Pawparazzi"
                className="h-[44px] w-auto"
              />
            </Link>

            <div className="mt-7 space-y-4 font-sans text-[16px] leading-[26px] text-white/95">
              {LOCATIONS.slice(0, 2).map((loc) => (
                <p key={loc.slug}>{loc.address}</p>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white hover:text-[#A3342D]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white hover:text-[#A3342D]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_INFO.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Calendar-alt"
                className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white hover:text-[#A3342D]"
              >
                <Calendar className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Columns: Links, Service (2-col on mobile), Contact */}
          <div className="grid w-full grid-cols-2 gap-8 md:grid-cols-3 lg:w-[56%]">
            <div>
              <h6 className="font-heading text-[19px] font-medium leading-[24.035px] text-white">
                Links
              </h6>
              <ul className="mt-4 space-y-1">
                {[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: "Blogs", href: "/blogs" },
                  { label: "About Us", href: "/about-us" },
                  { label: "Contact Us", href: "/contact-us" },
                  { label: "Privacy-Policy", href: "/privacy-policy" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-[5px] font-heading text-[16px] font-medium leading-[24px] text-white transition-colors hover:text-[#FBCBA4]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h6 className="font-heading text-[19px] font-medium leading-[24.035px] text-white">
                Service
              </h6>
              <ul className="mt-4 space-y-1">
                {[
                  { label: "Pet Photography", href: "/pet-photography" },
                  { label: "Pet Grooming", href: "/pet-grooming" },
                  { label: "Nallagandla", href: "/nallagandla" },
                  { label: "Madhapur", href: "/madhapur" },
                  { label: "Telangana", href: "/telangana" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-[5px] font-heading text-[16px] font-medium leading-[24px] text-white transition-colors hover:text-[#FBCBA4]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h6 className="font-heading text-[19px] font-medium leading-[24.035px] text-white">
                Contact
              </h6>
              <ul className="mt-4 space-y-1">
                {SITE_INFO.emails.map((email) => (
                  <li key={email}>
                    <a
                      href={`mailto:${email}`}
                      className="block break-all py-[5px] font-heading text-[16px] font-medium leading-[24px] text-white transition-colors hover:text-[#FBCBA4]"
                    >
                      {email}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="block py-[5px] font-heading text-[16px] font-medium leading-[24px] text-white transition-colors hover:text-[#FBCBA4]"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 border-t border-white py-[30px] text-center font-sans text-[15px] text-white/95 sm:text-left">
          <p>
            © 2026. Made with ♥︎ by{" "}
            <a
              href="https://zeshagency.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Zesh Agency
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
