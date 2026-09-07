import { useId } from "react";
import { CalendarDays } from "lucide-react";

export default function DateRangePicker({
  startValue = "",
  endValue = "",
  onStartChange,
  onEndChange,
  startLabel = "From",
  endLabel = "To",
  min,
  max,
  disabled = false,
  size = "medium",
  className = "",
}) {
  const startId = useId();
  const endId = useId();

  const classes = [
    "date-range-picker",
    `date-range-picker-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="date-range-field">
        <label htmlFor={startId}>{startLabel}</label>

        <div className="date-range-input">
          <CalendarDays size={15} />

          <input
            id={startId}
            type="date"
            value={startValue}
            min={min}
            max={endValue || max}
            disabled={disabled}
            onChange={(event) =>
              onStartChange?.(event.target.value)
            }
          />
        </div>
      </div>

      <span className="date-range-separator">to</span>

      <div className="date-range-field">
        <label htmlFor={endId}>{endLabel}</label>

        <div className="date-range-input">
          <CalendarDays size={15} />

          <input
            id={endId}
            type="date"
            value={endValue}
            min={startValue || min}
            max={max}
            disabled={disabled}
            onChange={(event) =>
              onEndChange?.(event.target.value)
            }
          />
        </div>
      </div>
    </div>
  );
}