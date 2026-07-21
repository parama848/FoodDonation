import { useEffect, useState } from "react";

import { adminService } from "../../services/adminService";

import Skeleton from "../../components/common/Skeleton";
import EmptyState from "../../components/common/EmptyState";

export default function AdminFoundations() {
  const [foundations, setFoundations] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const loadFoundations =
    async () => {
      try {
        const data =
          await adminService.getUsers();

        const users =
          data.users || [];

        const onlyFoundations =
          users.filter(
            (user) =>
              user.role ===
              "foundation"
          );

        setFoundations(
          onlyFoundations
        );
      } catch (error) {
        console.error(
          error
        );

        setFoundations([]);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadFoundations();
  }, []);

  if (loading) {
    return (
      <Skeleton className="h-64 rounded-2xl" />
    );
  }

  if (
    foundations.length === 0
  ) {
    return (
      <EmptyState title="No foundations found" />
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#1E293B]">
      {/* Header */}

      <div className="border-b border-[#E5E7EB] px-6 py-4 dark:border-[#334155]">
        <h2 className="text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">
          Registered Foundations
        </h2>

        <p className="mt-1 text-sm text-[#64748B] dark:text-[#94A3B8]">
          View all NGOs and
          foundations registered
          on FoodBridge.
        </p>
      </div>

      {/* Table */}

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#E5E7EB] text-sm dark:divide-[#334155]">
          <thead className="bg-[#F8FAFC] text-left text-xs uppercase tracking-wide text-[#6B7280] dark:bg-[#0F172A] dark:text-[#94A3B8]">
            <tr>
              <th className="px-4 py-3 font-medium">
                Foundation
              </th>

              <th className="px-4 py-3 font-medium">
                Email
              </th>

              <th className="px-4 py-3 font-medium">
                Phone
              </th>

              <th className="px-4 py-3 font-medium">
                People Served
              </th>

              <th className="px-4 py-3 font-medium">
                Vehicle
              </th>

              <th className="px-4 py-3 font-medium">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#334155]">
            {foundations.map(
              (
                foundation
              ) => (
                <tr
                  key={
                    foundation._id
                  }
                  className="transition hover:bg-[#F8FAFC] dark:hover:bg-[#111827]"
                >
                  <td className="px-4 py-4">
                    <div>
                      <p className="font-medium text-[#111827] dark:text-[#F8FAFC]">
                        {foundation.organizationName ||
                          foundation.name}
                      </p>

                      <p className="text-xs text-[#64748B]">
                        {
                          foundation.address
                        }
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-[#64748B]">
                    {
                      foundation.email
                    }
                  </td>

                  <td className="px-4 py-4 text-[#64748B]">
                    {foundation.phone ||
                      "-"}
                  </td>

                  <td className="px-4 py-4">
                    {foundation.peopleCount ||
                      0}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                        foundation.vehicleAvailable
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {foundation.vehicleAvailable
                        ? "Available"
                        : "Unavailable"}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className="inline-flex rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                      Active
                    </span>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}

      <div className="border-t border-[#E5E7EB] px-6 py-3 text-sm text-[#64748B] dark:border-[#334155] dark:text-[#94A3B8]">
        Total foundations:{" "}
        <span className="font-semibold">
          {
            foundations.length
          }
        </span>
      </div>
    </div>
  );
}