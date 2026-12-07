import { Link } from "react-router-dom";
import { InlineMath } from "../../../components/TeX.jsx";
import "./crr3-derivation.css";

function CRR3Derivation() {
  return (
    <article className="post">
      <div className="post-body measure">
        <p>
          The <Link to="/thoughts/irb-risk-weight">previous post</Link> treated
          the Basel IRB capital formula as a black box: plug in{" "}
          <InlineMath tex="PD" /> and <InlineMath tex="LGD" />, get a risk
          weight out. This one opens the box. The regulatory formula is not
          arbitrary &mdash; it falls out of a one-factor credit-risk model once
          you ask a very specific question: &ldquo;how much worse does the
          default probability get in a severe systematic downturn?&rdquo;
        </p>
        <p>
          The video below derives the formula from that question, step by step:
          cleaning up the notation, introducing standardized default thresholds,
          combining terms, branching into the underlying Vasicek model to
          explain where the &ldquo;stressed&rdquo; probability comes from, then
          folding that back in to arrive at{" "}
          <InlineMath tex="K = \lambda(p_{\text{stress}} - p)" /> &mdash;
          capital as loss severity times the stress-induced jump in default
          probability.
        </p>
      </div>

      <div className="post-video">
        <video
          src="/videos/crr3-risk-weight-derivation.mp4"
          controls
          playsInline
          preload="metadata"
        />
      </div>

      <div className="post-body measure">
        <p>
          Rendered with{" "}
          <a
            href="https://www.manim.community/"
            target="_blank"
            rel="noreferrer"
          >
            Manim
          </a>
          , the animation engine behind 3Blue1Brown&rsquo;s videos.
        </p>
      </div>
    </article>
  );
}

export default CRR3Derivation;
