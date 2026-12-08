import { useCallback, useRef, useState } from "react";
import Backdrop from "../display/backdrop";

// A button and the popup it opens. The type says which button it is:
// "edit" (Edit), "add" (+) or "text" (whatever is in label). The title is
// what the button does: it names the popup and, for the + button that has
// no words of its own, the button too.
export default function BackdropLayout({
  children,
  type,
  label,
  title,
  buttonClassName = "",
}) {
  const [showBackdrop, setShowBackdrop] = useState(false);
  const button = useRef(null);

  const openBackdrop = () => setShowBackdrop(true);
  const closeBackdrop = useCallback(() => {
    setShowBackdrop(false);
    // back to where the user was before the popup
    if (button.current) button.current.focus();
  }, []);

  const typeClassName =
    type === "edit" ? "editButton" : type === "text" ? "" : "addButton";
  const className = [typeClassName, buttonClassName, "printVisibility"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {showBackdrop && (
        <Backdrop onClose={closeBackdrop} label={title}>
          {children}
        </Backdrop>
      )}
      <button
        ref={button}
        type="button"
        onClick={openBackdrop}
        className={className}
        title={title}
        aria-label={type === "add" ? title : undefined}
        aria-haspopup="dialog"
      >
        {type === "edit" ? "Edit" : type === "text" ? label : "+"}
      </button>
    </>
  );
}
