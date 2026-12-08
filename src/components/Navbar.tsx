"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { NAV_LINKS } from "@/lib/site";

const HEADER_OFFSET = 88;

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("about-me");
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const isHome = pathname === "/";

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const top =
      element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  }, []);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    if (!isHome) return;
    event.preventDefault();
    scrollToSection(id);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isHome) return;

    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: `-${HEADER_OFFSET}px 0px -55% 0px`,
        threshold: [0.1, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      openButtonRef.current?.focus();
    };
  }, [isOpen]);

  const linkHref = (id: string) => `/#${id}`;

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="px-4 sm:px-6 lg:px-8">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between"
        aria-label="Primary"
      >
        <Link href="/" className="flex items-center gap-3 rounded-md">
          <Image
            src="/logo.png"
            alt="Said Nizamudin logo"
            width={96}
            height={32}
            className="h-8 w-24 object-contain dark:invert"
            priority
          />
          <span className="sr-only">Said Nizamudin</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-12">
            {NAV_LINKS.map((link) => {
              const isActive = isHome && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={linkHref(link.id)}
                  onClick={(event) => handleNavClick(event, link.id)}
                  aria-current={isActive ? "true" : undefined}
                  className="nav-link pb-0.5"
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <ThemeToggle />
        </div>

        <button
          ref={openButtonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border md:hidden"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      </div>

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu backdrop"
            onClick={() => setIsOpen(false)}
          />
          <div
            id={menuId}
            className="absolute right-0 top-0 flex h-full w-[min(20rem,85vw)] flex-col bg-card shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="text-sm font-semibold">Menu</span>
              <button
                ref={closeButtonRef}
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border"
                aria-label="Close menu"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-4 p-4">
              {NAV_LINKS.map((link) => {
                const isActive = isHome && activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={linkHref(link.id)}
                    onClick={(event) => handleNavClick(event, link.id)}
                    aria-current={isActive ? "true" : undefined}
                    className="nav-link w-max pb-0.5"
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="mt-2 border-t border-border pt-4">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Theme
                </p>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
