import { ArrowRight } from "lucide-react";
import "./PageHeader.css";

export default function PageHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  onAction,
  icon: Icon = ArrowRight,
  align = "between",
  className = "",
}) {
  const classes = [
    "page-header",
    `page-header-${align}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="page-header-content">
        {eyebrow && (
          <span className="page-header-eyebrow">
            {eyebrow}
          </span>
        )}

        <h1 className="page-header-title">
          {title}
        </h1>

        {description && (
          <p className="page-header-description">
            {description}
          </p>
        )}
      </div>

      {actionLabel && (
        <button
          type="button"
          className="page-header-action"
          onClick={onAction}
        >
          <span>{actionLabel}</span>
          <Icon size={15} />
        </button>
      )}
    </div>
  );
}