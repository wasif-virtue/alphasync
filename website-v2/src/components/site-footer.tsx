import Image from "next/image";
const currentYear = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a
  href="#home"
  className="brand footer-brand-logo"
  aria-label="AlphaSync 360 Solutions home"
>
  <Image
    src="/images/alphasync-logo.webp"
    alt="AlphaSync 360 Solutions"
    width={500}
    height={500}
    className="brand-logo footer-logo"
  />
</a>

          <p>
            Building dependable digital experiences and technology solutions
            for organizations ready to move forward.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h3>Explore</h3>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#industries">Industries</a>
          </div>

          <div>
            <h3>Connect</h3>
            <a href="#contact">Contact</a>
            <a href="https://vle.alphasync.us/" target="_blank" rel="noreferrer">
              Learning Portal
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {currentYear} AlphaSync 360 Solutions. All rights reserved.</p>
        <a href="/privacy-policy/">Privacy Policy</a>
      </div>
    </footer>
  );
}