import { Link } from "react-router-dom";
import posts from "../content/registry.js";
import { formatDate } from "../lib/date.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";
import "./thoughts.css";

function ThoughtsIndexPage() {
  useDocumentTitle("Thoughts — William Dieden Richter");

  return (
    <div className="page">
      <section className="section">
        <h1 className="section-label">Thoughts</h1>
        <div className="thoughts-list">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/thoughts/${post.slug}`}
              className="thought-card"
            >
              <span className="thought-card-date">{formatDate(post.date)}</span>
              <h3 className="thought-card-title">{post.title}</h3>
              <p className="thought-card-summary">{post.summary}</p>
              {post.tags?.length > 0 && (
                <span className="thought-card-tags">
                  {post.tags.join(" · ")}
                </span>
              )}
            </Link>
          ))}
          {posts.length === 0 && (
            <p className="thoughts-empty">Nothing published yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default ThoughtsIndexPage;
