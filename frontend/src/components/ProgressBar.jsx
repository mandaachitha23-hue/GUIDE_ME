export default function ProgressBar({
  value = 0,
  max = 100,
  variant = "default",
  size = "medium",
  showValue = false,
  label = "",
  animated = true,
  className = "",
}) {
  const safeMax = max > 0 ? max : 100;

  const percentage = Math.min(
    100,
    Math.max(0, (value / safeMax) * 100)
  );

  const classes = [
    "ui-progress",
    `ui-progress-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {(label || showValue) && (
        <div className="ui-progress-header">
          {label && (
            <span className="ui-progress-label">
              {label}
            </span>
          )}

          {showValue && (
            <span className="ui-progress-value">
              {Math.round(value)}
              {max === 100 ? "%" : ` / ${max}`}
            </span>
          )}
        </div>
      )}

      <div
        className="ui-progress-track"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin="0"
        aria-valuemax={max}
        aria-label={label || "Progress"}
      >
        <div
          className={`ui-progress-fill ui-progress-${variant} ${
            animated ? "ui-progress-animated" : ""
          }`}
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}