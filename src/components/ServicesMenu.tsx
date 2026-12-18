"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NavLink } from "@/lib/site-config";

interface ServicesMenuProps {
  /** The services hub link, shown as the menu's own label. */
  hub: NavLink;
  /** Service pages listed in the menu, with descriptive anchor text. */
  links: readonly NavLink[];
}

/**
 * Desktop services menu, built as a disclosure: the "Services" link goes to
 * the hub, and the button beside it shows or hides the list of service pages.
 * Escape, a click outside, or choosing a link closes it.
 */
export function ServicesMenu({ hub, links }: ServicesMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <li ref={rootRef} className="relative flex items-center">
      <Link
        href={hub.href}
        className="inline-flex min-h-11 items-center font-medium hover:text-accent"
      >
        {hub.label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        aria-label="Service pages"
        onClick={() => setOpen(!open)}
        className="inline-flex size-11 items-center justify-center rounded-md hover:text-accent"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`size-4 fill-none stroke-current stroke-2 transition-transform ${open ? "rotate-180" : ""}`}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul
        id="services-menu"
        hidden={!open}
        className="absolute top-full left-0 z-50 w-80 rounded-2xl border border-line bg-paper p-2 shadow-lg"
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-md px-3 py-2 font-medium hover:bg-stone hover:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}
