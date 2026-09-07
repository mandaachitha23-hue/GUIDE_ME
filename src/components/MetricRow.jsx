export default function MetricRow({
  label,
  value,
  unit = "",
  icon = null,
  progress = null,
  status = "",
  statusVariant = "default",
  description = "",
  onClick = null,
  className = "",
}) {
  const classes = [
    "metric-row",
    onClick ? "metric-row-clickable" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const statusClasses = [
    "metric-row-status",
    `metric-row-status-${statusVariant}`,
  ].join(" ");

  return (
    <div
      className={classes}
      onClick={onClick || undefined}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (event) => {
              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                onClick(event);
              }
            }
          : undefined
      }
    >
      <div className="metric-row-main">
        {icon && (
          <div className="metric-row-icon">
            {icon}
          </div>
        )}

        <div className="metric-row-info">
          <div className="metric-row-title">
            <span>{label}</span>

            {status && (
              <span className={statusClasses}>
                {status}
              </span>
            )}
          </div>

          {description && (
            <p>{description}</p>
          )}
        </div>
      </div>

      <div className="metric-row-value">
        <strong>{value}</strong>

        {unit && (
          <span>{unit}</span>
        )}
      </div>

      {progress !== null && (
        <div className="metric-row-progress">
          <div className="metric-row-progress-track">
            <div
              className="metric-row-progress-fill"
              style={{
                width: `${Math.min(
                  100,
                  Math.max(0, progress)
                )}%`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}