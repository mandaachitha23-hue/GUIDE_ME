import {
  AlertCircle,
  CheckCircle2,
  Info,
  Lightbulb,
  X,
} from "lucide-react";

const defaultIcons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertCircle,
  danger: AlertCircle,
  insight: Lightbulb,
};

export default function Alert({
  title = "",
  children,
  message = "",
  variant = "info",
  icon = null,
  dismissible = false,
  onDismiss = null,
  size = "medium",
  className = "",
}) {
  const Icon = defaultIcons[variant] || Info;

  const classes = [
    "ui-alert",
    `ui-alert-${variant}`,
    `ui-alert-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      role={variant === "danger" || variant === "warning" ? "alert" : "status"}
    >
      <div className="ui-alert-icon">
        {icon || <Icon size={17} />}
      </div>

      <div className="ui-alert-content">
        {title && (
          <strong className="ui-alert-title">
            {title}
          </strong>
        )}

        {message && (
          <p className="ui-alert-message">
            {message}
          </p>
        )}

        {children && (
          <div className="ui-alert-body">
            {children}
          </div>
        )}
      </div>

      {dismissible && onDismiss && (
        <button
          type="button"
          className="ui-alert-close"
          onClick={onDismiss}
          aria-label="Dismiss alert"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}