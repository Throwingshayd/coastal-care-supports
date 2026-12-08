import { useState } from "react";
import type { FormEvent } from "react";
import "./InnerPages.css";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div className="inner-page">
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let’s talk about the support you need</h1>
          <p className="section-lead">
            Reach out about support for someone you care for in Warrnambool and
            surrounds. Harry will reply and talk through next steps.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="contact-details">
        <div className="container contact-layout">
          <div>
            <h2 id="contact-details">How to reach Harry</h2>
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
                <span>Operator</span>
                <strong>Harry Lee · Coastal Care Supports</strong>
              </li>
            </ul>
          </div>

          <div>
            <h2 id="enquiry-form">Send an enquiry</h2>
            <p>
              For the quickest reply, call or email Harry. You can also leave a
              short message here.
            </p>

            {sent ? (
              <p className="form-success" role="status">
                Thanks. Please call{" "}
                <a href="tel:+61473907867">0473 907 867</a> or email{" "}
                <a href="mailto:harrisonlee.3280@gmail.com">
                  harrisonlee.3280@gmail.com
                </a>{" "}
                so Harry can get back to you.
              </p>
            ) : (
              <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
                <label>
                  Your name
                  <input type="text" name="name" autoComplete="name" required />
                </label>
                <label>
                  Your email
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                  />
                </label>
                <label>
                  Who are you enquiring for?
                  <input type="text" name="for" required />
                </label>
                <label>
                  How can we help?
                  <textarea name="message" rows={5} required />
                </label>
                <button type="submit" className="btn btn-primary">
                  Submit enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
