import { useEffect, useMemo, useState } from "react";

import {
  Users,
  Building2,
  Package,
  Send,
  TrendingUp,
} from "lucide-react";

import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { adminService } from "../../services/adminService";
import Skeleton from "../../components/common/Skeleton";

function Stat({
  icon: Icon,
  label,
  value,
  color,
}) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#334155] dark:bg-[#1E293B]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
            {label}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            {value}
          </h2>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalFoundations: 0,
    totalDonations: 0,
    totalRequests: 0,
  });

  const [donations, setDonations] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadDashboard =
      async () => {
        setLoading(true);

        try {
          const data =
            await adminService.dashboardStats();

          setStats(
            data?.stats || {
              totalUsers: 0,
              totalFoundations: 0,
              totalDonations: 0,
              totalRequests: 0,
            }
          );

          setDonations(
            data?.recentDonations ||
              []
          );
        } catch (error) {
          console.error(
            "Dashboard error:",
            error
          );

          setStats({
            totalUsers: 0,
            totalFoundations: 0,
            totalDonations: 0,
            totalRequests: 0,
          });

          setDonations([]);
        } finally {
          setLoading(false);
        }
      };

    loadDashboard();
  }, []);

  const trendData =
    useMemo(() => {
      return Array.from({
        length: 14,
      }).map((_, i) => {
        const day =
          new Date(
            Date.now() -
              (13 - i) *
                24 *
                60 *
                60 *
                1000
          );

        return {
          date:
            day.toLocaleDateString(
              undefined,
              {
                day: "numeric",
                month: "short",
              }
            ),

          donations:
            donations.filter(
              (
                donation
              ) =>
                new Date(
                  donation.createdAt
                ).toDateString() ===
                day.toDateString()
            ).length,
        };
      });
    }, [donations]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(
            (item) => (
              <Skeleton
                key={item}
                className="h-32 rounded-2xl"
              />
            )
          )}
        </div>

        <Skeleton className="h-96 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#111827] dark:text-white">
            Admin Dashboard
          </h1>

          <p className="mt-1 text-sm text-[#64748B] dark:text-[#94A3B8]">
            Monitor users,
            donations and
            platform activity.
          </p>
        </div>

        <div className="rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-3 dark:border-[#1E3A8A] dark:bg-[#172554]">
          <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#93C5FD]">
            <TrendingUp className="h-5 w-5" />

            <span className="font-medium">
              Platform is active
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          icon={Users}
          label="Total Users"
          value={
            stats.totalUsers
          }
          color="bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
        />

        <Stat
          icon={Building2}
          label="Foundations"
          value={
            stats.totalFoundations
          }
          color="bg-green-100 text-green-600 dark:bg-green-500/15 dark:text-green-400"
        />

        <Stat
          icon={Package}
          label="Donations"
          value={
            stats.totalDonations
          }
          color="bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400"
        />

        <Stat
          icon={Send}
          label="Requests"
          value={
            stats.totalRequests
          }
          color="bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400"
        />
      </div>

      {/* Trend */}

      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-[#111827] dark:text-white">
              Donation Trend
            </h3>

            <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
              Last 14 days
            </p>
          </div>

          <TrendingUp className="h-5 w-5 text-green-500" />
        </div>

        <div className="h-72">
          <ResponsiveContainer>
            <AreaChart
              data={trendData}
            >
              <defs>
                <linearGradient
                  id="gradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#2563EB"
                    stopOpacity={
                      0.4
                    }
                  />

                  <stop
                    offset="100%"
                    stopColor="#2563EB"
                    stopOpacity={
                      0
                    }
                  />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="4 4" />

              <XAxis dataKey="date" />

              <YAxis
                allowDecimals={
                  false
                }
              />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="donations"
                stroke="#2563EB"
                strokeWidth={3}
                fill="url(#gradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section */}

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Recent Donations */}

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm xl:col-span-2 dark:border-[#334155] dark:bg-[#1E293B]">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[#111827] dark:text-white">
              Recent Donations
            </h3>

            <Package className="h-5 w-5 text-blue-500" />
          </div>

          <div className="space-y-4">
            {donations.length ===
            0 ? (
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                No donations
                found.
              </p>
            ) : (
              donations
                .slice(0, 5)
                .map(
                  (
                    donation
                  ) => (
                    <div
                      key={
                        donation._id
                      }
                      className="flex items-center justify-between rounded-xl border border-[#E5E7EB] p-4 dark:border-[#334155]"
                    >
                      <div>
                        <p className="font-medium text-[#111827] dark:text-white">
                          {
                            donation.foodName
                          }
                        </p>

                        <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                          {new Date(
                            donation.createdAt
                          ).toLocaleDateString()}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          donation.status ===
                          "available"
                            ? "bg-green-100 text-green-700"
                            : donation.status ===
                              "requested"
                            ? "bg-yellow-100 text-yellow-700"
                            : donation.status ===
                              "accepted"
                            ? "bg-blue-100 text-blue-700"
                            : donation.status ===
                              "delivered"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {
                          donation.status
                        }
                      </span>
                    </div>
                  )
                )
            )}
          </div>
        </div>

        {/* Recent Activity */}

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
          <h3 className="mb-5 text-lg font-semibold text-[#111827] dark:text-white">
            Recent Activity
          </h3>

          <div className="space-y-5">
            <div className="flex gap-3">
              <div className="mt-2 h-2 w-2 rounded-full bg-green-500" />

              <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                {
                  stats.totalDonations
                }{" "}
                donations
                created.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="mt-2 h-2 w-2 rounded-full bg-blue-500" />

              <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                {
                  stats.totalRequests
                }{" "}
                requests
                received.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="mt-2 h-2 w-2 rounded-full bg-purple-500" />

              <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                {
                  stats.totalFoundations
                }{" "}
                foundations
                joined.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="mt-2 h-2 w-2 rounded-full bg-orange-500" />

              <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                {
                  stats.totalUsers
                }{" "}
                users
                registered.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}