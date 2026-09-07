export default function Badge({
  children,
  variant = "default",
  size = "medium",
  icon = null,
  className = "",
}) {
  const classes = [
    "ui-badge",
    `ui-badge-${variant}`,
    `ui-badge-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      {icon && (
        <span className="ui-badge-icon">
          {icon}
        </span>
      )}

      <span>{children}</span>
    </span>
  );
}