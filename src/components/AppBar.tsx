import React from "react";
import { cn } from "@/lib/utils";

interface AppBarProps {
  title?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}

export function AppBar({ title, left, right, className }: AppBarProps) {
  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 flex h-appbar items-center justify-between px-app-x bg-background/80 backdrop-blur-md border-b border-border",
        className
      )}
    >
      <div className="flex items-center gap-2 min-w-[40px]">{left}</div>
      {title && <h1 className="text-h3 text-foreground truncate">{title}</h1>}
      <div className="flex items-center gap-2 min-w-[40px] justify-end">{right}</div>
    </header>
  );
}
