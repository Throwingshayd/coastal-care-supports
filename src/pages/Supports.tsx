import { Link } from "react-router-dom";
import "./InnerPages.css";

const supports = [
  {
    title: "Community outings & local events",
    body: "Support to join local activities, events, and everyday outings across Warrnambool and surrounds.",
  },
  {
    title: "Sport, fitness & recreation activities",
    body: "Help staying active through sport, fitness, and recreation that fits the person’s interests and goals.",
  },
  {
    title: "Social skill development",
    body: "Gentle, practical support to build confidence connecting with others in everyday settings.",
  },
  {
    title: "Building independence in public settings",
    body: "Coaching and company while practising independence out in the community — at a comfortable pace.",
  },
  {
    title: "Transport to activities & appointments",
    body: "Help getting to where you need to be for activities, appointments, and community life.",
  },
  {
    title: "Exploring new hobbies & interests",
    body: "Trying new things together — hobbies and interests that make life fuller and more enjoyable.",
  },
  {
    title: "Supported getaways",
    body: "Support for short getaways so people can experience something new with trusted company.",
  },
] as const;

export function Supports() {
  return (
    <div className="inner-page">
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Supports</span>
          <h1>Plain-language support for everyday life</h1>
          <p className="section-lead">
            Harry supports people to stay active, connected, and involved —
            especially through community, sport, and building confidence in
            public settings.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="supports-list-heading">
        <div className="container">
          <h2 id="supports-list-heading" className="visually-hidden">
            Supports offered
          </h2>
          <ul className="plain-list">
            {supports.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>

          <aside className="note-block" aria-label="How support feels">
            <p>
              Support is personal and local. Ask Harry how a typical week might
              look for the person you support.
            </p>
          </aside>

          <div className="cta-group page-cta">
            <a href="tel:+61473907867" className="btn btn-primary">
              Call 0473 907 867
            </a>
            <Link to="/about" className="btn btn-outline">
              Meet Harry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
