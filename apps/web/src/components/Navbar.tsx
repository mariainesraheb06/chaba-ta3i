// apps/web/src/components/Navbar.tsx
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  MessageCircle,
  BarChart3,
  Users,
  LayoutGrid,
  CalendarHeart,
  MapPin,
  User,
} from "lucide-react";
import NotificationBell from "./NotificationBell";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/journal", label: "Journal", icon: BookOpen },
  { to: "/chat", label: "Chat", icon: MessageCircle },
  { to: "/report", label: "Progress", icon: BarChart3 },
  { to: "/community", label: "Community", icon: Users },
  { to: "/boards", label: "Boards", icon: LayoutGrid },
  { to: "/cycle", label: "Cycle", icon: CalendarHeart },
  { to: "/nearby", label: "Nearby", icon: MapPin },
];

function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-black/60 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1.5 shrink-0">
          <span className="text-xl">🌸</span>
          <span className="font-display font-bold text-lg bg-linear-to-r from-petal-400 to-petal-900 bg-clip-text text-transparent">
            Chaba Ta3i
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition ${
                  active
                    ? "bg-petal-600/20 text-petal-200"
                    : "text-gray-400 hover:bg-white/5 hover:text-petal-200"
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <NotificationBell />
          <Link to="/profile" className="text-gray-400 hover:text-petal-300">
            <User size={20} />
          </Link>
        </div>
      </div>

      <div className="md:hidden flex gap-3 overflow-x-auto px-4 pb-2 text-sm">
        {navItems.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={`whitespace-nowrap px-2 py-1 rounded-full ${
              location.pathname === to ? "bg-petal-600/20 text-petal-200" : "text-gray-400"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
