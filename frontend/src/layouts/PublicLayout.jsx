import { useState } from "react";
import { Outlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

import { useAuth } from "../context/AuthContext";

export default function PublicLayout() {
  const { user } = useAuth();

  const [open, setOpen] =
    useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A]">
      <Navbar
        onOpenSidebar={() =>
          setOpen(true)
        }
      />

      <AnimatePresence>
        {open && user && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() =>
                setOpen(false)
              }
            />

            <motion.div
              initial={{
                x: "-100%",
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: "-100%",
              }}
              transition={{
                type: "tween",
                duration: 0.25,
              }}
              className="fixed left-0 top-0 z-50 h-full lg:hidden"
            >
              <Sidebar
                role={
                  user?.role
                }
                onNavigate={() =>
                  setOpen(
                    false
                  )
                }
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main>
        <Outlet />
      </main>
    </div>
  );
}