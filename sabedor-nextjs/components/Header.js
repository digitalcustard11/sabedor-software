"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

const MOBILE_BREAKPOINT = 860;

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href) =>
    href === "/" ? path === "/" : path === href || path.startsWith(href + "/");

  // Close the menu whenever the route changes (links, back/forward buttons)
  useEffect(() => {
    setOpen(false);
  }, [path]);

  // Close on Escape, and when the viewport grows to desktop size
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      {/* Topbar scrolls away normally; only the main nav row is sticky */}
      <div className="topbar">
        <div className="wrap topbar-in">
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <span>
              <strong>Reception:</strong>{" "}
              <a href="tel:+919225360135" style={{ color: "inherit", textDecoration: "none" }}>9225360135</a>
            </span>
            <span>
              <strong>Admin:</strong>{" "}
              <a href="tel:+919168187135" style={{ color: "inherit", textDecoration: "none" }}>9168187135</a>
            </span>
            <span>
              <strong>HR:</strong>{" "}
              <a href="tel:+918421857135" style={{ color: "inherit", textDecoration: "none" }}>8421857135</a>
            </span>
          </div>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href={site.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#ff4d4d", textDecoration: "none", fontWeight: 600 }}
            >
              ▶ YouTube
            </a>
            <a
              href={site.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#ff94b8", textDecoration: "none", fontWeight: 600 }}
            >
              📷 Instagram
            </a>
            <span>{site.email}</span>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="wrap navrow">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.png" alt="Sabedor Software" className="logo" />
          </Link>

          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>

          <nav id="menu" className={open ? "nav open" : "nav"} aria-label="Main">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(n.href) ? "page" : undefined}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}