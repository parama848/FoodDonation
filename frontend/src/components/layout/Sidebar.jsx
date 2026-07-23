import { NavLink } from "react-router-dom";
import {
   Home,
  LayoutDashboard,
  PlusCircle,
  ListTodo,
  Inbox,
  MapPin,
  History,
  Users,
  Building2,
  PackageOpen,
  BarChart3,
} from "lucide-react";

import Logo from "../common/Logo";

// const menus = {
//   donor: [
//     {
//       to: "/donor/dashboard",
//       label: "Dashboard",
//       icon: LayoutDashboard,
//     },
//     {
//       to: "/donor/create-donation",
//       label: "Create Donation",
//       icon: PlusCircle,
//     },
//     {
//       to: "/donor/my-donations",
//       label: "My Donations",
//       icon: ListTodo,
//     },
//     {
//       to: "/donor/requests",
//       label: "Requests",
//       icon: Inbox,
//     },
//   ],

//   foundation: [
//     {
//       to: "/foundation/dashboard",
//       label: "Dashboard",
//       icon: LayoutDashboard,
//     },
//     {
//       to: "/foundation/nearby",
//       label: "Nearby Donations",
//       icon: MapPin,
//     },
//     {
//       to: "/foundation/request-history",
//       label: "Request History",
//       icon: History,
//     },
//   ],

//   admin: [
//     {
//       to: "/admin/dashboard",
//       label: "Dashboard",
//       icon: LayoutDashboard,
//     },
//     {
//       to: "/admin/users",
//       label: "Users",
//       icon: Users,
//     },
//     {
//       to: "/admin/foundations",
//       label: "Foundations",
//       icon: Building2,
//     },
//     {
//       to: "/admin/donations",
//       label: "Donations",
//       icon: PackageOpen,
//     },
//     {
//       to: "/admin/analytics",
//       label: "Analytics",
//       icon: BarChart3,
//     },
//   ],
// };


const menus = {
  donor: [
    {
      to: "/",
      label: "Home",
      icon: Home,
    },
    {
      to: "/donor/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      to: "/donor/create-donation",
      label: "Create Donation",
      icon: PlusCircle,
    },
    {
      to: "/donor/my-donations",
      label: "My Donations",
      icon: ListTodo,
    },
    {
      to: "/donor/requests",
      label: "Requests",
      icon: Inbox,
    },
  ],

  foundation: [
    {
      to: "/",
      label: "Home",
      icon: Home,
    },
    {
      to: "/foundation/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      to: "/foundation/nearby",
      label: "Nearby Donations",
      icon: MapPin,
    },
    {
      to: "/foundation/request-history",
      label: "Request History",
      icon: History,
    },
    {
      to: "/foundation/profile",
      label: "Profile",
      icon: Users,
    },
  ],

  admin: [
    {
      to: "/",
      label: "Home",
      icon: Home,
    },
    {
      to: "/admin/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      to: "/admin/users",
      label: "Users",
      icon: Users,
    },
    {
      to: "/admin/foundations",
      label: "Foundations",
      icon: Building2,
    },
    {
      to: "/admin/donations",
      label: "Donations",
      icon: PackageOpen,
    },
    {
      to: "/admin/analytics",
      label: "Analytics",
      icon: BarChart3,
    },
    {
      to: "/admin/profile",
      label: "Profile",
      icon: Users,
    },
  ],
};

export default function Sidebar({
  role,
  onNavigate,
}) {
  const items = menus[role] || [];

  return (
    <aside className="flex h-full w-64 flex-col border-r border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#111827]">
      <div className="border-b border-[#E5E7EB] px-5 py-5 dark:border-[#334155]">
        <Logo
          to={
            role
              ? `/${role}/dashboard`
              : "/"
          }
        />
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#EFF6FF] text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#3B82F6]"
                  : "text-[#6B7280] hover:bg-[#F1F5F9] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]"
              }`
            }
          >
            <item.icon className="h-4 w-4" />

            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-[#E5E7EB] p-4 text-xs text-[#94A3B8] dark:border-[#334155]">
        FoodBridge v1.0
      </div>
    </aside>
  );
}