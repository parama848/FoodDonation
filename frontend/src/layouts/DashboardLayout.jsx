import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "../components/layout/Sidebar";
import TopBar from "../components/layout/TopBar";
import { useAuth } from "../context/AuthContext";

const titles = {
  "/donor/dashboard": "Dashboard",
  "/donor/create-donation": "Create Donation",
  "/donor/my-donations": "My Donations",
  "/donor/requests": "Donation Requests",
  "/foundation/dashboard": "Dashboard",
  "/foundation/nearby": "Nearby Donations",
  "/foundation/request-history": "Request History",
  "/admin/dashboard": "Admin Overview",
  "/admin/users": "Users",
  "/admin/foundations": "Foundations",
  "/admin/donations": "Donations",
  "/admin/analytics": "Analytics",
  "/profile": "Profile",
  "/notifications": "Notifications",
};

export default function DashboardLayout() {
  const { user } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const title = titles[location.pathname] || "Dashboard";

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] font-sans text-[#111827] dark:bg-[#0F172A] dark:text-[#F8FAFC]">
      <div className="hidden lg:block"><Sidebar role={user?.role} /></div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.25 }} className="fixed left-0 top-0 z-50 h-full lg:hidden">
              <Sidebar role={user?.role} onNavigate={() => setOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar title={title} onOpenSidebar={() => setOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}