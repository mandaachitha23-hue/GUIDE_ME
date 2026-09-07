import { Loader2 } from "lucide-react";

export default function Button({
  children,
  variant = "primary",
  size = "medium",
  type = "button",
  onClick,
  disabled = false,
  loading = false,
  icon = null,
  fullWidth = false,
  className = "",
}) {
  const classes = [
    "ui-button",
    `ui-button-${variant}`,
    `ui-button-${size}`,
    fullWidth ? "ui-button-full" : "",
    loading ? "ui-button-loading" : "",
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
    >
      {loading ? (
        <Loader2
          size={16}
          className="ui-button-spinner"
        />
      ) : (
        icon && (
          <span className="ui-button-icon">
            {icon}
          </span>
        )
      )}

      <span>{children}</span>
    </button>
  );
}