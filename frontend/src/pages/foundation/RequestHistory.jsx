import { useEffect, useState } from "react";
import { requestService } from "../../services/requestService";
import Skeleton from "../../components/common/Skeleton";
import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/donation/StatusBadge";
import { timeAgo } from "../../utils/formatters";

export default function RequestHistory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    requestService.myRequests()
      .then((d) => setItems(Array.isArray(d) ? d : d?.requests || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Skeleton className="h-64 rounded-2xl" />;
  if (items.length === 0) return <EmptyState title="No requests yet" description="Requests you send appear here." />;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#1E293B]">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#E5E7EB] text-sm dark:divide-[#334155]">
          <thead className="bg-[#F8FAFC] text-left text-xs uppercase tracking-wide text-[#6B7280] dark:bg-[#0F172A] dark:text-[#94A3B8]">
            <tr>
              <th className="px-4 py-3 font-medium">Food</th>
              <th className="px-4 py-3 font-medium">Donor</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Sent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#334155]">
            {items.map((r) => (
              <tr key={r._id || r.id}>
                <td className="px-4 py-3 font-medium text-[#111827] dark:text-[#F8FAFC]">{r.donation?.foodName || "—"}</td>
                <td className="px-4 py-3 text-[#6B7280] dark:text-[#94A3B8]">{r.donation?.donor?.name || r.donor?.name || "—"}</td>
                <td className="px-4 py-3"><StatusBadge status={r.status || "pending"} /></td>
                <td className="px-4 py-3 text-xs text-[#94A3B8]">{timeAgo(r.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}