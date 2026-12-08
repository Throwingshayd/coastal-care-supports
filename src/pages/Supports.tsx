import { useId, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import "./InnerPages.css";

const supportTabs = [
  {
    id: "community",
    label: "Community & outings",
    intro:
      "Getting out and about locally — events, everyday outings, and the travel that makes them possible.",
    items: [
      {
        title: "Community outings & local events",
        body: "Support to join local activities, events, and everyday outings across Warrnambool and surrounds.",
      },
      {
        title: "Transport to activities & appointments",
        body: "Help getting to where you need to be for activities, appointments, and community life.",
      },
      {
        title: "Supported getaways",
        body: "Support for short getaways so people can experience something new with trusted company.",
      },
    ],
  },
  {
    id: "active",
    label: "Sport & hobbies",
    intro:
      "Staying active and trying new things — sport, fitness, recreation, and fresh interests.",
    items: [
      {
        title: "Sport, fitness & recreation activities",
        body: "Help staying active through sport, fitness, and recreation that fits the person’s interests and goals.",
      },
      {
        title: "Exploring new hobbies & interests",
        body: "Trying new things together — hobbies and interests that make life fuller and more enjoyable.",
      },
    ],
  },
  {
    id: "skills",
    label: "Skills & confidence",
    intro:
      "Building social confidence and independence in everyday public settings, at a comfortable pace.",
    items: [
      {
        title: "Social skill development",
        body: "Gentle, practical support to build confidence connecting with others in everyday settings.",
      },
      {
        title: "Building independence in public settings",
        body: "Coaching and company while practising independence out in the community — at a comfortable pace.",
      },
    ],
  },
] as const;

type TabId = (typeof supportTabs)[number]["id"];

export function Supports() {
  const baseId = useId();
  const [activeId, setActiveId] = useState<TabId>(supportTabs[0].id);

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const currentIndex = supportTabs.findIndex((tab) => tab.id === activeId);
    if (currentIndex < 0) {
      return;
    }

    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % supportTabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + supportTabs.length) % supportTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = supportTabs.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const nextTab = supportTabs[nextIndex];
    setActiveId(nextTab.id);
    const nextButton = document.getElementById(`${baseId}-tab-${nextTab.id}`);
    nextButton?.focus();
  }

  return (
    <div className="inner-page">
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Supports</span>
          <h1>Plain-language support for everyday life</h1>
          <p className="section-lead">
            Our support workers help people stay active, connected, and involved
            — especially through community, sport, and building confidence in
            public settings.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="supports-tabs-heading">
        <div className="container">
          <h2 id="supports-tabs-heading" className="visually-hidden">
            Supports by category
          </h2>

          <div className="supports-tabs">
            <div
              className="supports-tablist"
              role="tablist"
              aria-label="Support categories"
            >
              {supportTabs.map((tab) => {
                const selected = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    className={`supports-tab${selected ? " is-active" : ""}`}
                    onClick={() => setActiveId(tab.id)}
                    onKeyDown={onTabKeyDown}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {supportTabs.map((tab) => {
              const selected = tab.id === activeId;
              return (
                <div
                  key={tab.id}
                  role="tabpanel"
                  id={`${baseId}-panel-${tab.id}`}
                  aria-labelledby={`${baseId}-tab-${tab.id}`}
                  hidden={!selected}
                  className="supports-tabpanel"
                >
                  {selected ? (
                    <>
                      <p className="supports-tab-intro">{tab.intro}</p>
                      <ul className="supports-tab-items">
                        {tab.items.map((item) => (
                          <li key={item.title}>
                            <h3>{item.title}</h3>
                            <p>{item.body}</p>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>
              );
            })}
          </div>

          <aside className="note-block" aria-label="How support feels">
            <p>
              Support is personal and local. Ask us how a typical week might
              look for the person you support — and which of our workers would
              be the right fit.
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
