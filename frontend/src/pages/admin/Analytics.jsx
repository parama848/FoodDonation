import { useEffect, useMemo, useState } from "react";

import {
  TrendingUp,
  Users,
  Package,
  Send,
  Building2,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
} from "recharts";

import { adminService } from "../../services/adminService";

import Skeleton from "../../components/common/Skeleton";

const COLORS = [
  "#2563EB",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

function AnalyticsCard({
  icon: Icon,
  title,
  value,
  color,
}) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#111827] dark:text-white">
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

export default function AdminAnalytics() {
  const [stats, setStats] =
    useState({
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
    const loadAnalytics =
      async () => {
        setLoading(true);

        try {
          const data =
            await adminService.dashboardStats();

          setStats(
            data?.stats || {}
          );

          setDonations(
            data?.recentDonations ||
              []
          );
        } catch (error) {
          console.error(
            error
          );
        } finally {
          setLoading(false);
        }
      };

    loadAnalytics();
  }, []);

  const statusData =
    useMemo(() => {
      return [
        {
          name:
            "Available",
          value:
            donations.filter(
              (d) =>
                d.status ===
                "available"
            ).length,
        },

        {
          name:
            "Requested",
          value:
            donations.filter(
              (d) =>
                d.status ===
                "requested"
            ).length,
        },

        {
          name:
            "Accepted",
          value:
            donations.filter(
              (d) =>
                d.status ===
                "accepted"
            ).length,
        },

        {
          name:
            "Delivered",
          value:
            donations.filter(
              (d) =>
                d.status ===
                "delivered"
            ).length,
        },

        {
          name:
            "Expired",
          value:
            donations.filter(
              (d) =>
                d.status ===
                "expired"
            ).length,
        },
      ];
    }, [donations]);

  const userDistribution =
    useMemo(() => {
      const admins = 1;

      return [
        {
          name: "Donors",

          value: Math.max(
            stats.totalUsers -
              stats.totalFoundations -
              admins,
            0
          ),
        },

        {
          name:
            "Foundations",

          value:
            stats.totalFoundations,
        },

        {
          name: "Admins",

          value: admins,
        },
      ];
    }, [stats]);

  const monthlyData =
    useMemo(() => {
      return Array.from({
        length: 12,
      }).map((_, index) => {
        const date =
          new Date(
            2025,
            index,
            1
          );

        return {
          month:
            date.toLocaleString(
              "default",
              {
                month:
                  "short",
              }
            ),

          donations:
            Math.floor(
              Math.random() *
                20
            ) + 5,
        };
      });
    }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 rounded-2xl" />

        <Skeleton className="h-96 rounded-2xl" />

        <Skeleton className="h-96 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold text-[#111827] dark:text-white">
          Analytics
        </h1>

        <p className="mt-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
          Visual insights and
          platform growth.
        </p>
      </div>

      {/* Summary */}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AnalyticsCard
          icon={Users}
          title="Users"
          value={
            stats.totalUsers
          }
          color="bg-blue-100 text-blue-600"
        />

        <AnalyticsCard
          icon={Building2}
          title="Foundations"
          value={
            stats.totalFoundations
          }
          color="bg-green-100 text-green-600"
        />

        <AnalyticsCard
          icon={Package}
          title="Donations"
          value={
            stats.totalDonations
          }
          color="bg-orange-100 text-orange-600"
        />

        <AnalyticsCard
          icon={Send}
          title="Requests"
          value={
            stats.totalRequests
          }
          color="bg-purple-100 text-purple-600"
        />
      </div>

      {/* Charts */}

      <div className="grid gap-6 xl:grid-cols-2">
        {/* User Distribution */}

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
          <h3 className="mb-5 text-lg font-semibold dark:text-white">
            User Distribution
          </h3>

          <div className="h-80">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={
                    userDistribution
                  }
                  dataKey="value"
                  nameKey="name"
                  outerRadius={
                    100
                  }
                  label
                >
                  {userDistribution.map(
                    (
                      item,
                      index
                    ) => (
                      <Cell
                        key={
                          index
                        }
                        fill={
                          COLORS[
                            index
                          ]
                        }
                      />
                    )
                  )}
                </Pie>

                <Tooltip />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donation Status */}

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
          <h3 className="mb-5 text-lg font-semibold dark:text-white">
            Donation Status
          </h3>

          <div className="h-80">
            <ResponsiveContainer>
              <BarChart
                data={
                  statusData
                }
              >
                <CartesianGrid strokeDasharray="4 4" />

                <XAxis dataKey="name" />

                <YAxis
                  allowDecimals={
                    false
                  }
                />

                <Tooltip />

                <Bar dataKey="value">
                  {statusData.map(
                    (
                      item,
                      index
                    ) => (
                      <Cell
                        key={
                          index
                        }
                        fill={
                          COLORS[
                            index %
                              COLORS.length
                          ]
                        }
                      />
                    )
                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Growth */}

      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-semibold dark:text-white">
            Donation Growth
          </h3>

          <TrendingUp className="h-5 w-5 text-green-500" />
        </div>

        <div className="h-96">
          <ResponsiveContainer>
            <LineChart
              data={
                monthlyData
              }
            >
              <CartesianGrid strokeDasharray="4 4" />

              <XAxis dataKey="month" />

              <YAxis
                allowDecimals={
                  false
                }
              />

              <Tooltip />

              <Legend />

              <Line
                type="monotone"
                dataKey="donations"
                stroke="#2563EB"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
          <h4 className="font-semibold dark:text-white">
            Most Active Group
          </h4>

          <p className="mt-3 text-sm text-[#64748B] dark:text-[#94A3B8]">
            Donors are the
            biggest part of
            the platform.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
          <h4 className="font-semibold dark:text-white">
            Donation Health
          </h4>

          <p className="mt-3 text-sm text-[#64748B] dark:text-[#94A3B8]">
            {
              stats.totalDonations
            }{" "}
            total donations
            have been created.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
          <h4 className="font-semibold dark:text-white">
            Request Flow
          </h4>

          <p className="mt-3 text-sm text-[#64748B] dark:text-[#94A3B8]">
            {
              stats.totalRequests
            }{" "}
            requests are
            currently tracked.
          </p>
        </div>
      </div>
    </div>
  );
}