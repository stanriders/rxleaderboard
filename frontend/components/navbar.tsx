"use client";
import { useEffect, useState } from "react";
import NextLink from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { usePathname } from "next/navigation";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";

const navLinkClass = (isActive: boolean) =>
  clsx(
    "transition-opacity hover:opacity-80",
    isActive ? "text-primary" : "text-foreground",
  );

export const Navbar = () => {
  const pathname = usePathname();
  // the menu belongs to the page it was opened on, so any route change closes it
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null);
  const isMenuOpen = menuOpenedOn === pathname;

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeMenu = () => setMenuOpenedOn(null);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("keydown", closeOnEscape);
    // back/forward can stay on the same path by only changing the search params
    window.addEventListener("popstate", closeMenu);

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("popstate", closeMenu);
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav className="sticky inset-x-0 top-0 z-40 flex h-16 w-full shrink-0 items-center justify-center bg-background/70 backdrop-blur-lg backdrop-saturate-150">
        <div className="flex h-full w-full max-w-[1280px] items-center justify-between gap-4 px-6">
          <div className="flex h-full grow basis-1/5 items-center gap-4 sm:basis-full">
            <button
              aria-controls="navbar-menu"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="relative h-6 w-6 cursor-pointer md:hidden"
              type="button"
              onClick={() => setMenuOpenedOn(isMenuOpen ? null : pathname)}
            >
              <span
                className={clsx(
                  "absolute inset-x-0.5 top-1/2 h-px bg-current transition-transform",
                  isMenuOpen ? "rotate-45" : "-translate-y-1",
                )}
              />
              <span
                className={clsx(
                  "absolute inset-x-0.5 top-1/2 h-px bg-current transition-transform",
                  isMenuOpen ? "-rotate-45" : "translate-y-1",
                )}
              />
            </button>
            {/* logo */}
            <div className="flex max-w-fit items-center gap-3 md:mx-2">
              <NextLink
                className="ml-3 flex items-center justify-center gap-3"
                href="/"
                onClick={() => setMenuOpenedOn(null)}
              >
                <Image
                  alt="Relaxation Vault"
                  className="block flex-none dark:hidden"
                  height={32}
                  src="/rv-yellowdark.svg"
                  width={32}
                />
                <Image
                  alt="Relaxation Vault"
                  className="hidden flex-none dark:block"
                  height={32}
                  src="/rv-yellowlight.svg"
                  width={32}
                />
                <p className="font-bold text-primary-400">Relaxation Vault</p>
              </NextLink>
            </div>
            {/* normal */}
            <ul className="ml-2 hidden justify-start gap-4 md:flex">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <NextLink
                    className={navLinkClass(pathname === item.href)}
                    href={item.href}
                  >
                    {item.label}
                  </NextLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex h-full basis-1 items-center justify-end pl-4">
            <ThemeSwitch />
          </div>
        </div>
      </nav>
      {/* outside of nav: its backdrop-filter would become the containing block of a fixed element */}
      {isMenuOpen ? (
        <ul
          className="fixed inset-x-0 bottom-0 top-16 z-30 flex flex-col gap-2 overflow-y-auto bg-background/70 px-10 pt-4 backdrop-blur-xl backdrop-saturate-150 md:hidden"
          id="navbar-menu"
        >
          {siteConfig.navItems.map((item) => (
            <li key={item.href}>
              <NextLink
                className={navLinkClass(pathname === item.href)}
                href={item.href}
                onClick={() => setMenuOpenedOn(null)}
              >
                {item.label}
              </NextLink>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
};
