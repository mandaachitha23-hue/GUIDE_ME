import { X } from "lucide-react";

export default function ModalHeader({
  title,
  subtitle,
  onClose,
  showClose = true,
  className = "",
}) {
  return (
    <div className={`ui-modal-header ${className}`}>
      <div className="ui-modal-header-content">
        {title && (
          <h3 className="ui-modal-header-title">
            {title}
          </h3>
        )}

        {subtitle && (
          <p className="ui-modal-header-subtitle">
            {subtitle}
          </p>
        )}
      </div>

      {showClose && onClose && (
        <button
          type="button"
          className="ui-modal-header-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}