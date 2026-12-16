"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import { navCta, navLinks, logoSrc as defaultLogoSrc } from "../../data/nav";
import type { CallToAction, NavLink } from "../../types";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export interface NavbarProps {
  logoSrc?: string;
  /** Where the logo goes. Pages other than the home page pass "/". */
  homeHref?: string;
  links?: NavLink[];
  cta?: CallToAction;
  className?: string;
}

export function Navbar({
  logoSrc = defaultLogoSrc,
  homeHref = "#top",
  links = navLinks,
  cta = navCta,
  className = "",
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const isDarkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const mobileMenuId = useId();
  const mediaArchiveTitleId = useId();
  const [isMediaArchiveOpen, setIsMediaArchiveOpen] = useState(false);
  const mediaArchiveDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 8);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  const toggleTheme = () => {
    const nextIsDarkMode = !isDarkMode;
    document.documentElement.classList.toggle("dark", nextIsDarkMode);

    try {
      localStorage.setItem("gdgoc-theme", nextIsDarkMode ? "dark" : "light");
    } catch (error) {
      console.error("Unable to save the theme preference.", error);
    }
  };

  const handleNavLinkClick = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    link: NavLink,
  ) => {
    if (link.comingSoon) {
      event.preventDefault();
      setIsMediaArchiveOpen(true);
    }
    closeMenu();
  };

  useEffect(() => {
    const dialog = mediaArchiveDialogRef.current;
    if (!dialog) return;

    if (isMediaArchiveOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isMediaArchiveOpen && dialog.open) {
      dialog.close();
    }
  }, [isMediaArchiveOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow ${
          hasScrolled ? "shadow-[0_4px_18px_rgba(17,17,17,0.08)]" : ""
        } ${className}`}
      >
        <Container className="grid min-h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 md:grid-cols-[1fr_auto_1fr] md:gap-0">
          <a
            href={homeHref}
            className="justify-self-start rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-blue"
          >
            <Image
              src={logoSrc}
              alt="Google Developer Groups On Campus, University of Ilorin"
              width={290}
              height={80}
              unoptimized
              className="h-7 w-auto min-[360px]:h-8 sm:h-10"
            />
          </a>

          <nav
            className="hidden items-center gap-6 md:flex"
            aria-label="Main navigation"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavLinkClick(event, link)}
                className="underline-from-center text-[15px] text-neutral-700 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-blue"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 justify-self-end md:col-start-3 md:gap-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
              title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
              className="theme-toggle inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue sm:size-11"
            >
              {isDarkMode ? (
                <Sun aria-hidden="true" size={20} />
              ) : (
                <Moon aria-hidden="true" size={20} />
              )}
            </button>
            <Button
              href={cta.href}
              className="!min-h-8 !px-1.5 !py-1.5 !text-[9px] min-[360px]:!px-2 min-[360px]:!text-[10px] sm:!min-h-11 sm:!px-4 sm:!py-3 sm:!text-sm md:!px-6"
            >
              {cta.label}
            </Button>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue md:hidden"
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls={mobileMenuId}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? (
                <X aria-hidden="true" />
              ) : (
                <Menu aria-hidden="true" />
              )}
            </button>
          </div>

          <div
            id={mobileMenuId}
            className={`col-span-2 grid transition-[grid-template-rows,opacity] duration-200 md:hidden ${
              isMenuOpen
                ? "visible grid-rows-[1fr] animate-slide-down opacity-100"
                : "invisible pointer-events-none grid-rows-[0fr] opacity-0"
            }`}
            aria-hidden={!isMenuOpen}
          >
            <nav
              className="min-h-0 overflow-hidden pb-5"
              aria-label="Mobile navigation"
            >
              <ul className="flex flex-col gap-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => handleNavLinkClick(event, link)}
                      className="block rounded-md px-3 py-3 text-base text-neutral-700 hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-google-blue"
                    >
                      <span className="underline-from-center">
                        {link.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </header>
      <dialog
        ref={mediaArchiveDialogRef}
        aria-labelledby={mediaArchiveTitleId}
        onClose={() => setIsMediaArchiveOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            mediaArchiveDialogRef.current?.close();
          }
        }}
        className="m-auto w-[min(90vw,360px)] max-w-none rounded-2xl border-0 bg-white p-6 text-ink shadow-2xl backdrop:bg-[rgba(17,17,17,0.55)]"
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id={mediaArchiveTitleId}
            className="font-heading text-xl font-semibold text-ink"
          >
            Media Archive
          </h2>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => mediaArchiveDialogRef.current?.close()}
            className="grid size-8 shrink-0 place-items-center rounded-full text-ink hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        <p className="mt-3 text-base text-neutral-700">Coming soon</p>
      </dialog>
    </>
  );
}
