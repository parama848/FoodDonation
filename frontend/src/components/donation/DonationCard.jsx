import { Link } from "react-router-dom";
import {
  MapPin,
  Users,
  Clock,
  Utensils,
} from "lucide-react";

import StatusBadge from "./StatusBadge";
import { timeAgo } from "../../utils/formatters";

export default function DonationCard({
  donation,
  to,
}) {
  const link =
    to ||
    `/donor/donations/${
      donation._id ||
      donation.id
    }`;

  return (
    <Link
      to={link}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-[#334155] dark:bg-[#1E293B]"
    >
      {/* Image Section */}

      <div className="relative h-40 w-full overflow-hidden bg-[#F1F5F9] dark:bg-[#0F172A]">
        {donation.image?.url ? (
          <img
            src={donation.image.url}
            alt={
              donation.foodName
            }
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#94A3B8]">
            <Utensils className="h-8 w-8" />
          </div>
        )}

        <div className="absolute left-3 top-3">
          <StatusBadge
            status={
              donation.status
            }
          />
        </div>
      </div>

      {/* Content Section */}

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">
            {donation.foodName}
          </h3>

          <span className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
            {timeAgo(
              donation.createdAt
            )}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-sm text-[#6B7280] dark:text-[#94A3B8]">
          {donation.description ||
            "No description"}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            Serves{" "}
            {donation.servesPeople ||
              "—"}
          </span>

          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {donation.foodType ||
              "—"}
          </span>

          <span className="col-span-2 inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5" />
            {donation.address ||
              "Location unavailable"}
          </span>
        </div>
      </div>
    </Link>
  );
}