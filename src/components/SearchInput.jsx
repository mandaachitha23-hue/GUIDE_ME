import { Search, X } from "lucide-react";
import { useId } from "react";

export default function SearchInput({
  value = "",
  onChange,
  placeholder = "Search...",
  label = "",
  disabled = false,
  size = "medium",
  clearable = true,
  onClear = null,
  fullWidth = true,
  className = "",
  name = "",
}) {
  const generatedId = useId();
  const inputId = name || generatedId;

  const classes = [
    "ui-search-input",
    `ui-search-input-${size}`,
    fullWidth ? "ui-search-input-full" : "",
    disabled ? "ui-search-input-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleClear = () => {
    if (onClear) {
      onClear();
      return;
    }

    if (onChange) {
      onChange({
        target: {
          value: "",
        },
      });
    }
  };

  return (
    <div className={classes}>
      {label && (
        <label
          htmlFor={inputId}
          className="ui-search-input-label"
        >
          {label}
        </label>
      )}

      <div className="ui-search-input-wrapper">
        <Search
          size={size === "small" ? 14 : size === "large" ? 18 : 16}
          className="ui-search-input-icon"
          aria-hidden="true"
        />

        <input
          id={inputId}
          name={name}
          type="search"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className="ui-search-input-field"
          autoComplete="off"
        />

        {clearable && value && !disabled && (
          <button
            type="button"
            className="ui-search-input-clear"
            onClick={handleClear}
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
}