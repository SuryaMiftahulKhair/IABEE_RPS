import React from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "../../lib/cn";

export type AlertProps = React.HTMLAttributes<HTMLDivElement> & {
  title?: string;
  description?: string;
  variant?: "warning" | "error" | "success" | "info";
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
};

const variantStyles = {
  warning: {
    container: "bg-yellow-50 border-2 border-yellow-200",
    icon: "text-yellow-600",
    title: "text-yellow-900",
    description: "text-yellow-700",
    button: "text-yellow-700 hover:text-yellow-900",
  },
  error: {
    container: "bg-red-50 border-2 border-red-200",
    icon: "text-red-600",
    title: "text-red-900",
    description: "text-red-700",
    button: "text-red-700 hover:text-red-900",
  },
  success: {
    container: "bg-green-50 border-2 border-green-200",
    icon: "text-green-600",
    title: "text-green-900",
    description: "text-green-700",
    button: "text-green-700 hover:text-green-900",
  },
  info: {
    container: "bg-blue-50 border-2 border-blue-200",
    icon: "text-blue-600",
    title: "text-blue-900",
    description: "text-blue-700",
    button: "text-blue-700 hover:text-blue-900",
  },
};

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      title,
      description,
      variant = "info",
      icon,
      action,
      children,
      ...props
    },
    ref
  ) => {
    const styles = variantStyles[variant];

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl p-6 flex gap-4 shadow-sm",
          styles.container,
          className
        )}
        {...props}
      >
        {icon && (
          <div className={cn("flex-shrink-0 mt-1", styles.icon)}>{icon}</div>
        )}
        <div className="flex-1">
          {title && (
            <h4 className={cn("text-lg font-semibold mb-1", styles.title)}>
              {title}
            </h4>
          )}
          {description && (
            <p className={cn("text-sm leading-relaxed", styles.description)}>
              {description}
            </p>
          )}
          {children}
        </div>
        {action && (
          <button
            onClick={action.onClick}
            className={cn(
              "text-sm font-semibold underline flex-shrink-0",
              styles.button
            )}
          >
            {action.label}
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = "Alert";
