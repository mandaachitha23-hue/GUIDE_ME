import { X } from "lucide-react";

export default function Chip({
  label,
  icon: Icon,
  variant = "default",
  size = "medium",
  removable = false,
  onRemove,
  selected = false,
  disabled = false,
  className = "",
}) {
  const classes = [
    "ui-chip",
    `ui-chip-${variant}`,
    `ui-chip-${size}`,
    selected ? "ui-chip-selected" : "",
    disabled ? "ui-chip-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      {Icon && (
        <Icon
          className="ui-chip-icon"
          size={size === "small" ? 12 : 14}
        />
      )}

      <span className="ui-chip-label">
        {label}
      </span>

      {removable && (
        <button
          type="button"
          className="ui-chip-remove"
          onClick={onRemove}
          disabled={disabled}
          aria-label={`Remove ${label}`}
        >
          <X size={12} />
        </button>
      )}
    </span>
  );
}