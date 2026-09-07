import { useEffect } from "react";
import {
  CheckCircle2,
  Info,
  TriangleAlert,
  X,
  XCircle,
} from "lucide-react";

const icons = {
  success: CheckCircle2,
  error: XCircle,
  warning: TriangleAlert,
  info: Info,
};

export function Toast({
  message,
  type = "success",
  onClose,
  duration = 3500,
}) {
  useEffect(() => {
    if (!message) return undefined;

    const timer = setTimeout(() => {
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) {
    return null;
  }

  const Icon = icons[type] || CheckCircle2;

  return (
    <div className={`guideme-toast toast-${type}`} role="status">
      <div className="toast-icon">
        <Icon size={17} />
      </div>

      <div className="toast-content">
        <strong>
          {type === "success"
            ? "Done"
            : type === "error"
              ? "Something went wrong"
              : type === "warning"
                ? "Please check"
                : "GuideME"}
        </strong>

        <span>{message}</span>
      </div>

      <button
        type="button"
        className="toast-close"
        onClick={onClose}
        aria-label="Close notification"
      >
        <X size={15} />
      </button>
    </div>
  );
}

export function ToastContainer({ toasts = [], removeToast }) {
  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() => removeToast?.(toast.id)}
        />
      ))}
    </div>
  );
}