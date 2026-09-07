import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function DatePicker({
  value = "",
  onChange,
  label = "",
  min = "",
  max = "",
  disabled = false,
  size = "medium",
  showNavigation = false,
  className = "",
}) {
  const [currentDate, setCurrentDate] = useState(
    value || new Date().toISOString().split("T")[0]
  );

  const classes = [
    "ui-date-picker",
    `ui-date-picker-${size}`,
    showNavigation ? "ui-date-picker-with-navigation" : "",
    disabled ? "ui-date-picker-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleChange = (event) => {
    const nextValue = event.target.value;

    setCurrentDate(nextValue);

    if (onChange) {
      onChange(nextValue);
    }
  };

  const moveDate = (days) => {
    const baseDate = new Date(`${currentDate}T00:00:00`);

    if (Number.isNaN(baseDate.getTime())) return;

    baseDate.setDate(baseDate.getDate() + days);

    const nextValue = baseDate
      .toISOString()
      .split("T")[0];

    if (min && nextValue < min) return;
    if (max && nextValue > max) return;

    setCurrentDate(nextValue);

    if (onChange) {
      onChange(nextValue);
    }
  };

  return (
    <div className={classes}>
      {label && (
        <label className="ui-date-picker-label">
          {label}
        </label>
      )}

      <div className="ui-date-picker-row">
        {showNavigation && (
          <button
            type="button"
            className="ui-date-picker-nav"
            onClick={() => moveDate(-1)}
            disabled={disabled}
            aria-label="Previous day"
          >
            <ChevronLeft size={16} />
          </button>
        )}

        <div className="ui-date-picker-field-wrapper">
          <CalendarDays
            size={size === "small" ? 14 : size === "large" ? 18 : 16}
            className="ui-date-picker-icon"
            aria-hidden="true"
          />

          <input
            type="date"
            value={currentDate}
            onChange={handleChange}
            min={min}
            max={max}
            disabled={disabled}
            className="ui-date-picker-field"
          />
        </div>

        {showNavigation && (
          <button
            type="button"
            className="ui-date-picker-nav"
            onClick={() => moveDate(1)}
            disabled={disabled}
            aria-label="Next day"
          >
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}