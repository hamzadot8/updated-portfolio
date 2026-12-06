"use client";

import { useEffect, useRef, useState } from "react";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // The hero is watched too, so scrolling back to the top clears the current link.
    const sections = ["#top", ...nav.map((item) => item.href)]
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === "top" ? null : `#${entry.target.id}`);
        }
      },
      // A section counts as current while it crosses the band just under the header.
      { rootMargin: "-20% 0px -75% 0px" },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-paper/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="#top" className="font-hand text-xl font-semibold transition-colors duration-150 hover:text-pen">
          Muhammad Hamza
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className="marker px-2 py-1 font-medium transition-[background-size,color] duration-200 ease-out [background-size:0%_0.62em] hover:text-pen aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-4 aria-[current]:[background-size:100%_0.62em]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="sketch px-4 py-1.5 font-hand font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Primary"
        className={`${open ? "block" : "hidden"} border-b border-dashed border-graphite/50 bg-paper px-5 pb-4 md:hidden`}
      >
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className="block py-3 font-hand text-3xl font-semibold active:text-pen"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
