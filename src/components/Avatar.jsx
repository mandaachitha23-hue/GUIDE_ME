export default function Avatar({
  src = "",
  alt = "",
  name = "",
  initials = "",
  size = "medium",
  status = "",
  className = "",
}) {
  const getInitials = () => {
    if (initials) return initials.slice(0, 2).toUpperCase();

    if (!name) return "U";

    const parts = name.trim().split(/\s+/);

    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }

    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  const classes = [
    "ui-avatar",
    `ui-avatar-${size}`,
    status ? "ui-avatar-has-status" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {src ? (
        <img
          src={src}
          alt={alt || name || "Profile"}
          className="ui-avatar-image"
        />
      ) : (
        <span className="ui-avatar-initials">
          {getInitials()}
        </span>
      )}

      {status && (
        <span
          className={`ui-avatar-status ui-avatar-status-${status}`}
          aria-label={status}
        />
      )}
    </div>
  );
}