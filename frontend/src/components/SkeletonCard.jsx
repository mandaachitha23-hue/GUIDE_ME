export default function SkeletonCard({
  lines = 3,
  showIcon = false,
  showTitle = true,
  className = "",
}) {
  const classes = [
    "ui-skeleton-card",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="ui-skeleton-card-header">
        {showTitle && (
          <div className="ui-skeleton ui-skeleton-title" />
        )}

        {showIcon && (
          <div className="ui-skeleton ui-skeleton-icon" />
        )}
      </div>

      <div className="ui-skeleton-card-body">
        {Array.from({ length: lines }).map(
          (_, index) => (
            <div
              key={index}
              className={`ui-skeleton ui-skeleton-line ${
                index === lines - 1
                  ? "short"
                  : ""
              }`}
            />
          )
        )}
      </div>
    </div>
  );
}