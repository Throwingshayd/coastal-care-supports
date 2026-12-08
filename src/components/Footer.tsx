import { assetUrl } from "../assets";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img
            src={assetUrl("assets/flyer-logo.jpg")}
            alt=""
            width={52}
            height={52}
          />
          <div>
            <strong>Coastal Care Supports</strong>
            <p className="footer-meta">
              Disability support in Warrnambool and surrounds
            </p>
          </div>
        </div>
        <div>
          <p className="footer-meta">
            Harry Lee ·{" "}
            <a href="tel:+61473907867">0473 907 867</a> ·{" "}
            <a href="mailto:harrisonlee.3280@gmail.com">
              harrisonlee.3280@gmail.com
            </a>
          </p>
          <p className="footer-note">
            Local support you can reach by phone or email.
          </p>
        </div>
      </div>
    </footer>
  );
}
