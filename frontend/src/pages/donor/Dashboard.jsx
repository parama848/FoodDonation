import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  Package,
  CheckCircle2,
  Clock3,
  Users,
  PlusCircle,
} from "lucide-react";

import { donationService } from "../../services/donationService";

import DonationCard from "../../components/donation/DonationCard";
import EmptyState from "../../components/common/EmptyState";
import Skeleton from "../../components/common/Skeleton";

function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
      <div className="flex items-center justify-between">
        <div className="text-sm text-[#6B7280] dark:text-[#94A3B8]">
          {label}
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#3B82F6]">
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-2 text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">
        {value}
      </div>

      {hint && (
        <div className="mt-1 text-xs text-[#6B7280] dark:text-[#94A3B8]">
          {hint}
        </div>
      )}
    </div>
  );
}

export default function DonorDashboard() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDonations = async () => {
    try {
      const response = await donationService.myDonations();

      setDonations(
        Array.isArray(response)
          ? response
          : response?.donations || []
      );
    } catch (error) {
      setDonations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDonations();
  }, []);

  const total = donations.length;

  const delivered = donations.filter(
    (d) => d.status === "delivered"
  ).length;

  const pending = donations.filter(
    (d) =>
      d.status === "available" ||
      d.status === "requested" ||
      d.status === "accepted"
  ).length;

  const expired = donations.filter(
    (d) => d.status === "expired"
  ).length;

  const meals = donations.reduce(
    (sum, donation) =>
      sum + (Number(donation.servesPeople) || 0),
    0
  );

  const recentDonations = [...donations]
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0, 6);

  const chartData = Array.from({ length: 7 }).map(
    (_, index) => {
      const day = new Date();

      day.setDate(day.getDate() - (6 - index));

      const label = day.toLocaleDateString(
        undefined,
        {
          weekday: "short",
        }
      );

      const count = donations.filter(
        (donation) =>
          new Date(
            donation.createdAt
          ).toDateString() ===
          day.toDateString()
      ).length;

      return {
        day: label,
        donations: count,
      };
    }
  );

  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">
            Overview
          </h2>

          <p className="text-sm text-[#6B7280] dark:text-[#94A3B8]">
            Your donations at a glance.
          </p>
        </div>

        <Link
          to="/donor/create-donation"
          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          <PlusCircle className="h-4 w-4" />
          New donation
        </Link>
      </div>

      {/* Stats */}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          icon={Package}
          label="Total donations"
          value={total}
        />

        <StatCard
          icon={CheckCircle2}
          label="Delivered"
          value={delivered}
        />

        <StatCard
          icon={Clock3}
          label="Pending"
          value={pending}
        />

        <StatCard
          icon={Users}
          label="Meals shared"
          value={meals}
        />

        <StatCard
          icon={Clock3}
          label="Expired"
          value={expired}
        />
      </div>

      {/* Chart + Tips */}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 lg:col-span-2 dark:border-[#334155] dark:bg-[#1E293B]">
          <h3 className="mb-3 text-sm font-semibold">
            Weekly activity
          </h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E5E7EB"
                  strokeOpacity={0.5}
                />

                <XAxis
                  dataKey="day"
                  stroke="#94A3B8"
                  fontSize={12}
                />

                <YAxis
                  stroke="#94A3B8"
                  fontSize={12}
                  allowDecimals={false}
                />

                <Tooltip
                  contentStyle={{
                    background: "#111827",
                    border: "none",
                    borderRadius: 8,
                    color: "#F8FAFC",
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="donations"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  dot={{
                    r: 3,
                    fill: "#2563EB",
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
          <h3 className="text-sm font-semibold">
            Tips
          </h3>

          <ul className="mt-3 space-y-3 text-sm text-[#6B7280] dark:text-[#94A3B8]">
            <li>
              • Add a clear food image to improve
              trust.
            </li>

            <li>
              • Keep your food status updated.
            </li>

            <li>
              • Mark donations as delivered after
              pickup.
            </li>
          </ul>
        </div>
      </div>

      {/* Recent donations */}

      <div>
        <h3 className="mb-3 text-sm font-semibold">
          Recent donations
        </h3>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <Skeleton
                key={item}
                className="h-64 rounded-2xl"
              />
            ))}
          </div>
        ) : recentDonations.length === 0 ? (
          <EmptyState
            title="No donations yet"
            description="Create your first donation to start sharing meals."
            action={
              <Link
                to="/donor/create-donation"
                className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Create donation
              </Link>
            }
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentDonations.map((donation) => (
              <DonationCard
                key={donation._id || donation.id}
                donation={donation}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}