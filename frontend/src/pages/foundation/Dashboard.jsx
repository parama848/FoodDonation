import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { MapPin, Send, CheckCircle2, Utensils } from "lucide-react";
import { donationService } from "../../services/donationService";
import { requestService } from "../../services/requestService";
import DonationCard from "../../components/donation/DonationCard";
import Skeleton from "../../components/common/Skeleton";
import EmptyState from "../../components/common/EmptyState";
import { adminService } from "../../services/adminService";

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
      <div className="flex items-center justify-between">
        <span className="text-sm text-[#6B7280] dark:text-[#94A3B8]">{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#3B82F6]"><Icon className="h-4 w-4" /></span>
      </div>
      <div className="mt-2 text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">{value}</div>
    </div>
  );
}

export default function FoundationDashboard() {
  const [nearby, setNearby] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      donationService.nearby().catch(() => donationService.listPublic()).catch(() => []),
      requestService.myRequests().catch(() => []),
    ]).then(([n, r]) => {
      setNearby(Array.isArray(n) ? n : n?.donations || []);
      setRequests(Array.isArray(r) ? r : r?.requests || []);
    }).finally(() => setLoading(false));
  }, []);

  const accepted = requests.filter((r) => r.status === "accepted").length;
  const delivered = requests.filter((r) => r.status === "delivered").length;
  const meals = requests.filter((r) => r.status === "accepted" || r.status === "delivered")
    .reduce((s, r) => s + (Number(r.donation?.servesPeople) || 0), 0);

  const chart = [
    { name: "Sent", value: requests.length },
    { name: "Accepted", value: accepted },
    { name: "Delivered", value: delivered },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Overview</h2>
        <p className="text-sm text-[#6B7280] dark:text-[#94A3B8]">Find nearby food and track your requests.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={MapPin} label="Nearby donations" value={nearby.length} />
        <StatCard icon={Send} label="Requests sent" value={requests.length} />
        <StatCard icon={CheckCircle2} label="Accepted" value={accepted} />
        <StatCard icon={Utensils} label="Delivered meals" value={meals} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
          <h3 className="mb-3 text-sm font-semibold">Request activity</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={chart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" strokeOpacity={0.5} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} allowDecimals={false} />
                <Tooltip contentStyle={{ background: "#111827", border: "none", borderRadius: 8, color: "#F8FAFC" }} />
                <Bar dataKey="value" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
          <h3 className="text-sm font-semibold">Quick actions</h3>
          <div className="mt-3 space-y-2">
            <Link to="/foundation/nearby" className="block rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm font-medium hover:bg-[#F1F5F9] dark:border-[#334155] dark:hover:bg-[#0F172A]">Browse nearby donations</Link>
            <Link to="/foundation/request-history" className="block rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm font-medium hover:bg-[#F1F5F9] dark:border-[#334155] dark:hover:bg-[#0F172A]">View request history</Link>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Nearby right now</h3>
          <Link to="/foundation/nearby" className="text-xs font-medium text-[#2563EB] hover:underline">See all →</Link>
        </div>
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-64 rounded-2xl" />)}</div>
        ) : nearby.length === 0 ? (
          <EmptyState title="No nearby donations" description="Check back soon or expand your radius." />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.slice(0, 6).map((d) => <DonationCard key={d._id || d.id} donation={d} to={`/foundation/nearby?focus=${d._id || d.id}`} />)}
          </div>
        )}
      </div>
    </div>
  );
}