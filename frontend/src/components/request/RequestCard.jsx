import StatusBadge from "../donation/StatusBadge";
import { timeAgo } from "../../utils/formatters";

export default function RequestCard({
  request,
  actions,
}) {
  if (!request) return null;

  const foundation =
    request.foundation ||
    request.requester ||
    {};

  const donation =
    request.donation || {};

  const foundationName =
    foundation.organizationName ||
    foundation.name ||
    "Foundation";

  const foodName =
    donation.foodName || null;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition hover:shadow-md dark:border-[#334155] dark:bg-[#1E293B] sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1">
        {/* Header */}

        <div className="flex flex-wrap items-center gap-2">
          <h4
            className="truncate font-semibold text-[#111827] dark:text-[#F8FAFC]"
            title={foundationName}
          >
            {foundationName}
          </h4>

          <StatusBadge
            status={
              request.status ||
              "pending"
            }
          />
        </div>

        {/* Donation */}

        {foodName && (
          <p className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">
            Requesting{" "}
            <span className="font-medium text-[#111827] dark:text-[#F8FAFC]">
              {foodName}
            </span>
          </p>
        )}

        {/* Message */}

        {request.message?.trim() && (
          <blockquote className="mt-3 line-clamp-2 border-l-2 border-[#2563EB]/30 pl-3 text-sm italic text-[#6B7280] dark:text-[#94A3B8]">
            “{request.message}”
          </blockquote>
        )}

        {/* Time */}

        <p className="mt-3 text-xs text-[#94A3B8]">
          {request.createdAt
            ? timeAgo(
                request.createdAt
              )
            : "Just now"}
        </p>
      </div>

      {/* Actions */}

      {actions && (
        <div className="flex shrink-0 flex-wrap gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}