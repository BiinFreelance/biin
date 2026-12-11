"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { nav } from "@/content/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuNav = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 24);
      setHidden(current > 160 && current > last + 3 && !open);
      if (current < last - 3) setHidden(false);
      last = current;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() =>
      menuNav.current?.querySelector("a")?.focus(),
    );
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (event.key === "Tab") {
        const links = menuNav.current?.querySelectorAll("a");
        const first = links?.[0];
        const last = links?.[links.length - 1];
        if (
          event.shiftKey &&
          document.activeElement === menuButton.current &&
          last
        ) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          menuButton.current?.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === menuButton.current &&
          first
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="scroll-progress theme-light" aria-hidden="true" />
      <header
        className={cn(
          "fixed inset-x-0 top-4 z-50 transition-transform duration-500",
          hidden && !open && "-translate-y-[150%]",
        )}
      >
        <Container>
          <div
            className={cn(
              "rounded-pill text-fg relative flex min-h-18 items-center justify-between px-4 transition-[background,backdrop-filter] md:px-6",
              open ? "theme-maroon bg-bg" : "theme-light",
              !open && scrolled
                ? "bg-bg/85 border-line border backdrop-blur-xl"
                : !open && "bg-bg/95",
            )}
          >
            <Link
              href="/"
              aria-label="BIIN home"
              className="text-accent relative z-50"
            >
              <Logo className="w-24 md:w-28" />
            </Link>
            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 md:flex"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Route}
                  aria-current={path === item.href ? "page" : undefined}
                  className="rounded-pill text-fg hover:text-accent relative px-4 py-2 text-sm font-medium transition-colors"
                >
                  {path === item.href && (
                    <motion.span
                      layoutId="active-nav"
                      className="rounded-pill bg-surface-2 absolute inset-0"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              ))}
            </nav>
            <button
              ref={menuButton}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
              className="border-line text-fg relative z-50 grid size-11 place-items-center rounded-full border md:hidden"
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </Container>
      </header>
      <noscript>
        <nav
          aria-label="Mobile navigation"
          className="theme-light bg-bg text-fg relative z-40 flex flex-wrap gap-4 px-4 pt-28 pb-4 md:hidden"
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </noscript>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            key="mobile-menu"
            className="theme-maroon bg-bg text-fg fixed inset-0 z-40 flex items-center md:hidden"
            initial={{
              clipPath: reduced ? "inset(0)" : "circle(0% at 90% 5%)",
            }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: reduced ? "inset(0)" : "circle(0% at 90% 5%)" }}
            transition={{
              duration: reduced ? 0 : 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Container>
              <nav
                ref={menuNav}
                aria-label="Mobile"
                className="flex flex-col gap-4 pt-20"
              >
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href as Route}
                    onClick={() => setOpen(false)}
                    aria-current={path === item.href ? "page" : undefined}
                    className="type-h2 border-line text-fg border-b py-2 focus-visible:outline-offset-2"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
