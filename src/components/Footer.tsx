import Link from "next/link";
import { Calendar, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LOCATIONS, SITE_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-brand-primary text-white">
      <div className="mx-auto max-w-[1290px] px-4 pb-12 pt-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Addresses */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <img
                src={SITE_INFO.logoWhite}
                alt="Pawparazzi"
                className="h-11 w-auto"
              />
            </Link>

            <div className="mt-7 space-y-4 text-sm leading-relaxed text-white/90">
              {LOCATIONS.slice(0, 2).map((loc) => (
                <div key={loc.slug} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-peach" />
                  <p>
                    <strong className="font-semibold text-white">{loc.name}:</strong>{" "}
                    {loc.address}
                  </p>
                </div>
              ))}
            </div>

            {/* Social / Quick Action Circles */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:border-white hover:bg-white hover:text-brand-primary"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:border-white hover:bg-white hover:text-brand-primary"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_INFO.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book a Session"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:border-white hover:bg-white hover:text-brand-primary"
              >
                <Calendar className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h6 className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-peach">
              Links
            </h6>
            <ul className="mt-4 space-y-2.5 text-sm text-white/90">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white hover:underline">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white hover:underline">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white hover:underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white hover:underline">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Locations */}
          <div className="lg:col-span-2">
            <h6 className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-peach">
              Services
            </h6>
            <ul className="mt-4 space-y-2.5 text-sm text-white/90">
              <li>
                <Link href="/pet-photography" className="hover:text-white hover:underline">
                  Pet Photography
                </Link>
              </li>
              <li>
                <Link href="/pet-grooming" className="hover:text-white hover:underline">
                  Pet Grooming
                </Link>
              </li>
              <li>
                <Link href="/nallagandla" className="hover:text-white hover:underline">
                  Nallagandla
                </Link>
              </li>
              <li>
                <Link href="/madhapur" className="hover:text-white hover:underline">
                  Madhapur
                </Link>
              </li>
              <li>
                <Link href="/telangana" className="hover:text-white hover:underline">
                  Telangana
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h6 className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-peach">
              Contact
            </h6>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              {SITE_INFO.emails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-2 hover:text-white hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-brand-peach" />
                    <span className="break-all">{email}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-2 hover:text-white hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-peach" />
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-6 text-xs text-white/80 sm:flex-row">
          <p>© 2026 Pawparazzi — A P6 Ventures Brand. All Rights Reserved.</p>
          <p>Trusted Pet Supplies Store & Grooming Spa in Hyderabad</p>
        </div>
      </div>
    </footer>
  );
}
