import { useId } from "react";

export default function Toggle({
  checked = false,
  onChange,
  label = "",
  description = "",
  disabled = false,
  size = "medium",
  className = "",
}) {
  const id = useId();

  const classes = [
    "ui-toggle",
    `ui-toggle-${size}`,
    checked ? "ui-toggle-checked" : "",
    disabled ? "ui-toggle-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleChange = (event) => {
    if (onChange) {
      onChange(event.target.checked);
    }
  };

  return (
    <label
      htmlFor={id}
      className={classes}
    >
      <input
        id={id}
        type="checkbox"
        className="ui-toggle-input"
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
      />

      <span className="ui-toggle-track">
        <span className="ui-toggle-thumb" />
      </span>

      {(label || description) && (
        <span className="ui-toggle-content">
          {label && (
            <span className="ui-toggle-label">
              {label}
            </span>
          )}

          {description && (
            <span className="ui-toggle-description">
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}