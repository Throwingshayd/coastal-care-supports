import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { assetUrl } from "../assets";
import "./Header.css";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/supports", label: "Supports" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

type HeaderProps = {
  variant?: "hero" | "light";
};

export function Header({ variant = "hero" }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header${variant === "light" ? " on-light" : ""}`}>
      <div className="container header-inner">
        <Link
          to="/"
          className="brand-link"
          onClick={() => setOpen(false)}
          aria-label="Coastal Care Supports home"
        >
          <img
            src={assetUrl("assets/flyer-logo.jpg")}
            alt="Coastal Care Supports"
            className="brand-logo"
            width={56}
            height={56}
          />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="nav-toggle-label">{open ? "Close" : "Menu"}</span>
          <span className="nav-toggle-bars" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <nav
          id="site-nav"
          className={`site-nav${open ? " is-open" : ""}`}
          aria-label="Primary"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={"end" in item ? item.end : false}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            href="tel:+61473907867"
            className="btn btn-primary nav-cta"
            onClick={() => setOpen(false)}
          >
            Call 0473 907 867
          </a>
        </nav>
      </div>
    </header>
  );
}
