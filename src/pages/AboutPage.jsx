import { Link } from "react-router-dom";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";
import ContextPopover from "../components/ContextPopover.jsx";
import "../App.css";

function AboutPage() {
  useDocumentTitle("William Dieden Richter");

  return (
    <div className="page">
      <hr className="rule" />

      <section className="section">
        <h1 className="intro-greeting">
          Was that life? Well then! Once more!
        </h1>
        <div className="section-body measure">
          <p>My name is William and I live in Copenhagen, Denmark.</p>
          <p>
            For the past four years I&rsquo;ve worked as a consultant at{" "}
            <ContextPopover
              term="Advisense"
              description="Governance, risk and compliance consultancy."
              href="https://advisense.com"
            >
              Advisense
            </ContextPopover>
            , helping banks measure and manage risk. Before that, I studied
            engineering in Sweden, where I also grew up.
          </p>
          <p>
            Most of my work involves taking things that are messy in reality and
            trying to make them precise enough to model mathematically. This
            website is where I explore some of the ideas I&rsquo;ve picked up
            along the way, and others that I simply find worth spending time on.
          </p>
          <p>
            If whatever you see overlaps with what you find interesting, I'm
            always happy to grab a coffee. You can reach me{" "}
            <a href="mailto:placeholder@example.com" className="contact-link">
              here
            </a>
            .
          </p>
        </div>
      </section>

      <hr className="rule" />

      <section className="section">
        <h2 className="section-label">Featured Video</h2>
        <Link
          to="/thoughts/crr3-risk-weight-derivation"
          className="featured-video-title"
        >
          From Regulatory Notation to a Stressed PD
        </Link>
        <p className="featured-video-summary">
          An animated derivation of the Basel/CRR3 IRB capital formula.
        </p>
        <video
          className="featured-video"
          src="/videos/crr3-risk-weight-derivation.mp4"
          controls
          playsInline
          preload="metadata"
        />
      </section>

      <hr className="rule" />

      <footer className="footer">
        <p>William Dieden Richter</p>
        <p>Copenhagen</p>
        <p>
          <a href="mailto:placeholder@example.com" className="contact-link">
            Email
          </a>
        </p>
        <p>
          <a
            href="https://linkedin.com/in/placeholder"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </p>
      </footer>
    </div>
  );
}

export default AboutPage;
