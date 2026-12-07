import { useId, useRef, useState } from "react";
import "./ContextPopover.css";

// Reusable "reveal context on demand" interaction: wraps a short piece of text
// (a term, an acronym, a company name) with a hover/focus-triggered popover so
// the explanation doesn't have to live inline in the copy. Works with a mouse
// (hover), a keyboard (focus), and touch (tap, via the native focus it causes).
function ContextPopover({
  term,
  description,
  href,
  linkLabel = "Visit site ↗",
  children,
}) {
  const [open, setOpen] = useState(false);
  const popoverId = useId();
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);

  function close() {
    setOpen(false);
  }

  // Only close once focus has actually left the wrapper (button + popover),
  // so tabbing from the trigger into the popover's link doesn't dismiss it.
  function handleBlur(event) {
    if (!wrapperRef.current.contains(event.relatedTarget)) {
      close();
    }
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      close();
      buttonRef.current?.focus();
    }
  }

  return (
    <span
      ref={wrapperRef}
      className="context-term-wrapper"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
      onFocus={() => setOpen(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={buttonRef}
        type="button"
        className="context-term"
        aria-expanded={open}
        aria-controls={popoverId}
      >
        {children ?? term}
      </button>
      <span
        id={popoverId}
        role="group"
        aria-label={`About ${term}`}
        className="context-popover"
        hidden={!open}
      >
        <strong className="context-popover-term">{term}</strong>
        <span className="context-popover-desc">{description}</span>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="context-popover-link"
          >
            {linkLabel}
          </a>
        )}
      </span>
    </span>
  );
}

export default ContextPopover;
