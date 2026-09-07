import { ChevronDown } from "lucide-react";
import { useId } from "react";

export default function Select({
  label = "",
  value = "",
  onChange,
  options = [],
  placeholder = "Select an option",
  description = "",
  error = "",
  disabled = false,
  required = false,
  size = "medium",
  fullWidth = true,
  className = "",
  name = "",
}) {
  const generatedId = useId();
  const selectId = name || generatedId;

  const classes = [
    "ui-select",
    `ui-select-${size}`,
    fullWidth ? "ui-select-full" : "",
    error ? "ui-select-error" : "",
    disabled ? "ui-select-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {label && (
        <label
          htmlFor={selectId}
          className="ui-select-label"
        >
          {label}

          {required && (
            <span className="ui-select-required">*</span>
          )}
        </label>
      )}

      {description && !error && (
        <p className="ui-select-description">
          {description}
        </p>
      )}

      <div className="ui-select-wrapper">
        <select
          id={selectId}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className="ui-select-field"
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => {
            const optionValue =
              typeof option === "object"
                ? option.value
                : option;

            const optionLabel =
              typeof option === "object"
                ? option.label
                : option;

            return (
              <option
                key={optionValue}
                value={optionValue}
                disabled={
                  typeof option === "object"
                    ? option.disabled
                    : false
                }
              >
                {optionLabel}
              </option>
            );
          })}
        </select>

        <ChevronDown
          size={16}
          className="ui-select-arrow"
          aria-hidden="true"
        />
      </div>

      {error && (
        <p className="ui-select-error-text">
          {error}
        </p>
      )}
    </div>
  );
}