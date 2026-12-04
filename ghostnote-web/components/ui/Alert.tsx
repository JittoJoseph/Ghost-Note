import { FiAlertCircle, FiCheckCircle, FiInfo } from "react-icons/fi";

interface AlertProps {
  type: "success" | "error" | "info";
  message: string;
  className?: string;
}

const styles = {
  success: "bg-[var(--color-success-soft)] text-[var(--color-success)]",
  error: "bg-[var(--color-danger-soft)] text-[var(--color-danger)]",
  info: "bg-[var(--color-field)] text-stone-600",
};

const icons = { success: FiCheckCircle, error: FiAlertCircle, info: FiInfo };

export function Alert({ type, message, className = "" }: AlertProps) {
  const Icon = icons[type];
  return (
    <div role={type === "error" ? "alert" : "status"} className={`flex items-start gap-2.5 px-4 py-3 sq-sm text-sm font-semibold ${styles[type]} ${className}`}>
      <Icon className="w-4 h-4 mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
