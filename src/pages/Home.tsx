import { Link } from "react-router-dom";
import { CoastalHero } from "../components/CoastalHero";
import "./Home.css";

const supports = [
  "Community outings & local events",
  "Sport, fitness & recreation activities",
  "Social skill development",
  "Building independence in public settings",
  "Transport to activities & appointments",
  "Exploring new hobbies & interests",
  "Supported getaways",
] as const;

const mission = [
  "Support individuals in achieving their goals",
  "Offer guidance through different scenarios",
  "Building life skills in a range of settings",
] as const;

export function Home() {
  return (
    <>
      <CoastalHero />

      <section className="section supports-band" aria-labelledby="supports-heading">
        <div className="container">
          <span className="eyebrow">Supports</span>
          <h2 id="supports-heading">What we can help with</h2>
          <p className="section-lead">
            Practical local support for people who want to stay active,
            connected, and involved — especially through community and sport.
          </p>
          <ul className="supports-compact">
            {supports.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link to="/supports" className="btn btn-outline">
            See all supports
          </Link>
        </div>
      </section>

      <section className="section about-band" aria-labelledby="about-heading">
        <div className="container about-band-grid">
          <div>
            <span className="eyebrow">Our approach</span>
            <h2 id="about-heading">Personal support, close to home</h2>
            <p className="section-lead">
              Coastal Care Supports is a small local team of support workers.
              We help people achieve personal goals, build confidence, and live
              on their terms — with genuine connections, not a big-company feel.
            </p>
            <ol className="mission-compact" aria-label="Mission">
              {mission.map((item, index) => (
                <li key={item}>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <div className="cta-group about-cta">
              <Link to="/about" className="btn btn-outline">
                Meet Harry
              </Link>
              <a href="tel:+61473907867" className="btn btn-primary">
                Call 0473 907 867
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
