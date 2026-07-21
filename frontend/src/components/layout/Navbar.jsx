import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Bell,
  User,
  LogOut,
} from "lucide-react";

import Logo from "../common/Logo";
import ThemeToggle from "../common/ThemeToggle";

import { useAuth } from "../../context/AuthContext";

const publicLinks = [
  {
    to: "/",
    label: "Home",
    end: true,
  },
  {
    to: "/about",
    label: "About",
  },
  {
    to: "/contact",
    label: "Contact",
  },
];

const rolePaths = {
  donor: {
    profile: "/donor/profile",
    notifications:
      "/donor/notifications",
  },

  foundation: {
    profile:
      "/foundation/profile",

    notifications:
      "/foundation/notifications",
  },

  admin: {
    profile: "/admin/profile",

    notifications:
      "/admin/notifications",
  },
};

export default function Navbar() {
  const [open, setOpen] =
    useState(false);

  const { user, logout } =
    useAuth();

  const userPaths =
    rolePaths[user?.role] || {};

  const profilePath =
    userPaths.profile ||
    "/login";

  const notificationPath =
    userPaths.notifications ||
    "/login";

  const handleLogout =
    async () => {
      setOpen(false);

      await logout();
    };

  const navClass = ({
    isActive,
  }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "text-[#111827] dark:text-[#F8FAFC]"
        : "text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E7EB]/80 bg-white/80 backdrop-blur-md dark:border-[#334155]/80 dark:bg-[#0F172A]/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop Navigation */}

        {!user && (
          <nav className="hidden items-center gap-1 md:flex">
            {publicLinks.map(
              (link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={
                    navClass
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>
        )}

        {/* Desktop Right Side */}

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />

          {user ? (
            <>
              <Link
                to={
                  notificationPath
                }
                className="relative rounded-lg p-2 text-[#6B7280] transition hover:bg-[#F1F5F9] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white"
              >
                <Bell className="h-5 w-5" />

                {/* Future notification badge */}

                {/* <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                  3
                </span> */}
              </Link>

              <Link
                to={profilePath}
                className="rounded-lg p-2 text-[#6B7280] transition hover:bg-[#F1F5F9] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white"
              >
                <User className="h-5 w-5" />
              </Link>

              <button
                onClick={
                  handleLogout
                }
                className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#111827] hover:bg-[#F1F5F9] dark:text-white dark:hover:bg-[#1E293B]"
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() =>
            setOpen(
              (prev) =>
                !prev
            )
          }
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#111827] md:hidden dark:border-[#334155] dark:text-white"
        >
          {open ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}

      {open && (
        <div className="border-t border-[#E5E7EB] bg-white px-4 py-3 dark:border-[#334155] dark:bg-[#0F172A] md:hidden">
          <div className="flex flex-col gap-2">
            {!user &&
              publicLinks.map(
                (link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    onClick={() =>
                      setOpen(
                        false
                      )
                    }
                    className={({
                      isActive,
                    }) =>
                      `rounded-lg px-3 py-2 text-sm font-medium ${
                        isActive
                          ? "bg-[#F1F5F9] text-[#111827] dark:bg-[#1E293B] dark:text-white"
                          : "text-[#6B7280] dark:text-[#94A3B8]"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                )
              )}

            <div className="mt-3 flex flex-col gap-2">
              <ThemeToggle />

              {user ? (
                <>
                  <Link
                    to={
                      notificationPath
                    }
                    onClick={() =>
                      setOpen(
                        false
                      )
                    }
                    className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-center dark:border-[#334155]"
                  >
                    Notifications
                  </Link>

                  <Link
                    to={
                      profilePath
                    }
                    onClick={() =>
                      setOpen(
                        false
                      )
                    }
                    className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-center dark:border-[#334155]"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={
                      handleLogout
                    }
                    className="rounded-lg bg-red-500 px-4 py-2 text-white"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() =>
                      setOpen(
                        false
                      )
                    }
                    className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-center dark:border-[#334155]"
                  >
                    Sign in
                  </Link>

                  <Link
                    to="/register"
                    onClick={() =>
                      setOpen(
                        false
                      )
                    }
                    className="rounded-lg bg-[#2563EB] px-4 py-2 text-center font-semibold text-white"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}