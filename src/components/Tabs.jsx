import { useState } from "react";

export default function Tabs({
  items = [],
  value = null,
  defaultValue = null,
  onChange = null,
  variant = "default",
  size = "medium",
  fullWidth = false,
  className = "",
}) {
  const firstValue = items.length > 0 ? items[0].value : null;

  const [internalValue, setInternalValue] = useState(
    defaultValue ?? firstValue
  );

  const activeValue = value !== null ? value : internalValue;

  const handleChange = (nextValue) => {
    if (value === null) {
      setInternalValue(nextValue);
    }

    if (onChange) {
      onChange(nextValue);
    }
  };

  const classes = [
    "ui-tabs",
    `ui-tabs-${variant}`,
    `ui-tabs-${size}`,
    fullWidth ? "ui-tabs-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} role="tablist">
      {items.map((item) => {
        const isActive = activeValue === item.value;

        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`ui-tab ${isActive ? "active" : ""}`}
            onClick={() => handleChange(item.value)}
            disabled={item.disabled}
          >
            {item.icon && (
              <span className="ui-tab-icon">
                {item.icon}
              </span>
            )}

            <span>{item.label}</span>

            {item.count !== undefined && (
              <span className="ui-tab-count">
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}