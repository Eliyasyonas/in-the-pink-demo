"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "./Wordmark";
import { ArrowRight, CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";
import { WA } from "@/lib/site";
import { FIRST_TRIAL, priceLabel } from "@/lib/packages";

const NAV_LINKS = [
  { href: "/classes", label: "Classes", num: "01" },
  { href: "/spa", label: "Spa", num: "02" },
  { href: "/cafe", label: "Cafe", num: "03" },
  { href: "/menu", label: "Menu", num: "04" },
];

const MENU_LINKS = [
  ...NAV_LINKS,
  { href: "/#experiences", label: "Experiences", num: "05" },
];

export default function Nav({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const bookHref =
    pathname === "/" || pathname === "/book" ? "/book" : "/classes?trial=1#book";

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`site-header${light ? " site-header--light" : " site-header--ink"}${open ? " is-open" : ""}`}
    >
      <div className="nav-inner">
        <Link href="/" className="brand" aria-label="In The Pink — home" onClick={closeMenu}>
          <Wordmark light={light} />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? "is-active" : undefined}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <Link href={bookHref} className="btn btn-primary btn-sm nav-book">
            Book first class
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {MENU_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
                <span aria-hidden="true">{link.num}</span>
              </Link>
            ))}
          </nav>
          <div className="mobile-menu__cta">
            <Link href={bookHref} className="btn btn-primary" onClick={closeMenu}>
              Book first class · {priceLabel(FIRST_TRIAL)}
              <ArrowRight />
            </Link>
            <a
              href={WA.question}
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              <WhatsAppIcon />
              Questions? WhatsApp us
            </a>
          </div>
          <p className="mobile-menu__note">
            Ladies-only Pilates, spa and cafe.
            <br />
            Park Heights Square 1, Dubai Hills Estate.
          </p>
        </div>
      )}
    </header>
  );
}
