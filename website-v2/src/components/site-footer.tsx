
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";

const currentYear = new Date().getFullYear();

export default function SiteFooter() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const footerNavigation = siteConfig.navigation.filter(
    (item) => item.label !== "Contact"
  );

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link
            href="/"
            className="brand footer-brand-logo"
            aria-label={`${siteConfig.name} home`}
          >
            <Image
              src="/images/alphasync-logo.webp"
              alt={siteConfig.name}
              width={500}
              height={500}
              className="brand-logo footer-logo"
            />
          </Link>

          <p>
            Building dependable digital experiences and technology solutions
            for organizations ready to move forward.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h3>Explore</h3>

            {footerNavigation.map((item) => (
              <Link
                key={item.label}
                href={isHomePage ? item.homeHref : item.href}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div>
            <h3>Connect</h3>

            <Link href={isHomePage ? "#contact" : "/contact"}>
              Contact
            </Link>

            <a
              href="https://vle.alphasync.us/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learning Portal
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {currentYear} {siteConfig.name}. All rights reserved.
        </p>

        <Link href="/privacy-policy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
