import { Link } from "react-router-dom";
import { assetUrl } from "../assets";
import "./InnerPages.css";

const mission = [
  {
    n: "01",
    title: "Support individuals in achieving their goals",
    body: "Start with what matters to the person — then build support that helps those goals feel reachable.",
  },
  {
    n: "02",
    title: "Offer guidance through different scenarios",
    body: "A calm, trusted presence when situations are new, tricky, or just need someone steady beside you.",
  },
  {
    n: "03",
    title: "Building life skills in a range of settings",
    body: "Practise independence at home, in the community, and out and about — at a pace that feels right.",
  },
] as const;

export function About() {
  return (
    <div className="inner-page">
      <header className="page-hero">
        <div className="container about-hero">
          <div>
            <span className="eyebrow">About</span>
            <h1>Hi, I’m Harry</h1>
            <p className="section-lead">
              Owner of Coastal Care Supports in Warrnambool and surrounds. I
              work alongside our support workers to help people achieve personal
              goals, build confidence, and live fulfilling lives on their terms.
            </p>
          </div>
          <figure className="harry-portrait">
            <img
              src={assetUrl("assets/harry-lee-portrait.jpg")}
              alt="Harry Lee, smiling, wearing a navy polo shirt"
              width={180}
              height={180}
            />
            <figcaption>Harry Lee · Coastal Care Supports</figcaption>
          </figure>
        </div>
      </header>

      <section className="section" aria-labelledby="about-harry">
        <div className="container prose-block">
          <h2 id="about-harry">Support that feels like family</h2>
          <p>
            I especially enjoy supporting people to stay active, connected, and
            involved in their community, often through sport and physical
            activity.
          </p>
          <p>
            My goal is to be a reliable, safe, and trusted presence — someone who
            empowers, encourages, and makes everyday life more enjoyable. Unlike
            larger companies, I focus on building genuine, personal connections,
            so you can feel confident knowing your support comes from someone who
            truly cares.
          </p>
          <p>
            If you’re looking for support that feels like family, I’d love to
            connect with you.
          </p>
        </div>
      </section>

      <section className="section band-soft" aria-labelledby="mission-heading">
        <div className="container">
          <span className="eyebrow">Our mission</span>
          <h2 id="mission-heading">Three things that guide the work</h2>
          <ol className="plain-list values-list mission-list">
            {mission.map((item) => (
              <li key={item.n}>
                <span className="mission-num" aria-hidden="true">
                  {item.n}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
          <div className="cta-group page-cta">
            <Link to="/contact" className="btn btn-primary">
              Get in touch
            </Link>
            <Link to="/supports" className="btn btn-outline">
              View supports
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
