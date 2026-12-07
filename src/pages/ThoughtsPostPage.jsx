import { Link, useParams } from "react-router-dom";
import posts from "../content/registry.js";
import { formatDate } from "../lib/date.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";
import "./thoughts.css";

function ThoughtsPostPage() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  useDocumentTitle(
    post ? `${post.title} — William Dieden Richter` : "William Dieden Richter",
  );

  if (!post) {
    return (
      <div className="page">
        <section className="section">
          <p>
            Couldn&rsquo;t find that post. Back to{" "}
            <Link to="/thoughts">Thoughts</Link>.
          </p>
        </section>
      </div>
    );
  }

  const { Component } = post;

  return (
    <div className="page">
      <section className="section post-header">
        <Link to="/thoughts" className="post-back">
          ← Thoughts
        </Link>
        <h1 className="post-title">{post.title}</h1>
        <span className="post-date">{formatDate(post.date)}</span>
        {post.tags?.length > 0 && (
          <span className="post-tags">{post.tags.join(" · ")}</span>
        )}
      </section>

      <Component />
    </div>
  );
}

export default ThoughtsPostPage;
