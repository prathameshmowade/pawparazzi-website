import Link from "next/link";
import { Calendar, Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { LOCATIONS, SITE_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#A3342D] pb-[54px] pt-[60px] text-white xl:pb-0 lg:pt-[100px]">
      <div className="mx-auto max-w-[1290px] px-[20px] md:px-[70px] xl:px-[30px]">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:gap-10">
          {/* Left Column: Brand Logo, Addresses, Social Circles */}
          <div className="w-full lg:w-[44%]">
            <Link href="/" className="inline-block">
              <img
                src={SITE_INFO.logoWhite}
                alt="Pawparazzi"
                className="h-[40px] w-auto lg:h-[45px]"
              />
            </Link>

            <div className="mt-[25px] space-y-[25px] font-sans text-[15px] leading-[24px] text-white md:text-[16px] md:leading-[26px] lg:mt-[40px] lg:space-y-[30px]">
              {LOCATIONS.slice(0, 2).map((loc) => (
                <p key={loc.slug}>{loc.address}</p>
              ))}
            </div>

            <div className="mt-[30px] flex items-center justify-center gap-[5px] md:justify-start">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-white text-white transition-colors hover:border-[#F9F9F1] hover:bg-white/10 lg:h-[45px] lg:w-[45px]"
              >
                <MessageCircle className="h-[18px] w-[18px] lg:h-[16px] lg:w-[16px]" />
              </a>
              <a
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-white text-white transition-colors hover:border-[#F9F9F1] hover:bg-white/10 lg:h-[45px] lg:w-[45px]"
              >
                <Instagram className="h-[18px] w-[18px] lg:h-[16px] lg:w-[16px]" />
              </a>
              <a
                href={SITE_INFO.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Calendar-alt"
                className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-white text-white transition-colors hover:border-[#F9F9F1] hover:bg-white/10 lg:h-[45px] lg:w-[45px]"
              >
                <Calendar className="h-[18px] w-[18px] lg:h-[16px] lg:w-[16px]" />
              </a>
            </div>
          </div>

          {/* Right Columns: Links, Service (2-col on mobile), Contact */}
          <div className="grid w-full grid-cols-2 gap-8 md:grid-cols-[1fr_1fr_1.45fr] lg:w-[56%]">
            <div>
              <h6 className="mb-[15px] font-heading text-[19px] font-medium leading-[24.035px] text-white lg:mb-[25px]">
                Links
              </h6>
              <ul>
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
                      className="block py-[7px] font-heading text-[16px] font-medium leading-[24px] text-white transition-colors hover:text-[#F9F9F1]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h6 className="mb-[15px] font-heading text-[19px] font-medium leading-[24.035px] text-white lg:mb-[25px]">
                Service
              </h6>
              <ul>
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
                      className="block py-[7px] font-heading text-[16px] font-medium leading-[24px] text-white transition-colors hover:text-[#F9F9F1]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h6 className="mb-[15px] font-heading text-[19px] font-medium leading-[24.035px] text-white lg:mb-[25px]">
                Contact
              </h6>
              <ul className="space-y-[12px]">
                {SITE_INFO.emails.map((email) => (
                  <li key={email}>
                    <a
                      href={`mailto:${email}`}
                      className="flex items-center gap-2.5 whitespace-nowrap font-heading text-[16px] font-medium leading-[24px] text-white transition-colors hover:text-[#F9F9F1]"
                    >
                      <Mail className="h-[14px] w-[14px] shrink-0" />
                      <span>{email}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="flex items-center gap-2.5 font-heading text-[16px] font-medium leading-[24px] text-white transition-colors hover:text-[#F9F9F1]"
                  >
                    <Phone className="h-[14px] w-[14px] shrink-0" />
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-[40px] border-t border-white py-[20px] font-sans text-[15px] leading-[1.4em] text-white lg:mt-[90px] lg:py-[30px]">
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
