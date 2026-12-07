import { useDocumentTitle } from "../lib/useDocumentTitle.js";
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
          <p>
            I live in Copenhagen, Denmark, and here you&rsquo;ll find things
            that I find interesting.
          </p>
          <p>
            If you find something interesting, please{" "}
            <a href="mailto:placeholder@example.com" className="contact-link">
              reach out
            </a>{" "}
            and we&rsquo;ll grab a coffee.
          </p>
        </div>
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
