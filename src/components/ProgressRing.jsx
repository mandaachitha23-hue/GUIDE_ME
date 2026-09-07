export default function ProgressRing({
  value = 0,
  max = 100,
  size = "medium",
  strokeWidth = 8,
  variant = "default",
  label = "",
  showValue = true,
  unit = "",
  children = null,
  className = "",
}) {
  const safeMax = max > 0 ? max : 100;
  const percentage = Math.min(
    100,
    Math.max(0, (value / safeMax) * 100)
  );

  const sizes = {
    small: 72,
    medium: 110,
    large: 150,
    xl: 190,
  };

  const ringSize = sizes[size] || sizes.medium;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (percentage / 100) * circumference;

  const classes = [
    "ui-progress-ring",
    `ui-progress-ring-${size}`,
    `ui-progress-ring-${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      style={{
        width: ringSize,
        height: ringSize,
      }}
    >
      <svg
        width={ringSize}
        height={ringSize}
        viewBox={`0 0 ${ringSize} ${ringSize}`}
        className="ui-progress-ring-svg"
        aria-label={
          label
            ? `${label}: ${value}${unit}`
            : `Progress: ${value}${unit}`
        }
        role="img"
      >
        <circle
          className="ui-progress-ring-track"
          cx={ringSize / 2}
          cy={ringSize / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
        />

        <circle
          className="ui-progress-ring-fill"
          cx={ringSize / 2}
          cy={ringSize / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>

      <div className="ui-progress-ring-content">
        {children || (
          <>
            {showValue && (
              <span className="ui-progress-ring-value">
                {Math.round(value)}
                {unit}
              </span>
            )}

            {label && (
              <span className="ui-progress-ring-label">
                {label}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}