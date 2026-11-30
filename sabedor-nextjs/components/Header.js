"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="topbar">
        <div className="wrap topbar-in" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <span><strong>Reception:</strong> <a href="tel:+919225360135" style={{ color: "inherit", textDecoration: "none" }}>9225360135</a></span>
            <span><strong>Admin:</strong> <a href="tel:+919168187135" style={{ color: "inherit", textDecoration: "none" }}>9168187135</a></span>
            <span><strong>HR:</strong> <a href="tel:+918421857135" style={{ color: "inherit", textDecoration: "none" }}>8421857135</a></span>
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
      <div className="wrap navrow">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="Sabedor Software" className="logo" />
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          Menu
        </button>
        <nav id="menu" className={open ? "nav open" : "nav"}>
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={(n.href === "/" ? path === "/" : path.startsWith(n.href)) ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
