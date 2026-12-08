import { createPortal } from "react-dom";
import { useEffect, useRef } from "react";
import "./backdrop.css";

const FOCUSABLE =
  "input, textarea, select, button, [tabindex]:not([tabindex='-1'])";

// The popup with the forms. It works as a dialog should: the first field
// gets the focus when it opens, Tab stays inside it, and it closes with
// Escape, with the x button or by clicking the grey area around the card.
export default function Backdrop({ onClose, label, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    const node = dialog.current;

    const first =
      node.querySelector("input, textarea, select") ||
      node.querySelector("button[type='submit']");
    if (first) {
      first.focus();
      if (first.select) first.select();
    }

    const handleKeyDown = (e) => {
      // a drag with the keyboard uses Escape to cancel, that is not for us
      if (e.defaultPrevented) return;
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const focusable = Array.from(node.querySelectorAll(FOCUSABLE)).filter(
        (element) => !element.disabled,
      );
      if (focusable.length === 0) return;
      const firstElement = focusable[0];
      const lastElement = focusable[focusable.length - 1];
      const inside = node.contains(document.activeElement);

      if (e.shiftKey && (!inside || document.activeElement === firstElement)) {
        e.preventDefault();
        lastElement.focus();
      } else if (
        !e.shiftKey &&
        (!inside || document.activeElement === lastElement)
      ) {
        e.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Forms inside the card close the popup once they are submitted.
  // React's onSubmit bubbles up from the form, after the form's own handler.
  return createPortal(
    <div
      className="backdropContainer"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialog}
        className="backdropDialog"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onSubmit={onClose}
      >
        {children}
        <button
          type="button"
          className="closeButton"
          aria-label="Close"
          title="Close (Esc)"
          onClick={onClose}
        >
          ×
        </button>
      </div>
    </div>,
    document.body,
  );
}
