import { useLocation, useNavigate } from "react-router-dom";
import Home from "lucide-react/dist/esm/icons/home";
import CalendarDays from "lucide-react/dist/esm/icons/calendar-days";
import MessageCircle from "lucide-react/dist/esm/icons/message-circle";
import User from "lucide-react/dist/esm/icons/user";
import { cn } from "@/lib/utils";

const tabs = [
  { path: "/home", icon: Home, label: "홈" },
  { path: "/calendar", icon: CalendarDays, label: "캘린더" },
  { path: "/chat", icon: MessageCircle, label: "채팅" },
  { path: "/my", icon: User, label: "마이" },
];

const preloadRoute = (path: string) => {
  if (typeof window !== "undefined") {
    switch (path) {
      case "/home":
        void import("@/pages/Index");
        break;
      case "/calendar":
        void import("@/pages/Calendar");
        break;
      case "/chat":
        void import("@/pages/Chat");
        break;
      case "/my":
        void import("@/pages/My");
        break;
    }
  }
};

export function TabBar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-tabbar items-center justify-around bg-background/90 backdrop-blur-md border-t border-border safe-area-bottom">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            onMouseEnter={() => preloadRoute(tab.path)}
            onTouchStart={() => preloadRoute(tab.path)}
            onFocus={() => preloadRoute(tab.path)}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          >
            <tab.icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-caption">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
