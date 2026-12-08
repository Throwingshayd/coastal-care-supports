import "./InnerPages.css";

export function Contact() {
  return (
    <div className="inner-page">
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let’s talk about the support you need</h1>
          <p className="section-lead">
            Reach out about support for someone you care for in Warrnambool and
            surrounds. We’ll talk through next steps with our team.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="contact-details">
        <div className="container contact-layout">
          <div>
            <h2 id="contact-details">How to reach us</h2>
            <ul className="contact-facts">
              <li>
                <span>Phone</span>
                <strong>
                  <a href="tel:+61473907867">0473 907 867</a>
                </strong>
              </li>
              <li>
                <span>Email</span>
                <strong>
                  <a href="mailto:harrisonlee.3280@gmail.com">
                    harrisonlee.3280@gmail.com
                  </a>
                </strong>
              </li>
              <li>
                <span>Area</span>
                <strong>Warrnambool and surrounds, Victoria</strong>
              </li>
              <li>
                <span>Owner</span>
                <strong>Harry Lee · Coastal Care Supports</strong>
              </li>
            </ul>
            <div className="cta-group page-cta">
              <a href="tel:+61473907867" className="btn btn-primary">
                Call 0473 907 867
              </a>
              <a
                href="mailto:harrisonlee.3280@gmail.com"
                className="btn btn-outline"
              >
                Email us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
