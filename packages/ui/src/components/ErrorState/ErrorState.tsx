import React from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "../Button";
import { cn } from "../../lib/cn";

export type ErrorStateProps = React.HTMLAttributes<HTMLDivElement> & {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
};

export const ErrorState = React.forwardRef<HTMLDivElement, ErrorStateProps>(
  (
    {
      className,
      title = "Terjadi Kesalahan",
      message = "Silakan coba lagi nanti",
      actionLabel = "Coba Lagi",
      onAction,
      icon,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-white rounded-xl shadow-sm border border-slate-200 p-12",
          className
        )}
        {...props}
      >
        <div className="flex flex-col items-center justify-center text-center gap-4">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center border border-red-200">
            {icon || (
              <AlertCircle className="w-8 h-8 text-red-600" strokeWidth={1.5} />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              {title}
            </h3>
            <p className="text-sm text-slate-600 mb-6 max-w-md">{message}</p>
          </div>
          {onAction && (
            <Button variant="primary" onClick={onAction} size="sm">
              {actionLabel}
            </Button>
          )}
        </div>
      </div>
    );
  }
);

ErrorState.displayName = "ErrorState";
