export default function List({
  items = [],
  renderItem,
  emptyState = null,
  divided = true,
  hoverable = false,
  className = "",
}) {
  const classes = [
    "ui-list",
    divided ? "ui-list-divided" : "",
    hoverable ? "ui-list-hoverable" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (items.length === 0) {
    return (
      <div className={classes}>
        {emptyState || (
          <div className="ui-list-empty">
            Nothing to show yet.
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={classes}>
      {items.map((item, index) => (
        <div
          className="ui-list-item"
          key={item.id ?? index}
        >
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
}