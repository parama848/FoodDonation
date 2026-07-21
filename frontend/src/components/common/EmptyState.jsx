import { Inbox } from "lucide-react";
export default function EmptyState({ title = "Nothing here yet", description, icon: Icon = Inbox, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white p-12 text-center dark:border-[#334155] dark:bg-[#1E293B]">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F5F9] text-[#6B7280] dark:bg-[#0F172A] dark:text-[#94A3B8]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-[#6B7280] dark:text-[#94A3B8]">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}