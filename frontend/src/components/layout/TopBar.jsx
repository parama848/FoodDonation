import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, LogOut, User, Menu } from "lucide-react";

import ThemeToggle from "../common/ThemeToggle";
import NotificationDrawer from "../notification/NotificationDrawer";

import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";

import { initials } from "../../utils/formatters";

export default function TopBar({ onOpenSidebar, title }) {
  const { user, logout } = useAuth();

  const { unread } = useNotifications();

  const navigate = useNavigate();

  const menuRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const profilePath =
    user?.role === "donor"
      ? "/donor/profile"
      : user?.role === "foundation"
        ? "/foundation/profile"
        : user?.role === "admin"
          ? "/admin/profile"
          : "/login";

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const doLogout = async () => {
    try {
      setMenuOpen(false);

      await logout();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[#E5E7EB] bg-white/90 px-4 backdrop-blur dark:border-[#334155] dark:bg-[#0F172A]/90 sm:px-6">
        {/* Left */}

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSidebar}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:hover:bg-[#1E293B] lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <h1 className="text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">{title}</h1>
        </div>

        {/* Right */}

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Notifications */}

          <button
            onClick={() => setDrawerOpen(true)}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#111827] transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:text-[#F8FAFC] dark:hover:bg-[#1E293B]"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />

            {unread > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2563EB] px-1 text-[10px] font-bold text-white">
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </button>

          {/* Profile menu */}

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] px-2 py-1.5 text-sm transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:hover:bg-[#1E293B]"
            >
              {user?.profileImage?.url ? (
                <img
                  src={user.profileImage.url}
                  alt={user?.name || user?.organizationName || "Profile"}
                  className="h-6 w-6 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
                  {initials(user?.name || user?.organizationName || "U")}
                </span>
              )}

              <span className="hidden max-w-[120px] truncate text-[#111827] dark:text-[#F8FAFC] sm:block">
                {user?.name || user?.organizationName || "Account"}
              </span>

              <ChevronDown className="h-3.5 w-3.5 text-[#6B7280]" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-lg dark:border-[#334155] dark:bg-[#1E293B]">
                <Link
                  to={profilePath}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-[#111827] transition hover:bg-[#F1F5F9] dark:text-[#F8FAFC] dark:hover:bg-[#0F172A]"
                >
                  <User className="h-4 w-4" />
                  Profile
                </Link>

                <button
                  onClick={doLogout}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 transition hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <NotificationDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
