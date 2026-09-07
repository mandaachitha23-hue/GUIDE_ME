import { AlertTriangle, CheckCircle2, Info, Trash2 } from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";

const icons = {
  danger: Trash2,
  warning: AlertTriangle,
  info: Info,
  success: CheckCircle2,
};

export default function ConfirmDialog({
  open = false,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
  loading = false,
}) {
  const Icon = icons[variant] || AlertTriangle;

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title={title}
    >
      <div className="ui-confirm-dialog">
        <div
          className={`ui-confirm-icon ui-confirm-icon-${variant}`}
        >
          <Icon size={22} />
        </div>

        <div className="ui-confirm-content">
          <p>{message}</p>
        </div>

        <div className="ui-confirm-actions">
          <Button
            variant="secondary"
            size="medium"
            onClick={onClose}
            disabled={loading}
          >
            {cancelText}
          </Button>

          <Button
            variant={variant === "danger" ? "danger" : "primary"}
            size="medium"
            onClick={onConfirm}
            loading={loading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}