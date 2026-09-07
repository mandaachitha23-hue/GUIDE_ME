export default function Card({
  children,
  title,
  subtitle,
  icon = null,
  action = null,
  variant = "default",
  padding = "medium",
  className = "",
  onClick,
}) {
  const classes = [
    "ui-card",
    `ui-card-${variant}`,
    `ui-card-padding-${padding}`,
    onClick ? "ui-card-clickable" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={classes}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (event) => {
              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                onClick(event);
              }
            }
          : undefined
      }
    >
      {(title || subtitle || icon || action) && (
        <div className="ui-card-header">
          <div className="ui-card-heading">
            {icon && (
              <div className="ui-card-icon">
                {icon}
              </div>
            )}

            <div>
              {title && (
                <h3>{title}</h3>
              )}

              {subtitle && (
                <p>{subtitle}</p>
              )}
            </div>
          </div>

          {action && (
            <div className="ui-card-action">
              {action}
            </div>
          )}
        </div>
      )}

      <div className="ui-card-content">
        {children}
      </div>
    </section>
  );
}