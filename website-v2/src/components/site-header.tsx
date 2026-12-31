
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          href="/"
          className="brand"
          aria-label={`${siteConfig.name} home`}
          onClick={closeMenu}
        >
          <Image
            src="/images/alphasync-logo.webp"
            alt={siteConfig.name}
            width={500}
            height={500}
            className="brand-logo"
            priority
          />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {siteConfig.navigation
            .filter((item) => item.label !== "Contact")
            .map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}

          <Link
            href="/contact"
            className="button button-small button-primary nav-cta"
            onClick={closeMenu}
          >
            Let&apos;s Talk <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
