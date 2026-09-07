import { ChevronRight } from "lucide-react";

export default function SectionHeader({
  title,
  subtitle = "",
  eyebrow = "",
  action = null,
  actionLabel = "",
  onAction = null,
  icon = null,
  className = "",
}) {
  const classes = [
    "section-header",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="section-header-left">
        {icon && (
          <div className="section-header-icon">
            {icon}
          </div>
        )}

        <div className="section-header-text">
          {eyebrow && (
            <span className="section-header-eyebrow">
              {eyebrow}
            </span>
          )}

          <h3>{title}</h3>

          {subtitle && (
            <p>{subtitle}</p>
          )}
        </div>
      </div>

      {action && (
        <div className="section-header-action">
          {action}
        </div>
      )}

      {!action && actionLabel && onAction && (
        <button
          type="button"
          className="section-header-link"
          onClick={onAction}
        >
          <span>{actionLabel}</span>
          <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}