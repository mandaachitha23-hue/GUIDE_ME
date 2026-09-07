import { useState } from "react";

export default function Tooltip({
  children,
  content,
  position = "top",
  delay = 200,
  disabled = false,
  className = "",
}) {
  const [visible, setVisible] = useState(false);

  let timer;

  const showTooltip = () => {
    if (disabled || !content) return;

    timer = setTimeout(() => {
      setVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    clearTimeout(timer);
    setVisible(false);
  };

  const classes = [
    "ui-tooltip-wrapper",
    `ui-tooltip-${position}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={classes}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      {children}

      {visible && (
        <span
          className="ui-tooltip-content"
          role="tooltip"
        >
          {content}
        </span>
      )}
    </span>
  );
}