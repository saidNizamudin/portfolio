"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import ThemeToggle from "@/components/ThemeToggle";
import { NAV_LINKS, SITE } from "@/lib/site";

const HEADER_OFFSET = 88;
const EXIT_MS = 220;
const emptySubscribe = () => () => {};

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("about-me");
  const [isOpen, setIsOpen] = useState(false);
  const [present, setPresent] = useState(false);
  const [menuState, setMenuState] = useState<"open" | "closed">("closed");
  const [prevOpen, setPrevOpen] = useState(false);
  const menuId = useId();
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const isHome = pathname === "/";

  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    if (isOpen) {
      setPresent(true);
      setMenuState("open");
    } else if (present) {
      setMenuState("closed");
    }
  }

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
    if (!isHome) {
      setIsOpen(false);
      return;
    }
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
    if (!present || menuState !== "closed") return;
    const timer = window.setTimeout(() => setPresent(false), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [present, menuState]);

  useEffect(() => {
    if (!present || menuState !== "open") return;

    const previousOverflow = document.body.style.overflow;
    const toggleButton = openButtonRef.current;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      toggleButton?.focus();
    };
  }, [present, menuState]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (media.matches) setIsOpen(false);
    };
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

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
            className="burger-toggle inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border md:hidden"
            aria-expanded={isOpen}
            aria-controls={menuId}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            data-open={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="burger-icon" aria-hidden>
              <span className="burger-line" />
              <span className="burger-line" />
            </span>
          </button>
        </nav>
      </div>

      {mounted && present
        ? createPortal(
            <div
              id={menuId}
              className="mobile-menu grain md:hidden"
              data-state={menuState}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              onAnimationEnd={(event) => {
                if (event.target !== event.currentTarget) return;
                if (menuState === "closed") setPresent(false);
              }}
            >
              <nav
                className="flex h-full flex-col px-6 pb-8 pt-6"
                aria-label="Mobile"
              >
                <ul className="flex flex-1 flex-col justify-center gap-2">
                  {NAV_LINKS.map((link, index) => {
                    const isActive = isHome && activeSection === link.id;
                    return (
                      <li
                        key={link.id}
                        className="mobile-menu-item"
                        style={{ "--i": index } as CSSProperties}
                      >
                        <a
                          ref={index === 0 ? firstLinkRef : undefined}
                          href={linkHref(link.id)}
                          onClick={(event) => handleNavClick(event, link.id)}
                          aria-current={isActive ? "true" : undefined}
                          className="mobile-menu-link group"
                          data-active={isActive || undefined}
                        >
                          <span className="mobile-menu-index font-mono">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display">{link.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div
                  className="mobile-menu-item mobile-menu-footer mt-auto flex items-center justify-between border-t border-border pt-5"
                  style={
                    { "--i": NAV_LINKS.length } as CSSProperties
                  }
                >
                  <ThemeToggle />
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {SITE.name} — 2026
                  </p>
                </div>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}
