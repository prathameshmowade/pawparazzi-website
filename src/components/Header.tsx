"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Phone } from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [expandedMobile, setExpandedMobile] = useState<Record<string, boolean>>({});
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  function toggleMobileSubmenu(label: string) {
    setExpandedMobile((prev) => ({ ...prev, [label]: !prev[label] }));
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] xl:shadow-none">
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
                        className={`flex items-center gap-1 px-[15px] py-2 font-heading text-[16px] font-medium leading-[24px] transition-colors ${
                          isActive
                            ? "text-[#A3342D]"
                            : "text-black hover:text-[#A3342D]"
                        }`}
                      >
                        {item.label}
                        <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(openDropdown === item.label ? null : item.label)
                        }
                        className={`flex items-center gap-1 px-[15px] py-2 font-heading text-[16px] font-medium leading-[24px] transition-colors ${
                          isActive
                            ? "text-[#A3342D]"
                            : "text-black hover:text-[#A3342D]"
                        }`}
                      >
                        {item.label}
                        <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                      </button>
                    )}

                    <div
                      className={`absolute left-0 top-full min-w-[200px] rounded-xl border border-[#E5E5DC] bg-white p-2 shadow-lg transition-all ${
                        openDropdown === item.label
                          ? "visible translate-y-0 opacity-100"
                          : "invisible -translate-y-1 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                      }`}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block rounded-lg px-3.5 py-2 font-heading text-[15px] font-medium transition-colors ${
                            pathname === child.href
                              ? "bg-[#F1E8DB] text-[#A3342D]"
                              : "text-black hover:bg-[#F9F9F1] hover:text-[#A3342D]"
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
                  className={`px-[15px] py-2 font-heading text-[16px] font-medium leading-[24px] transition-colors ${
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
            className="flex items-center gap-2 font-heading text-[16px] font-medium leading-[24px] text-black transition-colors hover:text-[#A3342D]"
          >
            <Phone className="h-4 w-4 text-[#A3342D]" />
            {SITE_INFO.phoneDisplay}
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
                      <div className="flex items-center justify-between">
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
