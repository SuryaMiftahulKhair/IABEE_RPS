"use client";

import React from "react";
import { cn } from "../../lib/cn";
import { LayoutDashboard, FileText, BarChart3, Menu, X } from "lucide-react";

export type HeaderProps = React.HTMLAttributes<HTMLHeaderElement> & {
  onMenuClick?: () => void;
};

export const Header = React.forwardRef<HTMLHeaderElement, HeaderProps>(
  ({ className, onMenuClick, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        "sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 shadow-sm",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-slate-100 rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5 text-slate-600" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-slate-900">IABEE RPS</h2>
          <p className="text-xs text-slate-500">Admin Dashboard</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-slate-900">Admin User</p>
          <p className="text-xs text-slate-500">Administrator</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
          AU
        </div>
      </div>
    </header>
  )
);

Header.displayName = "Header";
