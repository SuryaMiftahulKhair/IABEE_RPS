import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../../lib/cn";

export type LoadingStateProps = React.HTMLAttributes<HTMLDivElement> & {
  message?: string;
  size?: "sm" | "md" | "lg";
};

const sizeStyles = {
  sm: {
    container: "p-6",
    icon: "w-6 h-6",
    text: "text-xs",
  },
  md: {
    container: "p-12",
    icon: "w-8 h-8",
    text: "text-sm",
  },
  lg: {
    container: "p-16",
    icon: "w-10 h-10",
    text: "text-base",
  },
};

export const LoadingState = React.forwardRef<HTMLDivElement, LoadingStateProps>(
  ({ className, message = "Memuat data...", size = "md", ...props }, ref) => {
    const styles = sizeStyles[size];

    return (
      <div
        ref={ref}
        className={cn(
          "bg-white rounded-xl shadow-sm border border-slate-200",
          styles.container,
          className
        )}
        {...props}
      >
        <div className="flex flex-col items-center justify-center gap-3">
          <Loader2
            className="animate-spin text-blue-600"
            strokeWidth={2.5}
            size={parseInt(styles.icon.split("-")[1])}
          />
          <p className={cn("text-slate-600 font-medium", styles.text)}>
            {message}
          </p>
        </div>
      </div>
    );
  }
);

LoadingState.displayName = "LoadingState";
