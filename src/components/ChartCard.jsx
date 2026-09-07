import Card from "./Card";

export default function ChartCard({
  title,
  subtitle = "",
  icon = null,
  action = null,
  children,
  height = 240,
  className = "",
}) {
  return (
    <Card
      title={title}
      subtitle={subtitle}
      icon={icon}
      action={action}
      padding="medium"
      className={`chart-card ${className}`}
    >
      <div
        className="chart-card-content"
        style={{ minHeight: `${height}px` }}
      >
        {children}
      </div>
    </Card>
  );
}