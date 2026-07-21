import { Link } from "react-router-dom";
import { Utensils } from "lucide-react";

export default function Logo({ to = "/" }) {
  return (
    <Link to={to} className="flex items-center gap-2 group">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm transition-transform group-hover:scale-105">
        <Utensils className="h-5 w-5" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
        FoodBridge
      </span>
    </Link>
  );
}