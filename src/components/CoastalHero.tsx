import { assetUrl } from "../assets";
import "./CoastalHero.css";

export function CoastalHero() {
  return (
    <section className="coastal-hero" aria-labelledby="hero-heading">
      <div className="hero-sky" aria-hidden="true" />

      <svg
        className="hero-whale"
        viewBox="0 0 320 120"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="hero-whale-shape"
          d="M28 72 C58 42 98 34 142 40 C188 46 228 36 262 48 C278 54 292 62 304 74 C286 68 268 70 252 78 C236 86 214 92 188 90 C154 88 126 78 98 76 C72 74 48 80 28 72 Z"
        />
        <path
          className="hero-whale-tail"
          d="M28 72 C18 66 10 58 4 48 C14 56 20 64 28 72 Z"
        />
      </svg>

      <div className="hero-sea" aria-hidden="true">
        <svg
          className="hero-wave hero-wave-back"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120 C240,180 360,40 720,100 C1080,160 1200,60 1440,110 L1440,220 L0,220 Z"
            fill="currentColor"
          />
        </svg>
        <svg
          className="hero-wave hero-wave-mid"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <path
            d="M0,140 C200,80 420,180 720,130 C1020,80 1240,160 1440,120 L1440,220 L0,220 Z"
            fill="currentColor"
          />
        </svg>
        <svg
          className="hero-wave hero-wave-front"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <path
            d="M0,160 C260,120 480,190 760,150 C1040,110 1220,170 1440,140 L1440,220 L0,220 Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="hero-shore" aria-hidden="true" />

      <div className="container hero-content">
        <p className="hero-brand">
          <img
            src={assetUrl("assets/flyer-logo.jpg")}
            alt=""
            className="hero-brand-logo"
            width={96}
            height={96}
          />
        </p>
        <p className="hero-kicker">
          Disability support in Warrnambool &amp; surrounds
        </p>
        <h1 className="hero-headline" id="hero-heading">
          Coastal Care Supports
        </h1>
        <p className="hero-lead">
          Hi, I’m Harry — helping people stay active, connected, and involved in
          community life, on their terms. Support that feels like family.
        </p>
        <ul className="hero-contact" aria-label="Contact Harry">
          <li>
            <a href="tel:+61473907867">0473 907 867</a>
          </li>
          <li>
            <a href="mailto:harrisonlee.3280@gmail.com">
              harrisonlee.3280@gmail.com
            </a>
          </li>
        </ul>
        <div className="cta-group hero-cta">
          <a href="tel:+61473907867" className="btn btn-primary">
            Call Harry
          </a>
          <a
            href="mailto:harrisonlee.3280@gmail.com"
            className="btn btn-secondary"
          >
            Email Harry
          </a>
        </div>
      </div>
    </section>
  );
}
