import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { ToastContainer } from "../components/Toast";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((current) =>
      current.filter((toast) => toast.id !== id)
    );
  }, []);

  const showToast = useCallback(
    (message, type = "success", duration = 3500) => {
      const id = `${Date.now()}-${Math.random()}`;

      setToasts((current) => [
        ...current,
        {
          id,
          message,
          type,
          duration,
        },
      ]);

      return id;
    },
    []
  );

  const success = useCallback(
    (message, duration) =>
      showToast(message, "success", duration),
    [showToast]
  );

  const error = useCallback(
    (message, duration) =>
      showToast(message, "error", duration),
    [showToast]
  );

  const warning = useCallback(
    (message, duration) =>
      showToast(message, "warning", duration),
    [showToast]
  );

  const info = useCallback(
    (message, duration) =>
      showToast(message, "info", duration),
    [showToast]
  );

  const value = useMemo(
    () => ({
      toasts,
      showToast,
      success,
      error,
      warning,
      info,
      removeToast,
    }),
    [
      toasts,
      showToast,
      success,
      error,
      warning,
      info,
      removeToast,
    ]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      <ToastContainer
        toasts={toasts}
        removeToast={removeToast}
      />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      "useToast must be used inside a ToastProvider"
    );
  }

  return context;
}