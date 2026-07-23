import { AnimatePresence, motion } from "framer-motion";
import { Bell, X, Trash2 } from "lucide-react";
import { useNotifications } from "../../context/NotificationContext";
import { timeAgo } from "../../utils/formatters";
import EmptyState from "../common/EmptyState";

export default function NotificationDrawer({
  open,
  onClose,
}) {
  const {
    items,
    markRead,
    remove,
  } = useNotifications();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}

          <motion.div
            className="fixed inset-0 z-40 bg-black/30"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={onClose}
          />

          {/* Drawer */}

          <motion.aside
            initial={{
              x: "100%",
            }}
            animate={{
              x: 0,
            }}
            exit={{
              x: "100%",
            }}
            transition={{
              type: "tween",
              duration: 0.25,
            }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#1E293B]"
          >
            {/* Header */}

            <div className="flex items-center justify-between border-b border-[#E5E7EB] p-4 dark:border-[#334155]">
              <h3 className="flex items-center gap-2 font-semibold text-[#111827] dark:text-[#F8FAFC]">
                <Bell className="h-4 w-4" />

                Notifications
              </h3>

              <button
                onClick={onClose}
                className="rounded-lg p-2 text-[#6B7280] transition hover:bg-[#F1F5F9] dark:text-[#94A3B8] dark:hover:bg-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}

            <div className="flex-1 overflow-y-auto p-4">
              {items.length ===
              0 ? (
                <EmptyState
                  title="You're all caught up"
                  description="Notifications about donations and requests will appear here."
                />
              ) : (
                <ul className="space-y-3">
                  {items.map(
                    (n) => {
                      const id =
                        n._id ||
                        n.id;

                      return (
                        <li
                          key={id}
                          onClick={() =>
                            !n.isRead &&
                            markRead(
                              id
                            )
                          }
                          className={`group cursor-pointer rounded-xl border p-3 transition-colors ${
                            n.isRead
                              ? "border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#1E293B]"
                              : "border-[#2563EB]/20 bg-[#EFF6FF] dark:border-[#3B82F6]/30 dark:bg-[#3B82F6]/10"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            {/* Content */}

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                                {
                                  n.title
                                }
                              </p>

                              {n.message && (
                                <p className="mt-1 break-words text-sm text-[#6B7280] dark:text-[#94A3B8]">
                                  {
                                    n.message
                                  }
                                </p>
                              )}

                              <p className="mt-2 text-xs text-[#94A3B8]">
                                {timeAgo(
                                  n.createdAt
                                )}
                              </p>
                            </div>

                            {/* Delete button */}

                            <button
                              onClick={(
                                e
                              ) => {
                                e.stopPropagation();

                                remove(
                                  id
                                );
                              }}
                              className="
                                shrink-0
                                rounded-lg
                                p-2
                                text-[#94A3B8]
                                hover:bg-red-50
                                hover:text-red-500
                                dark:hover:bg-red-900/20

                                opacity-100
                                md:opacity-0
                                md:group-hover:opacity-100
                                transition-all
                              "
                              aria-label="Delete notification"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </li>
                      );
                    }
                  )}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}