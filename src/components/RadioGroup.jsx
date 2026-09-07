import { useId } from "react";

export default function RadioGroup({
  label = "",
  value = "",
  onChange,
  options = [],
  description = "",
  error = "",
  disabled = false,
  required = false,
  direction = "vertical",
  size = "medium",
  className = "",
  name = "",
}) {
  const generatedName = useId();
  const groupName = name || generatedName;

  const classes = [
    "ui-radio-group",
    `ui-radio-group-${direction}`,
    `ui-radio-group-${size}`,
    error ? "ui-radio-group-error" : "",
    disabled ? "ui-radio-group-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <fieldset className={classes} disabled={disabled}>
      {label && (
        <legend className="ui-radio-group-label">
          {label}

          {required && (
            <span className="ui-radio-group-required">
              *
            </span>
          )}
        </legend>
      )}

      {description && (
        <p className="ui-radio-group-description">
          {description}
        </p>
      )}

      <div className="ui-radio-options">
        {options.map((option) => {
          const optionValue =
            typeof option === "object"
              ? option.value
              : option;

          const optionLabel =
            typeof option === "object"
              ? option.label
              : option;

          const optionDescription =
            typeof option === "object"
              ? option.description
              : "";

          const optionDisabled =
            typeof option === "object"
              ? option.disabled
              : false;

          const optionId = `${groupName}-${String(
            optionValue
          ).replace(/\s+/g, "-")}`;

          const isSelected = value === optionValue;

          return (
            <label
              key={optionValue}
              htmlFor={optionId}
              className={`ui-radio-option ${
                isSelected ? "selected" : ""
              } ${optionDisabled ? "disabled" : ""}`}
            >
              <input
                id={optionId}
                type="radio"
                name={groupName}
                value={optionValue}
                checked={isSelected}
                onChange={(event) => {
                  if (onChange) {
                    onChange(event.target.value);
                  }
                }}
                disabled={optionDisabled}
                className="ui-radio-input"
              />

              <span className="ui-radio-circle">
                <span className="ui-radio-dot" />
              </span>

              <span className="ui-radio-content">
                <span className="ui-radio-option-label">
                  {optionLabel}
                </span>

                {optionDescription && (
                  <span className="ui-radio-option-description">
                    {optionDescription}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>

      {error && (
        <p className="ui-radio-group-error-text">
          {error}
        </p>
      )}
    </fieldset>
  );
}