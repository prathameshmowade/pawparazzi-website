"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [expandedMobile, setExpandedMobile] = useState<Record<string, boolean>>({});
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleMobileSubmenu(label: string) {
    setExpandedMobile((prev) => ({ ...prev, [label]: !prev[label] }));
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
          scrolled
            ? "border-b border-[#E5E5DC] shadow-[0_4px_10px_rgba(0,0,0,0.05)]"
            : "border-b border-transparent shadow-[0_4px_10px_rgba(0,0,0,0.05)] xl:shadow-none"
        }`}
      >
        {/* Desktop Header (>=1280px) */}
        <div className="mx-auto hidden h-[53px] max-w-[1440px] items-center justify-between px-[70px] xl:flex">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Pawparazzi Home">
            <img
              src={SITE_INFO.logoColor}
              alt="Pawparazzi"
              className="h-[32px] w-auto"
            />
          </Link>

          <nav className="flex items-center" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.href !== "#" && pathname === item.href) ||
                item.children?.some((c) => c.href === pathname);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="group relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {item.href !== "#" ? (
                      <Link
                        href={item.href}
                        className={`flex items-center gap-1.5 px-[15px] py-2 font-heading text-[16px] font-medium leading-[24px] transition-colors duration-200 ${
                          isActive
                            ? "text-[#A3342D]"
                            : "text-black hover:text-[#A3342D]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(openDropdown === item.label ? null : item.label)
                        }
                        className={`flex items-center gap-1.5 px-[15px] py-2 font-heading text-[16px] font-medium leading-[24px] transition-colors duration-200 ${
                          isActive
                            ? "text-[#A3342D]"
                            : "text-black hover:text-[#A3342D]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                      </button>
                    )}

                    {/* Invisible hover bridge + Elementor dropdown card */}
                    <div
                      className={`absolute left-0 top-full pt-[14px] transition-all duration-200 ${
                        openDropdown === item.label
                          ? "visible translate-y-0 opacity-100"
                          : "invisible -translate-y-1 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                      }`}
                    >
                      <div className="min-w-[210px] rounded-[10px] border border-[#E5E5DC] bg-white py-[13px] shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`block px-[20px] py-[8px] font-heading text-[15px] font-medium transition-colors ${
                              pathname === child.href
                                ? "bg-[#F9F9F1] text-[#A3342D]"
                                : "text-black hover:bg-[#F9F9F1] hover:text-[#A3342D]"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-[15px] py-2 font-heading text-[16px] font-medium leading-[24px] transition-colors duration-200 ${
                    isActive
                      ? "text-[#A3342D]"
                      : "text-black hover:text-[#A3342D]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <a
            href={SITE_INFO.phoneHref}
            className="flex items-center gap-[13px] font-heading text-[16px] font-medium leading-[24px] text-black transition-colors hover:text-[#A3342D]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 473.806 473.806"
              width="20"
              height="20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M374.456 293.506c-9.7-10.1-21.4-15.5-33.8-15.5-12.3 0-24.1 5.3-34.2 15.4l-31.6 31.5c-2.6-1.4-5.2-2.7-7.7-4-3.6-1.8-7-3.5-9.9-5.3-29.6-18.8-56.5-43.3-82.3-75-12.5-15.8-20.9-29.1-27-42.6 8.2-7.5 15.8-15.3 23.2-22.8 2.8-2.8 5.6-5.7 8.4-8.5 21-21 21-48.2 0-69.2l-27.3-27.3c-3.1-3.1-6.3-6.3-9.3-9.5-6-6.2-12.3-12.6-18.8-18.6-9.7-9.6-21.3-14.7-33.5-14.7s-24 5.1-34 14.7l-.2.2-34 34.3c-12.8 12.8-20.1 28.4-21.7 46.5-2.4 29.2 6.2 56.4 12.8 74.2 16.2 43.7 40.4 84.2 76.5 127.6 43.8 52.3 96.5 93.6 156.7 122.7 23 10.9 53.7 23.8 88 26 2.1.1 4.3.2 6.3.2 23.1 0 42.5-8.3 57.7-24.8.1-.2.3-.3.4-.5 5.2-6.3 11.2-12 17.5-18.1 4.3-4.1 8.7-8.4 13-12.9 9.9-10.3 15.1-22.3 15.1-34.6 0-12.4-5.3-24.3-15.4-34.3l-54.9-55.1zm35.8 105.3c-.1 0-.1.1 0 0-3.9 4.2-7.9 8-12.2 12.2-6.5 6.2-13.1 12.7-19.3 20-10.1 10.8-22 15.9-37.6 15.9-1.5 0-3.1 0-4.6-.1-29.7-1.9-57.3-13.5-78-23.4-56.6-27.4-106.3-66.3-147.6-115.6-34.1-41.1-56.9-79.1-72-119.9-9.3-24.9-12.7-44.3-11.2-62.6 1-11.7 5.5-21.4 13.8-29.7l34.1-34.1c4.9-4.6 10.1-7.1 15.2-7.1 6.3 0 11.4 3.8 14.6 7l.3.3c6.1 5.7 11.9 11.6 18 17.9 3.1 3.2 6.3 6.4 9.5 9.7l27.3 27.3c10.6 10.6 10.6 20.4 0 31-2.9 2.9-5.7 5.8-8.6 8.6-8.4 8.6-16.4 16.6-25.1 24.4-.2.2-.4.3-.5.5-8.6 8.6-7 17-5.2 22.7l.3.9c7.1 17.2 17.1 33.4 32.3 52.7l.1.1c27.6 34 56.7 60.5 88.8 80.8 4.1 2.6 8.3 4.7 12.3 6.7 3.6 1.8 7 3.5 9.9 5.3.4.2.8.5 1.2.7 3.4 1.7 6.6 2.5 9.9 2.5 8.3 0 13.5-5.2 15.2-6.9l34.2-34.2c3.4-3.4 8.8-7.5 15.1-7.5 6.2 0 11.3 3.9 14.4 7.3l.2.2 55.1 55.1c10.3 10.2 10.3 20.7.1 31.3z" />
            </svg>
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile & Tablet Header (<1280px) */}
        <div className="flex min-h-[52px] items-center justify-between px-[15px] py-[8px] xl:hidden">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Pawparazzi Home">
            <img
              src={SITE_INFO.logoColor}
              alt="Pawparazzi"
              className="h-[32px] w-auto"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center text-black transition-colors hover:text-[#A3342D]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 23.4 15.4"
              fill="currentColor"
            >
              <g transform="translate(-0.3 -0.3)">
                <path d="M23,1.7H1A.7.7,0,0,1,1,.3H23a.7.7,0,1,1,0,1.4Z" />
                <path d="M23,8.7H1A.7.7,0,1,1,1,7.3H23a.7.7,0,1,1,0,1.4Z" />
                <path d="M17,15.7H1a.7.7,0,1,1,0-1.4H17a.7.7,0,1,1,0,1.4Z" />
              </g>
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Slide-In Overlay & Drawer */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-[999990] bg-black/25 transition-opacity duration-300 xl:hidden ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-hidden={!mobileOpen}
        className={`fixed bottom-0 right-0 top-0 z-[999991] h-dvh w-full overflow-y-auto bg-white p-[40px] shadow-[-8px_0_30px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] sm:w-[390px] sm:p-[50px] xl:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close Menu"
            className="text-black transition-colors hover:text-[#A3342D]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="mt-[30px] sm:mt-[50px]" aria-label="Mobile navigation">
          <ul className="space-y-[10px]">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.href !== "#" && pathname === item.href) ||
                item.children?.some((c) => c.href === pathname);
              const isExpanded = !!expandedMobile[item.label];

              return (
                <li key={item.label} className="my-[10px]">
                  {item.children ? (
                    <div>
                      <div className="flex items-center justify-start gap-1">
                        {item.href !== "#" ? (
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`py-[5px] font-heading text-[23px] font-medium leading-[1.2em] sm:py-[7px] ${
                              isActive || isExpanded ? "text-[#A3342D]" : "text-black"
                            }`}
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleMobileSubmenu(item.label)}
                            className={`py-[5px] text-left font-heading text-[23px] font-medium leading-[1.2em] sm:py-[7px] ${
                              isActive || isExpanded ? "text-[#A3342D]" : "text-black"
                            }`}
                          >
                            {item.label}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleMobileSubmenu(item.label)}
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={isExpanded}
                          className="p-2 text-black"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="8"
                            viewBox="0 0 14 9"
                            fill="none"
                            className={`transition-transform duration-200 ${
                              isExpanded ? "rotate-180 text-[#A3342D]" : ""
                            }`}
                          >
                            <path
                              d="M1.5 1.5L7 7L12.5 1.5"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </button>
                      </div>

                      {isExpanded && (
                        <ul className="ml-[10px] py-[10px]">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                className={`block py-[8px] font-heading text-[16px] font-medium leading-[20px] ${
                                  pathname === child.href
                                    ? "text-[#A3342D]"
                                    : "text-black hover:text-[#A3342D]"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-[5px] font-heading text-[23px] font-medium leading-[1.2em] sm:py-[7px] ${
                        isActive ? "text-[#A3342D]" : "text-black hover:text-[#A3342D]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
