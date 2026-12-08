import { useState, useEffect, useRef } from "react";

// One sheet of paper. When what is inside gets taller than the sheet it
// calls onOverflow, so the application can move a section to the next page.
// While something is being dragged (paused) it only watches.
export default function A4Sheet({ children, onOverflow, paused }) {
  const [node, setNode] = useState(null);
  const [overflowing, setOverflowing] = useState(false);

  const latest = useRef({ onOverflow, paused });
  useEffect(() => {
    latest.current = { onOverflow, paused };
  });

  useEffect(() => {
    if (!node) return;
    const content = node.firstElementChild;

    function checkOverflow() {
      const style = getComputedStyle(node);
      const available =
        node.clientHeight -
        parseFloat(style.paddingTop) -
        parseFloat(style.paddingBottom);
      const overflow = content.offsetHeight > available + 1;

      setOverflowing(overflow);
      if (overflow && !latest.current.paused) {
        latest.current.onOverflow();
      }
    }

    // Typing never changes the height, adding or moving things does
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(content);
    observer.observe(node);
    checkOverflow();

    return () => observer.disconnect();
  }, [node, paused]);

  return (
    <div
      ref={setNode} // callback ref
      className="page"
    >
      {children}
      {overflowing && !paused && (
        <div className="printVisibility pageOverflow">
          This section is longer than one page
        </div>
      )}
    </div>
  );
}
