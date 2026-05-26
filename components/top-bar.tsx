"use client";

import { Menu } from "lucide-react";

interface TopBarProps {
  onMenuClick: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <header className="md:hidden sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-border">
      <div className="flex items-center justify-between px-4 h-14">
        <button
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="p-2 -ml-2 rounded-md hover:bg-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-zinc-900 text-white flex items-center justify-center font-bold text-xs">
            T
          </div>
          <span className="font-semibold text-sm">Topup Dashboard</span>
        </div>
        <div className="w-9" />
      </div>
    </header>
  );
}
