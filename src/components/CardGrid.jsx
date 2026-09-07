export default function CardGrid({
  children,
  columns = 3,
  gap = "medium",
  minWidth = 240,
  className = "",
}) {
  const classes = [
    "ui-card-grid",
    `ui-card-grid-gap-${gap}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const gridStyle = {
    gridTemplateColumns: `repeat(${columns}, minmax(${minWidth}px, 1fr))`,
  };

  return (
    <div
      className={classes}
      style={gridStyle}
    >
      {children}
    </div>
  );
}