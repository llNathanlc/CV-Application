import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import "./backdrop.css";

export default function Backdrop({ onClose, children }) {
  const [elem] = useState(() => {
    const div = document.createElement("div");
    div.classList.add("backdropContainer");
    return div;
  });

  useEffect(() => {
    document.body.appendChild(elem);

    // Close when clicking the grey area around the card
    const handleClick = (e) => {
      if (e.target === e.currentTarget) onClose();
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    elem.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      elem.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.removeChild(elem);
    };
  }, [elem, onClose]);

  // Forms inside the card close the popup once they are submitted.
  // React's onSubmit bubbles up from the form, after the form's own handler.
  return createPortal(
    <div style={{ display: "contents" }} onSubmit={onClose}>
      {children}
    </div>,
    elem,
  );
}
