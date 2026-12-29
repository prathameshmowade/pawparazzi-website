"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border/70 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1290px] items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <img
            src={SITE_INFO.logoColor}
            alt="Pawparazzi Logo"
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              item.children?.some((c) => c.href === pathname);

            if (item.children) {
              return (
                <div
                  key={item.label}
                  className="group relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    className={`flex items-center gap-1 py-2 font-heading text-[16px] font-medium transition-colors ${
                      isActive
                        ? "text-brand-primary"
                        : "text-black hover:text-brand-primary"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  </button>
                  <div
                    className={`absolute left-0 top-full min-w-[200px] rounded-xl border border-brand-border bg-white p-2 shadow-lg transition-all ${
                      openDropdown === item.label
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block rounded-lg px-3.5 py-2 font-heading text-sm font-medium transition-colors ${
                          pathname === child.href
                            ? "bg-brand-cream text-brand-primary"
                            : "text-neutral-800 hover:bg-brand-cream-soft hover:text-brand-primary"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`py-2 font-heading text-[16px] font-medium transition-colors ${
                  isActive
                    ? "text-brand-primary"
                    : "text-black hover:text-brand-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={SITE_INFO.phoneHref}
            className="flex items-center gap-2 font-heading text-[15px] font-medium text-black transition-colors hover:text-brand-primary"
          >
            <Phone className="h-4 w-4 text-brand-primary" />
            {SITE_INFO.phoneDisplay}
          </a>
          <a
            href={SITE_INFO.bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand-primary px-6 py-2.5 font-heading text-[15px] font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Book A Session
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-black hover:bg-brand-cream lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-brand-border bg-white px-4 pb-6 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-brand-border/50 py-1.5">
                {item.children ? (
                  <div>
                    <div className="px-2 py-1.5 font-heading text-base font-semibold text-black">
                      {item.label}
                    </div>
                    <div className="ml-3 flex flex-col gap-1 pb-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className={`rounded-lg px-3 py-1.5 font-heading text-sm font-medium ${
                            pathname === child.href
                              ? "bg-brand-cream text-brand-primary"
                              : "text-neutral-700 hover:text-brand-primary"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-2 py-2 font-heading text-base font-semibold ${
                      pathname === item.href
                        ? "text-brand-primary"
                        : "text-black hover:text-brand-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3">
            <a
              href={SITE_INFO.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full border border-brand-border py-2.5 font-heading text-sm font-semibold text-black"
            >
              <Phone className="h-4 w-4 text-brand-primary" />
              {SITE_INFO.phoneDisplay}
            </a>
            <a
              href={SITE_INFO.bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-primary py-3 text-center font-heading text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Book A Session
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
