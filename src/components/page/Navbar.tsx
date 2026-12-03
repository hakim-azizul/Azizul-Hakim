"use client";

import { AnimatePresence, motion, useScroll } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import ThemeToggle from "./ThemeToggle";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { navLinks } from "@/data/nav";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}
function getScrolled(): boolean {
  return window.scrollY > 24;
}
function getServerScrolled(): boolean {
  return false;
}

export default function Navbar() {
  const [activeHref, setActiveHref] = useState<string>("#home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const scroll = useSmoothScroll();
  const reduced = useReducedMotion();
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);
  const { scrollYProgress } = useScroll();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // A section becomes active when it crosses the narrow band around 45–50%
  // of the viewport, so the highlight follows reading position rather than
  // whichever section merely covers the most pixels.
  useEffect(() => {
    const targets = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((element): element is HTMLElement => element !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        setActiveHref(`#${visible[0].target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  // A short final section can sit below the reading line at page bottom.
  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        setActiveHref(navLinks[navLinks.length - 1].href);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile sheet is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") closeMobile();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, closeMobile]);

  const goTo = useCallback(
    (href: string) => {
      scroll?.scrollTo(href);
      window.history.replaceState(null, "", href);
      if (mobileOpen) closeMobile();
    },
    [scroll, mobileOpen, closeMobile],
  );

  const trapFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    if (!focusables || focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const renderLink = (link: (typeof navLinks)[number], mobile = false) => {
    const active = activeHref === link.href;
    return (
      <a
        key={`${mobile ? "mobile" : "desktop"}-${link.href}`}
        href={link.href}
        aria-current={active ? "true" : undefined}
        onClick={(event) => {
          event.preventDefault();
          goTo(link.href);
        }}
        className={cn(
          "focus-ring relative rounded-full px-3.5 py-2 text-sm font-medium",
          mobile ? "block" : "hidden md:block",
        )}
      >
        {active ? (
          <motion.span
            layoutId={mobile ? "nav-active-mobile" : "nav-active-desktop"}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute inset-0 rounded-full bg-accent/10"
          />
        ) : null}
        <span
          className={cn(
            "relative",
            active ? "text-accent" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {link.label}
        </span>
      </a>
    );
  };

  return (
    <>
      <a
        href="#home"
        onClick={(event) => {
          event.preventDefault();
          goTo("#home");
        }}
        className="focus-ring sr-only rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100"
      >
        Skip to content
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-4 z-50">
        <div className="page-container flex justify-center">
          <motion.nav
          aria-label="Primary"
          animate={{ scale: scrolled ? 0.96 : 1, opacity: scrolled ? 0.96 : 1 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="pointer-events-auto relative w-full max-w-[860px]"
        >
          <div
            className={cn(
              "flex items-center justify-between gap-2 rounded-full border border-border bg-surface/70 shadow-lg backdrop-blur-xl transition-[padding] duration-300",
              scrolled ? "px-3 py-1.5 backdrop-blur-2xl" : "px-4 py-2.5",
            )}
          >
            <a
              href="#home"
              aria-label="Azizul Hakim — home"
              onClick={(event) => {
                event.preventDefault();
                goTo("#home");
              }}
              className="focus-ring flex shrink-0 items-center gap-0.5 rounded-full font-mono text-xl font-bold tracking-tight"
            >
              <span className="text-foreground">{"{"}</span>
              <span className="border-b-2 border-accent pb-0.5 text-foreground">A</span>
              <span className="text-foreground">{"}"}</span>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => renderLink(link))}
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href={socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                download="Azizul-Hakim-Resume.pdf"
                className="focus-ring hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors duration-fast hover:bg-accent/85 sm:inline-flex"
              >
                <Download className="size-4" />
                Resume
              </a>
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                className="focus-ring flex size-9 items-center justify-center rounded-full border border-border bg-secondary/80 text-foreground transition-colors duration-fast hover:bg-muted md:hidden"
              >
                {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>

          {!reduced ? (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: scrollYProgress }}
              className="mt-1 h-0.5 origin-left rounded-full bg-accent"
            />
          ) : null}

          <AnimatePresence>
            {mobileOpen ? (
              <motion.div
                key="mobile-navigation"
                id="mobile-navigation"
                ref={panelRef}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: EASE }}
                onKeyDown={trapFocus}
                className="absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-border bg-surface/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
              >
                {navLinks.map((link) => renderLink(link, true))}
                <a
                  href={socials.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Azizul-Hakim-Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="focus-ring mt-1 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground"
                >
                  <Download className="size-4" />
                  Resume
                </a>
              </motion.div>
            ) : null}
          </AnimatePresence>
          </motion.nav>
        </div>
      </header>
    </>
  );
}
