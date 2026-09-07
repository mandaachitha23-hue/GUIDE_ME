import { ArrowDown, ArrowUp, Minus } from "lucide-react";

export default function StatCard({
  label,
  value,
  unit = "",
  icon = null,
  trend = null,
  trendLabel = "",
  trendDirection = "neutral",
  variant = "default",
  footer = null,
  className = "",
}) {
  const classes = [
    "stat-card",
    `stat-card-${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const TrendIcon =
    trendDirection === "up"
      ? ArrowUp
      : trendDirection === "down"
        ? ArrowDown
        : Minus;

  return (
    <div className={classes}>
      <div className="stat-card-top">
        <div className="stat-card-label">
          {label}
        </div>

        {icon && (
          <div className="stat-card-icon">
            {icon}
          </div>
        )}
      </div>

      <div className="stat-card-value-row">
        <span className="stat-card-value">
          {value}
        </span>

        {unit && (
          <span className="stat-card-unit">
            {unit}
          </span>
        )}
      </div>

      {(trend !== null || trendLabel) && (
        <div className="stat-card-trend-row">
          {trend !== null && (
            <span
              className={`stat-card-trend stat-card-trend-${trendDirection}`}
            >
              <TrendIcon size={12} strokeWidth={2.5} />
              {trend}
            </span>
          )}

          {trendLabel && (
            <span className="stat-card-trend-label">
              {trendLabel}
            </span>
          )}
        </div>
      )}

      {footer && (
        <div className="stat-card-footer">
          {footer}
        </div>
      )}
    </div>
  );
}