import { useId } from "react";

export default function Textarea({
  label = "",
  value = "",
  onChange,
  placeholder = "",
  description = "",
  error = "",
  disabled = false,
  required = false,
  readOnly = false,
  rows = 4,
  maxLength = undefined,
  showCount = false,
  resize = "vertical",
  fullWidth = true,
  className = "",
  name = "",
}) {
  const generatedId = useId();
  const textareaId = name || generatedId;

  const classes = [
    "ui-textarea",
    `ui-textarea-resize-${resize}`,
    fullWidth ? "ui-textarea-full" : "",
    error ? "ui-textarea-error" : "",
    disabled ? "ui-textarea-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {label && (
        <label
          htmlFor={textareaId}
          className="ui-textarea-label"
        >
          {label}

          {required && (
            <span className="ui-textarea-required">
              *
            </span>
          )}
        </label>
      )}

      {(description || (showCount && maxLength)) && (
        <div className="ui-textarea-meta">
          {description && (
            <p className="ui-textarea-description">
              {description}
            </p>
          )}

          {showCount && maxLength && (
            <span className="ui-textarea-count">
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}

      <textarea
        id={textareaId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        readOnly={readOnly}
        rows={rows}
        maxLength={maxLength}
        className="ui-textarea-field"
      />

      {error && (
        <p className="ui-textarea-error-text">
          {error}
        </p>
      )}
    </div>
  );
}