import { Link } from "react-router-dom";
import posts from "../content/registry.js";
import { formatDate } from "../lib/date.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";
import "../App.css";

function AboutPage() {
  useDocumentTitle("William Dieden Richter");
  const latestPost = posts[0];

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
            <a href="mailto:william@diedenrichter.com" className="contact-link">
              reach out
            </a>{" "}
            and we&rsquo;ll grab a coffee.
          </p>
        </div>
      </section>

      <hr className="rule" />

      {latestPost && (
        <>
          <section className="section">
            <h2 className="section-label">Latest Post</h2>
            <div className="selected-thoughts">
              <Link
                to={`/thoughts/${latestPost.slug}`}
                className="selected-thought"
              >
                <h3 className="selected-thought-title">{latestPost.title}</h3>
                <p className="selected-thought-summary">{latestPost.summary}</p>
                <span className="selected-thought-meta">
                  {formatDate(latestPost.date)}
                </span>
              </Link>
            </div>
          </section>

          <hr className="rule" />
        </>
      )}

      <footer className="footer">
        <p>William Dieden Richter</p>
        <p>Copenhagen</p>
        <p>
          <a href="mailto:william@diedenrichter.com" className="contact-link">
            Email
          </a>
        </p>
        <p>
          <a
            href="https://www.linkedin.com/in/william-dieden-richter-/"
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
