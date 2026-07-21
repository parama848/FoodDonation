import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, PlusCircle } from "lucide-react";
import { donationService } from "../../services/donationService";
import DonationCard from "../../components/donation/DonationCard";
import EmptyState from "../../components/common/EmptyState";
import Skeleton from "../../components/common/Skeleton";
import useDebounce from "../../hooks/useDebounce";
import { DONATION_STATUS } from "../../utils/constants";

export default function MyDonations() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const q = useDebounce(query, 200);

  useEffect(() => {
    donationService.myDonations()
      .then((d) => setItems(Array.isArray(d) ? d : d?.donations || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => items.filter((d) =>
    (status === "all" || d.status === status) &&
    (!q || (d.foodName || "").toLowerCase().includes(q.toLowerCase()))
  ), [items, q, status]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">My Donations</h2>
          <p className="text-sm text-[#6B7280] dark:text-[#94A3B8]">Manage everything you've posted.</p>
        </div>
        <Link to="/donor/create-donation" className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]">
          <PlusCircle className="h-4 w-4" /> New donation
        </Link>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search donations…" className="w-full rounded-lg border border-[#E5E7EB] bg-white pl-9 pr-3 py-2 text-sm dark:border-[#334155] dark:bg-[#1E293B]" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#1E293B]">
          <option value="all">All statuses</option>
          {Object.values(DONATION_STATUS).map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => <Skeleton key={i} className="h-64 rounded-2xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState title="No donations match" description="Try adjusting your search or filters." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => <DonationCard key={d._id || d.id} donation={d} />)}
        </div>
      )}
    </div>
  );
}