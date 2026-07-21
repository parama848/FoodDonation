import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { authService } from "../../services/authService";
import { initials } from "../../utils/formatters";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  useEffect(() => {
    if (user) reset({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      address: user.address || "",
      organizationName: user.organizationName || "",
      peopleCount: user.peopleCount || "",
    });
  }, [user, reset]);

  const onSubmit = async (values) => {
    try {
      const data = await authService.updateProfile(values);
      const u = data?.user || data;
      if (u) updateUser(u);
      toast.success("Profile updated");
    } catch (err) { toast.error(err.displayMessage || "Update failed"); }
  };

  const cls = "w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]";

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B]">
        {user?.profileImage?.url ? (
  <img
    src={user.profileImage.url}
    className="h-16 w-16 rounded-full object-cover"
    alt="Profile"
  />
) : (
  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB] text-lg font-bold text-white">
    {initials(
      user?.name ||
      user?.organizationName ||
      "U"
    )}
  </div>
)}
        <div>
          <div className="text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">{user?.name || user?.organizationName}</div>
          <div className="text-sm text-[#6B7280] dark:text-[#94A3B8] capitalize">{user?.role}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B] sm:grid-cols-2">
        <div className="sm:col-span-2"><label className="mb-1 block text-sm font-medium">Name</label><input {...register("name")} className={cls} /></div>
        {user?.role === "foundation" && <>
          <div><label className="mb-1 block text-sm font-medium">Organization</label><input {...register("organizationName")} className={cls} /></div>
          <div><label className="mb-1 block text-sm font-medium">People served</label><input type="number" {...register("peopleCount", { valueAsNumber: true })} className={cls} /></div>
        </>}
        <div><label className="mb-1 block text-sm font-medium">Email</label><input type="email" {...register("email")} className={cls} disabled /></div>
        <div><label className="mb-1 block text-sm font-medium">Phone</label><input {...register("phone")} className={cls} /></div>
        <div className="sm:col-span-2"><label className="mb-1 block text-sm font-medium">Address</label><input {...register("address")} className={cls} /></div>
        <div className="sm:col-span-2 flex justify-end">
          <button disabled={isSubmitting} className="rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60">
            {isSubmitting ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}