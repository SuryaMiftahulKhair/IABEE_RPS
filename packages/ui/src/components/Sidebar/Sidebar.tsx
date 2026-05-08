"use client";

import React from "react";
import Link from "next/link";
import { cn } from "../../lib/cn";
import {
  LayoutDashboard,
  FileText,
  BarChart3,
  ChevronDown,
  LogOut,
} from "lucide-react";

export type SidebarProps = React.HTMLAttributes<HTMLDivElement> & {
  isOpen?: boolean;
  onClose?: () => void;
};

export const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  ({ className, isOpen = true, onClose, ...props }, ref) => {
    const navItems = [
      {
        href: "/",
        label: "Dashboard",
        icon: LayoutDashboard,
      },
      {
        href: "/assessment",
        label: "Assessment",
        icon: FileText,
      },
      {
        href: "/report",
        label: "Report",
        icon: BarChart3,
      },
    ];

    return (
      <>
        {/* Mobile Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 lg:hidden"
            onClick={onClose}
          />
        )}

        {/* Sidebar */}
        <aside
          ref={ref}
          className={cn(
            "fixed left-0 top-0 z-40 flex h-full w-64 flex-col border-r border-slate-200 bg-slate-50 pt-20 transition-transform duration-300 lg:sticky lg:translate-x-0",
            isOpen ? "translate-x-0" : "-translate-x-full",
            className
          )}
          {...props}
        >
          {/* Close Button Mobile */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 lg:hidden p-2 hover:bg-slate-200 rounded-md"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 px-4 py-6">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-3 rounded-md px-4 py-2.5 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-colors"
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium">{label}</span>
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="border-t border-slate-200 p-4">
            <button className="w-full flex items-center gap-3 rounded-md px-4 py-2.5 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-colors">
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </aside>
      </>
    );
  }
);

Sidebar.displayName = "Sidebar";
