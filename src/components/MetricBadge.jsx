import {
  ArrowDown,
  ArrowUp,
  Minus,
} from "lucide-react";

export default function MetricBadge({
  value,
  label,
  type = "neutral",
  icon = true,
  size = "medium",
  className = "",
}) {
  const TrendIcon =
    type === "positive"
      ? ArrowUp
      : type === "negative"
        ? ArrowDown
        : Minus;

  const classes = [
    "ui-metric-badge",
    `ui-metric-badge-${type}`,
    `ui-metric-badge-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      {icon && (
        <TrendIcon
          className="ui-metric-badge-icon"
          strokeWidth={2.5}
        />
      )}

      <span className="ui-metric-badge-value">
        {value}
      </span>

      {label && (
        <span className="ui-metric-badge-label">
          {label}
        </span>
      )}
    </span>
  );
}