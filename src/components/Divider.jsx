export default function Divider({
  orientation = "horizontal",
  label = "",
  spacing = "medium",
  className = "",
}) {
  const classes = [
    "ui-divider",
    `ui-divider-${orientation}`,
    `ui-divider-spacing-${spacing}`,
    label ? "ui-divider-with-label" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (orientation === "vertical") {
    return (
      <div
        className={classes}
        role="separator"
        aria-orientation="vertical"
      />
    );
  }

  return (
    <div
      className={classes}
      role="separator"
      aria-orientation="horizontal"
    >
      {label && (
        <span className="ui-divider-label">
          {label}
        </span>
      )}
    </div>
  );
}