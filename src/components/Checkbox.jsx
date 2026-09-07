import { Check } from "lucide-react";
import { useId } from "react";

export default function Checkbox({
  checked = false,
  onChange,
  label = "",
  description = "",
  disabled = false,
  required = false,
  error = "",
  size = "medium",
  name = "",
  className = "",
}) {
  const generatedId = useId();
  const checkboxId = name || generatedId;

  const classes = [
    "ui-checkbox",
    `ui-checkbox-${size}`,
    checked ? "ui-checkbox-checked" : "",
    disabled ? "ui-checkbox-disabled" : "",
    error ? "ui-checkbox-error" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <label htmlFor={checkboxId} className="ui-checkbox-label">
        <input
          id={checkboxId}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={(event) => {
            if (onChange) {
              onChange(event.target.checked);
            }
          }}
          disabled={disabled}
          required={required}
          className="ui-checkbox-input"
        />

        <span className="ui-checkbox-box">
          {checked && (
            <Check
              size={size === "small" ? 11 : size === "large" ? 15 : 13}
              strokeWidth={3}
            />
          )}
        </span>

        {(label || description) && (
          <span className="ui-checkbox-content">
            {label && (
              <span className="ui-checkbox-title">
                {label}

                {required && (
                  <span className="ui-checkbox-required">
                    *
                  </span>
                )}
              </span>
            )}

            {description && (
              <span className="ui-checkbox-description">
                {description}
              </span>
            )}
          </span>
        )}
      </label>

      {error && (
        <p className="ui-checkbox-error-text">
          {error}
        </p>
      )}
    </div>
  );
}