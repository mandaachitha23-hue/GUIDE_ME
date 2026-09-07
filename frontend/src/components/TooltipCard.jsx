import { Info, X } from "lucide-react";

export default function TooltipCard({
  title,
  children,
  icon: Icon = Info,
  position = "top",
  open = false,
  onClose,
  className = "",
}) {
  const classes = [
    "ui-tooltip-card",
    `ui-tooltip-card-${position}`,
    open ? "ui-tooltip-card-open" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="ui-tooltip-card-arrow" />

      <div className="ui-tooltip-card-header">
        <div className="ui-tooltip-card-icon">
          <Icon size={15} />
        </div>

        {title && (
          <strong className="ui-tooltip-card-title">
            {title}
          </strong>
        )}

        {onClose && (
          <button
            type="button"
            className="ui-tooltip-card-close"
            onClick={onClose}
            aria-label="Close information"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="ui-tooltip-card-content">
        {children}
      </div>
    </div>
  );
}