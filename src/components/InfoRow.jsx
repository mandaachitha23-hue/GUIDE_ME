export default function InfoRow({
  label,
  value,
  icon: Icon,
  description,
  action,
  divider = true,
  className = "",
}) {
  const classes = [
    "ui-info-row",
    divider ? "ui-info-row-divider" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {Icon && (
        <div className="ui-info-row-icon">
          <Icon size={16} strokeWidth={2} />
        </div>
      )}

      <div className="ui-info-row-content">
        <span className="ui-info-row-label">
          {label}
        </span>

        {description && (
          <span className="ui-info-row-description">
            {description}
          </span>
        )}
      </div>

      <div className="ui-info-row-right">
        {value !== undefined && (
          <span className="ui-info-row-value">
            {value}
          </span>
        )}

        {action && (
          <div className="ui-info-row-action">
            {action}
          </div>
        )}
      </div>
    </div>
  );
}