import { useId } from "react";

export default function Input({
  label = "",
  value = "",
  onChange,
  type = "text",
  placeholder = "",
  description = "",
  error = "",
  disabled = false,
  required = false,
  readOnly = false,
  size = "medium",
  icon = null,
  suffix = null,
  fullWidth = true,
  className = "",
  name = "",
  autoComplete = "",
  min = undefined,
  max = undefined,
  step = undefined,
}) {
  const generatedId = useId();
  const inputId = name || generatedId;

  const classes = [
    "ui-input",
    `ui-input-${size}`,
    fullWidth ? "ui-input-full" : "",
    error ? "ui-input-error" : "",
    disabled ? "ui-input-disabled" : "",
    icon ? "ui-input-with-icon" : "",
    suffix ? "ui-input-with-suffix" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {label && (
        <label
          htmlFor={inputId}
          className="ui-input-label"
        >
          {label}

          {required && (
            <span className="ui-input-required">*</span>
          )}
        </label>
      )}

      {description && !error && (
        <p className="ui-input-description">
          {description}
        </p>
      )}

      <div className="ui-input-wrapper">
        {icon && (
          <span className="ui-input-icon">
            {icon}
          </span>
        )}

        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          readOnly={readOnly}
          autoComplete={autoComplete}
          min={min}
          max={max}
          step={step}
          className="ui-input-field"
        />

        {suffix && (
          <span className="ui-input-suffix">
            {suffix}
          </span>
        )}
      </div>

      {error && (
        <p className="ui-input-error-text">
          {error}
        </p>
      )}
    </div>
  );
}