import { useCallback, useState } from "react";
import Backdrop from "../display/backdrop";

export default function BackdropLayout({
  children,
  type,
  buttonVisibility,
  addButtonClassName = "",
  label,
}) {
  const [showBackdrop, setShowBackdrop] = useState(false);

  const openBackdrop = () => setShowBackdrop(true);
  const closeBackdrop = useCallback(() => setShowBackdrop(false), []);

  return (
    <>
      {showBackdrop && <Backdrop onClose={closeBackdrop}>{children}</Backdrop>}
      {type === "edit" ? (
        <button
          type="button"
          onClick={openBackdrop}
          style={{ visibility: buttonVisibility }}
          className="editButton printVisibility"
        >
          Edit
        </button>
      ) : type === "text" ? (
        <button
          type="button"
          onClick={openBackdrop}
          style={{ visibility: buttonVisibility }}
          className={`${addButtonClassName} printVisibility`.trim()}
        >
          {label}
        </button>
      ) : (
        <button
          type="button"
          onClick={openBackdrop}
          style={{ visibility: buttonVisibility }}
          className={`${addButtonClassName} addButton printVisibility`.trim()}
        >
          +
        </button>
      )}
    </>
  );
}
