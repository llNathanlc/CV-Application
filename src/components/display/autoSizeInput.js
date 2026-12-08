import "./autoSizeInput.css";

// A text field on the sheet that is always exactly as big as its text.
//
// The wrapper is a one-cell grid. An invisible copy of the text (the ::after
// of the wrapper, see the css) sits in the same cell as the field, so the
// browser measures the text with the real font and the field just fills the
// cell. It works the same on screen, in the PDF and on paper, with any font.
//
// An empty field shows the placeholder (its label, unless another is given)
// in grey. It is that same invisible copy made visible, so the field keeps
// a size to click on, and it is never printed.
//
// The classes go on the wrapper and the field inherits font, colour and
// alignment from it. With "multiline" the text wraps onto as many lines as
// it needs (bullet points, lists of skills) instead of running off the sheet.
export default function AutoSizeInput({
  value = "",
  onChange,
  className = "",
  multiline = false,
  label,
  placeholder = label,
  ...rest
}) {
  const classes = [
    "autoSize",
    multiline && "autoSize-multiline",
    value === "" && "isEmpty",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const fieldProps = { value, "aria-label": label, ...rest };

  return (
    <span className={classes} data-value={value || placeholder || ""}>
      {multiline ? (
        <textarea
          rows={1}
          // one paragraph: a pasted line break becomes a space
          onChange={(e) => onChange(e.target.value.replace(/\s*\n\s*/g, " "))}
          {...fieldProps}
        />
      ) : (
        <input
          type="text"
          size={1}
          onChange={(e) => onChange(e.target.value)}
          {...fieldProps}
        />
      )}
    </span>
  );
}
