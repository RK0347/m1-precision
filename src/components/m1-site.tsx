import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { company, mainNavigation, navigation } from "@/data/m1-content";

export function Brand() {
  return (
    <Link to="/" className="m1-brand" aria-label="M1 Precisions home">
      <span className="m1-brand__symbol" aria-hidden="true">
        <span />
      </span>
      <span className="m1-brand__name">M1 Precisions</span>
    </Link>
  );
}

export function SiteHeader({ activePath }: { activePath: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="m1-header">
      <div className="m1-header__inner">
        <Brand />
        <nav className="m1-desktop-nav" aria-label="Main navigation">
          {mainNavigation.slice(0, 5).map((item) => (
            <Link
              className="m1-nav-link"
              aria-current={activePath === item.href ? "page" : undefined}
              key={item.href}
              to={item.href}
            >
              {item.label}
            </Link>
          ))}
          <Button className="m1-header__cta" asChild>
            <Link
              to="/contact"
              aria-current={activePath === "/contact" ? "page" : undefined}
            >
              Get a Quote <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </nav>
        <Button
          ref={toggleRef}
          className="m1-menu-toggle"
          variant="outline"
          size="icon"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="m1-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {menuOpen && (
        <nav
          id="m1-mobile-navigation"
          className="m1-mobile-nav"
          aria-label="Mobile navigation"
        >
          {mainNavigation.slice(0, 5).map((item) => (
            <Link
              className="m1-mobile-nav__link"
              aria-current={activePath === item.href ? "page" : undefined}
              key={item.href}
              to={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label} <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
          <Button className="m1-mobile-nav__cta" asChild>
            <Link to="/contact">
              Get a Quote <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <p className="m1-mobile-nav__location">{company.location}</p>
        </nav>
      )}
    </header>
  );
}

export function MobileContactBar() {
  return (
    <div className="m1-mobile-contact-bar" aria-label="Quick contact">
      <Link className="m1-mobile-contact-bar__quote" to="/contact">
        Request a Quote <ArrowRight aria-hidden="true" />
      </Link>
      <Link className="m1-mobile-contact-bar__call" to="/contact" hash="phone">
        Call
      </Link>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="m1-footer">
      <div className="m1-footer__main">
        <div className="m1-footer__intro">
          <Brand />
          <p>Precision machining for industrial requirements.</p>
        </div>
        <div className="m1-footer__navigation">
          <p className="m1-footer__label">Explore</p>
          {navigation.slice(1).map((item) => (
            <Link key={item.href} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="m1-footer__contact">
          <p className="m1-footer__label">Contact</p>
          <p>{company.address}</p>
          <p>{company.phone}</p>
          <p>{company.email}</p>
        </div>
      </div>
      <div className="m1-footer__bottom">
        <span>{company.location}</span>
        <span>© {new Date().getFullYear()} M1 Precisions</span>
      </div>
    </footer>
  );
}

export function SiteLayout({
  activePath,
  children,
}: {
  activePath: string;
  children: ReactNode;
}) {
  return (
    <div className="m1-site">
      <SiteHeader activePath={activePath} />
      <main>{children}</main>
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="m1-eyebrow">{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div className="m1-section-heading">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {description && <p className="m1-section-heading__description">{description}</p>}
    </div>
  );
}

export function TextLink({
  to,
  children,
}: {
  to: "/contact" | "/capabilities" | "/about" | "/machinery-quality" | "/industries-applications";
  children: ReactNode;
}) {
  return (
    <Link className="m1-text-link" to={to}>
      {children} <ArrowRight aria-hidden="true" />
    </Link>
  );
}