export default function Section({
  children,
  title = "",
  subtitle = "",
  eyebrow = "",
  action = null,
  spacing = "medium",
  variant = "default",
  className = "",
}) {
  const classes = [
    "ui-section",
    `ui-section-spacing-${spacing}`,
    `ui-section-${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      {(eyebrow || title || subtitle || action) && (
        <div className="ui-section-header">
          <div className="ui-section-heading">
            {eyebrow && (
              <span className="ui-section-eyebrow">
                {eyebrow}
              </span>
            )}

            {title && (
              <h2 className="ui-section-title">
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="ui-section-subtitle">
                {subtitle}
              </p>
            )}
          </div>

          {action && (
            <div className="ui-section-action">
              {action}
            </div>
          )}
        </div>
      )}

      <div className="ui-section-content">
        {children}
      </div>
    </section>
  );
}