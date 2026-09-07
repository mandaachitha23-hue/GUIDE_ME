export default function IconButton({
  icon,
  label = "",
  onClick,
  variant = "default",
  size = "medium",
  disabled = false,
  loading = false,
  type = "button",
  className = "",
}) {
  const classes = [
    "ui-icon-button",
    `ui-icon-button-${variant}`,
    `ui-icon-button-${size}`,
    loading ? "ui-icon-button-loading" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={label || undefined}
      title={label || undefined}
    >
      {loading ? (
        <span className="ui-icon-button-spinner" />
      ) : (
        icon
      )}
    </button>
  );
}