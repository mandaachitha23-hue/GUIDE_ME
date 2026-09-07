import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export default function DropdownMenu({
  label = "",
  items = [],
  value = null,
  onChange = null,
  placeholder = "Select",
  disabled = false,
  align = "left",
  size = "medium",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  const selectedItem = items.find(
    (item) =>
      (typeof item === "object"
        ? item.value
        : item) === value
  );

  const selectedLabel = selectedItem
    ? typeof selectedItem === "object"
      ? selectedItem.label
      : selectedItem
    : placeholder;

  const classes = [
    "ui-dropdown",
    `ui-dropdown-${size}`,
    `ui-dropdown-align-${align}`,
    open ? "ui-dropdown-open" : "",
    disabled ? "ui-dropdown-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleSelect = (item) => {
    const itemValue =
      typeof item === "object"
        ? item.value
        : item;

    const isDisabled =
      typeof item === "object"
        ? item.disabled
        : false;

    if (isDisabled) return;

    if (onChange) {
      onChange(itemValue);
    }

    setOpen(false);
  };

  return (
    <div className={classes} ref={menuRef}>
      {label && (
        <span className="ui-dropdown-label">
          {label}
        </span>
      )}

      <button
        type="button"
        className="ui-dropdown-trigger"
        onClick={() => {
          if (!disabled) {
            setOpen((current) => !current);
          }
        }}
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span
          className={
            selectedItem
              ? "ui-dropdown-selected"
              : "ui-dropdown-placeholder"
          }
        >
          {selectedLabel}
        </span>

        <ChevronDown
          size={16}
          className="ui-dropdown-chevron"
        />
      </button>

      {open && (
        <div
          className="ui-dropdown-menu"
          role="menu"
        >
          {items.length === 0 ? (
            <div className="ui-dropdown-empty">
              No options available
            </div>
          ) : (
            items.map((item) => {
              const itemValue =
                typeof item === "object"
                  ? item.value
                  : item;

              const itemLabel =
                typeof item === "object"
                  ? item.label
                  : item;

              const itemDisabled =
                typeof item === "object"
                  ? item.disabled
                  : false;

              const itemDescription =
                typeof item === "object"
                  ? item.description
                  : "";

              const isSelected =
                itemValue === value;

              return (
                <button
                  key={itemValue}
                  type="button"
                  role="menuitem"
                  className={`ui-dropdown-item ${
                    isSelected ? "selected" : ""
                  } ${
                    itemDisabled ? "disabled" : ""
                  }`}
                  onClick={() => handleSelect(item)}
                  disabled={itemDisabled}
                >
                  <span className="ui-dropdown-item-content">
                    <span className="ui-dropdown-item-label">
                      {itemLabel}
                    </span>

                    {itemDescription && (
                      <span className="ui-dropdown-item-description">
                        {itemDescription}
                      </span>
                    )}
                  </span>

                  {isSelected && (
                    <Check
                      size={15}
                      strokeWidth={2.5}
                      className="ui-dropdown-check"
                    />
                  )}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}