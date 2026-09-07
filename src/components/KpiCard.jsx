import { ArrowDown, ArrowUp, Minus } from "lucide-react";

export default function KpiCard({
  label,
  value,
  unit,
  icon: Icon,
  trend,
  trendLabel,
  trendType = "neutral",
  description,
  footer,
  className = "",
}) {
  const trendIcon =
    trendType === "positive"
      ? ArrowUp
      : trendType === "negative"
        ? ArrowDown
        : Minus;

  const TrendIcon = trendIcon;

  const classes = [
    "ui-kpi-card",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="ui-kpi-top">
        <div className="ui-kpi-label">
          {label}
        </div>

        {Icon && (
          <div className="ui-kpi-icon">
            <Icon size={17} strokeWidth={2} />
          </div>
        )}
      </div>

      <div className="ui-kpi-value-row">
        <div className="ui-kpi-value">
          {value}
          {unit && (
            <span className="ui-kpi-unit">
              {unit}
            </span>
          )}
        </div>

        {trend !== undefined && trend !== null && (
          <div
            className={`ui-kpi-trend ui-kpi-trend-${trendType}`}
          >
            <TrendIcon size={12} strokeWidth={2.5} />
            <span>{trend}</span>
          </div>
        )}
      </div>

      {trendLabel && (
        <div className="ui-kpi-trend-label">
          {trendLabel}
        </div>
      )}

      {description && (
        <p className="ui-kpi-description">
          {description}
        </p>
      )}

      {footer && (
        <div className="ui-kpi-footer">
          {footer}
        </div>
      )}
    </div>
  );
}