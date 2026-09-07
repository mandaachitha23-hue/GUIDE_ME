import { Inbox } from "lucide-react";

export default function EmptyState({
  icon = null,
  title = "Nothing here yet",
  description = "There is no information to display right now.",
  action = null,
  size = "medium",
  className = "",
}) {
  const displayIcon = icon || <Inbox size={22} />;

  const classes = [
    "ui-empty-state",
    `ui-empty-state-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="ui-empty-icon">
        {displayIcon}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      {action && (
        <div className="ui-empty-action">
          {action}
        </div>
      )}
    </div>
  );
}