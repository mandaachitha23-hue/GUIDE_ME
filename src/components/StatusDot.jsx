export default function StatusDot({
  status = "default",
  label,
  pulse = false,
  size = "medium",
  className = "",
}) {
  const classes = [
    "ui-status",
    `ui-status-${status}`,
    `ui-status-${size}`,
    pulse ? "ui-status-pulse" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      <span className="ui-status-dot" />

      {label && (
        <span className="ui-status-label">
          {label}
        </span>
      )}
    </span>
  );
}