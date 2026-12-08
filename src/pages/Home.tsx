import { Link } from "react-router-dom";
import { CoastalHero } from "../components/CoastalHero";
import "./Home.css";

const sampleSupports = [
  {
    title: "Community outings & local events",
    body: "Getting out around Warrnambool — local events, everyday adventures, and time in the community.",
  },
  {
    title: "Sport, fitness & recreation",
    body: "Staying active through sport, fitness, and recreation that matches the person’s energy and goals.",
  },
  {
    title: "Independence in public settings",
    body: "Building confidence and life skills out and about — with steady, trusted support beside you.",
  },
] as const;

export function Home() {
  return (
    <>
      <CoastalHero />

      <section className="section who-section" aria-labelledby="who-heading">
        <div className="container who-grid">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 id="who-heading">Local support with a coastal heart</h2>
            <p className="section-lead">
              Coastal Care Supports is Harry’s disability support service in
              Warrnambool and surrounds — practical help that feels personal,
              reliable, and safe.
            </p>
            <p>
              If you’re looking for support that feels like family, you’re in
              the right place.
            </p>
          </div>
          <aside className="who-panel" aria-labelledby="who-help">
            <h3 id="who-help">Who we help</h3>
            <p>
              Families, carers, and plan managers looking for steady support —
              and participants browsing with someone they trust.
            </p>
            <p>
              Service area: <strong>Warrnambool and surrounds</strong>.
            </p>
          </aside>
        </div>
      </section>

      <section className="section sample-section" aria-labelledby="sample-heading">
        <div className="container">
          <span className="eyebrow">Supports</span>
          <h2 id="sample-heading">Support that fits everyday life</h2>
          <p className="section-lead">
            From community outings to sport, transport, hobbies, and supported
            getaways — help that keeps people active, connected, and involved.
          </p>
          <ul className="support-list">
            {sampleSupports.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
          <Link to="/supports" className="btn btn-outline">
            See all supports
          </Link>
        </div>
      </section>

      <section className="section approach-section" aria-labelledby="approach-heading">
        <div className="container approach-inner">
          <div>
            <span className="eyebrow">Harry’s approach</span>
            <h2 id="approach-heading">Goals, confidence, and living on your terms</h2>
            <p className="section-lead">
              Harry is passionate about helping people achieve personal goals,
              build confidence, and stay involved in community life — often
              through sport and physical activity. A trusted presence who
              empowers, encourages, and makes everyday life more enjoyable.
            </p>
          </div>
          <Link to="/about" className="btn btn-outline">
            Meet Harry
          </Link>
        </div>
      </section>

      <section className="section cta-band" aria-labelledby="home-cta-heading">
        <div className="container">
          <h2 id="home-cta-heading">Ready to start a conversation?</h2>
          <p>
            Call or email Harry about the support you need.
          </p>
          <div className="cta-group">
            <a href="tel:+61473907867" className="btn btn-primary">
              Call 0473 907 867
            </a>
            <Link to="/contact" className="btn btn-secondary">
              Contact details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
