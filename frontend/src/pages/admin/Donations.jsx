import { useEffect, useState } from "react";
import { donationService } from "../../services/donationService";
import Skeleton from "../../components/common/Skeleton";
import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/donation/StatusBadge";
import { timeAgo } from "../../utils/formatters";

export default function AdminDonations() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    donationService.listPublic()
      .then((d) => setItems(Array.isArray(d) ? d : d?.donations || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Skeleton className="h-64 rounded-2xl" />;
  if (items.length === 0) return <EmptyState title="No donations yet" />;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#1E293B]">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#E5E7EB] text-sm dark:divide-[#334155]">
          <thead className="bg-[#F8FAFC] text-left text-xs uppercase tracking-wide text-[#6B7280] dark:bg-[#0F172A] dark:text-[#94A3B8]">
            <tr>
              <th className="px-4 py-3 font-medium">Food</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Serves</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#334155]">
            {items.map((d) => (
              <tr key={d._id || d.id}>
                <td className="px-4 py-3 font-medium">{d.foodName}</td>
                <td className="px-4 py-3 text-[#6B7280] dark:text-[#94A3B8]">{d.category}</td>
                <td className="px-4 py-3">{d.servesPeople}</td>
                <td className="px-4 py-3"><StatusBadge status={d.status} /></td>
                <td className="px-4 py-3 text-xs text-[#94A3B8]">{timeAgo(d.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}