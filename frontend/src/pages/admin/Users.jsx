import { useEffect, useMemo, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import { adminService } from "../../services/adminService";

import Skeleton from "../../components/common/Skeleton";
import EmptyState from "../../components/common/EmptyState";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      const data = await adminService.getUsers();

      setUsers(
        Array.isArray(data)
          ? data
          : data?.users || []
      );
    } catch (error) {
      console.error(error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const verifyFoundation = async (id) => {
    try {
      await adminService.verifyFoundation(id);

      toast.success(
        "Foundation verified successfully"
      );

      loadUsers();
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Verification failed"
      );
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm(
      "Delete this user?"
    );

    if (!ok) return;

    try {
      await adminService.deleteUser(id);

      toast.success(
        "User deleted successfully"
      );

      loadUsers();
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.name
          ?.toLowerCase()
          .includes(
            query.toLowerCase()
          ) ||
        user.email
          ?.toLowerCase()
          .includes(
            query.toLowerCase()
          )
    );
  }, [users, query]);

  if (loading) {
    return (
      <Skeleton className="h-64 rounded-2xl" />
    );
  }

  if (filteredUsers.length === 0) {
    return (
      <EmptyState title="No users found" />
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />

        <input
          type="text"
          placeholder="Search users..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          className="w-full rounded-lg border border-[#E5E7EB] bg-white py-2 pl-9 pr-3 text-sm dark:border-[#334155] dark:bg-[#1E293B]"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E5E7EB] text-sm dark:divide-[#334155]">
            <thead className="bg-[#F8FAFC] text-left text-xs uppercase tracking-wide text-[#6B7280] dark:bg-[#0F172A] dark:text-[#94A3B8]">
              <tr>
                <th className="px-4 py-3 font-medium">
                  Name
                </th>

                <th className="px-4 py-3 font-medium">
                  Email
                </th>

                <th className="px-4 py-3 font-medium">
                  Role
                </th>

                <th className="px-4 py-3 font-medium">
                  Status
                </th>

                <th className="px-4 py-3 font-medium text-right">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#334155]">
              {filteredUsers.map(
                (user) => (
                  <tr key={user._id}>
                    <td className="px-4 py-3 font-medium">
                      {user.organizationName ||
                        user.name}
                    </td>

                    <td className="px-4 py-3 text-[#64748B]">
                      {user.email}
                    </td>

                    <td className="px-4 py-3 capitalize">
                      {user.role}
                    </td>

                    <td className="px-4 py-3">
                      {user.role ===
                      "foundation" ? (
                        <span
                          className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                            user.isVerified
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {user.isVerified
                            ? "Verified"
                            : "Pending"}
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                          Active
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        {user.role ===
                          "foundation" &&
                          !user.isVerified && (
                            <button
                              onClick={() =>
                                verifyFoundation(
                                  user._id
                                )
                              }
                              className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700"
                            >
                              Verify
                            </button>
                          )}

                        <button
                          onClick={() =>
                            handleDelete(
                              user._id
                            )
                          }
                          className="rounded-lg p-2 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}