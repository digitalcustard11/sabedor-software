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
        <div className="wrap topbar-in">
          <span>{site.phones.join(" / ")}</span>
          <span>{site.email}</span>
          <span>{site.address[0]} {site.address[3]}</span>
        </div>
      </div>
      <div className="wrap navrow">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="Sabedor Software India" className="logo" />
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