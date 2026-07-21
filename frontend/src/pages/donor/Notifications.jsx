// import { Trash2 } from "lucide-react";
// import { useNotifications } from "../../context/NotificationContext";
// import { timeAgo } from "../../utils/formatters";
// import EmptyState from "../../components/common/EmptyState";

// export default function Notifications() {
//   const { items, markRead, remove } = useNotifications();
//   if (items.length === 0) return <EmptyState title="No notifications" description="You're all caught up." />;
//   return (
//     <div className="mx-auto max-w-3xl space-y-2">
//       {items.map((n) => {
//         const id = n._id || n.id;
//         return (
//           <div key={id} className={`flex items-start justify-between gap-3 rounded-xl border p-4 ${n.isRead ? "border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#1E293B]" : "border-[#2563EB]/30 bg-[#EFF6FF] dark:border-[#3B82F6]/30 dark:bg-[#3B82F6]/10"}`}>
//             <div className="min-w-0" onClick={() => !n.isRead && markRead(id)} role="button">
//               <div className="font-medium text-[#111827] dark:text-[#F8FAFC]">{n.title}</div>
//               {n.message && <div className="mt-0.5 text-sm text-[#6B7280] dark:text-[#94A3B8]">{n.message}</div>}
//               <div className="mt-1 text-xs text-[#94A3B8]">{timeAgo(n.createdAt)}</div>
//             </div>
//             <button onClick={() => remove(id)} className="rounded-lg p-1.5 text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-red-500 dark:hover:bg-[#0F172A]"><Trash2 className="h-4 w-4" /></button>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

import { Trash2, Bell } from "lucide-react";

import { useNotifications } from "../../context/NotificationContext";
import { timeAgo } from "../../utils/formatters";

import EmptyState from "../../components/common/EmptyState";
import Skeleton from "../../components/common/Skeleton";

export default function Notifications() {
  const {
    items,
    loading,
    markRead,
    remove,
  } = useNotifications();

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton
            key={i}
            className="h-24 rounded-xl"
          />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="No notifications"
        description="You're all caught up."
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((n) => {
        const id = n._id || n.id;

        return (
          <div
            key={id}
            className={`group flex items-start justify-between gap-4 rounded-xl border p-4 transition-colors ${
              n.isRead
                ? "border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#1E293B]"
                : "border-[#2563EB]/30 bg-[#EFF6FF] dark:border-[#3B82F6]/30 dark:bg-[#3B82F6]/10"
            }`}
          >
            <div
              className="flex min-w-0 flex-1 cursor-pointer gap-3"
              onClick={() =>
                !n.isRead && markRead(id)
              }
              role="button"
            >
              <div
                className={`mt-0.5 rounded-full p-2 ${
                  n.isRead
                    ? "bg-[#F1F5F9] dark:bg-[#0F172A]"
                    : "bg-[#2563EB] text-white"
                }`}
              >
                <Bell className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-[#111827] dark:text-[#F8FAFC]">
                  {n.title ||
                    "Notification"}
                </h3>

                {n.message && (
                  <p className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">
                    {n.message}
                  </p>
                )}

                <p className="mt-2 text-xs text-[#94A3B8]">
                  {timeAgo(
                    n.createdAt
                  )}
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                remove(id)
              }
              className="rounded-lg p-2 text-[#94A3B8] transition hover:bg-[#F1F5F9] hover:text-red-500 dark:hover:bg-[#0F172A]"
              aria-label="Delete notification"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}