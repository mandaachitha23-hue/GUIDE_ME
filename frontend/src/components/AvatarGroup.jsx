import Avatar from "./Avatar";

export default function AvatarGroup({
  items = [],
  max = 4,
  size = "medium",
  showCount = true,
  spacing = "tight",
  className = "",
}) {
  const visibleItems = items.slice(0, max);
  const remainingCount = Math.max(
    0,
    items.length - max
  );

  const classes = [
    "ui-avatar-group",
    `ui-avatar-group-${spacing}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {visibleItems.map((item, index) => (
        <div
          className="ui-avatar-group-item"
          key={item.id || item.name || index}
          style={{ zIndex: visibleItems.length - index }}
        >
          <Avatar
            src={item.src}
            alt={item.alt}
            name={item.name}
            initials={item.initials}
            size={size}
            status={item.status}
          />
        </div>
      ))}

      {showCount && remainingCount > 0 && (
        <div
          className={`ui-avatar-group-more ui-avatar-${size}`}
          title={`${remainingCount} more`}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
}