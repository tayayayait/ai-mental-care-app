import React from "react";
import { cn } from "@/lib/utils";
import { TabBar } from "./TabBar";

interface AppLayoutProps {
  children: React.ReactNode;
  showTabBar?: boolean;
  showAppBar?: boolean;
  appBar?: React.ReactNode;
  className?: string;
}

export function AppLayout({
  children,
  showTabBar = true,
  showAppBar = false,
  appBar,
  className,
}: AppLayoutProps) {
  return (
    <div className="min-h-[100dvh] bg-background flex justify-center">
      <div className={cn("w-full max-w-app relative flex flex-col", className)}>
        {showAppBar && appBar}
        <main
          className={cn(
            "px-app-x flex-1",
            showAppBar ? "pt-[calc(var(--appbar-height,56px)+env(safe-area-inset-top))]" : "pt-[env(safe-area-inset-top)]",
            showTabBar ? "pb-[calc(var(--tabbar-height,64px)+env(safe-area-inset-bottom))]" : "pb-[env(safe-area-inset-bottom)]"
          )}
        >
          {children}
        </main>
        {showTabBar && <TabBar />}
      </div>
    </div>
  );
}
