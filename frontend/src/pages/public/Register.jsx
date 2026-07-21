import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Utensils, Building2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Logo from "../../components/common/Logo";

export default function Register() {
  const [role, setRole] = useState("donor");
  const { register: reg, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { register } = useAuth();
  const navigate = useNavigate();

  const useMyLocation = (setValue) => () => {
    if (!navigator.geolocation) return toast.error("Geolocation not available");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        document.querySelector('input[name="latitude"]').value = pos.coords.latitude.toFixed(6);
        document.querySelector('input[name="longitude"]').value = pos.coords.longitude.toFixed(6);
        toast.success("Location captured");
      },
      () => toast.error("Unable to fetch location"),
    );
  };

  const onSubmit = async (data) => {
    try {
      const payload = { ...data, role };
      const user = await register(payload);
      toast.success("Account created!");
      if (user?.role === "donor") navigate("/donor/dashboard");
      else if (user?.role === "foundation") navigate("/foundation/dashboard");
      else navigate("/login");
    } catch (err) {
      toast.error(err.displayMessage || "Registration failed");
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl flex-col justify-center px-4 py-16">
      <div className="mb-8 flex justify-center"><Logo /></div>
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
        <h1 className="font-display text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">Create your account</h1>
        <p className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">Choose your role and tell us a bit about you.</p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {[
            { key: "donor", label: "Donor", desc: "Restaurant / hotel / individual", icon: Utensils },
            { key: "foundation", label: "Foundation", desc: "NGO / shelter / home", icon: Building2 },
          ].map((r) => (
            <button key={r.key} type="button" onClick={() => setRole(r.key)} className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${role === r.key ? "border-[#2563EB] bg-[#EFF6FF] dark:bg-[#3B82F6]/10" : "border-[#E5E7EB] hover:border-[#94A3B8] dark:border-[#334155]"}`}>
              <r.icon className={`h-5 w-5 ${role === r.key ? "text-[#2563EB]" : "text-[#6B7280]"}`} />
              <span className="mt-2 font-semibold text-[#111827] dark:text-[#F8FAFC]">{r.label}</span>
              <span className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{r.desc}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Full name</label>
            <input {...reg("name", { required: "Name is required" })} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]" />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
          </div>
          {role === "foundation" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-medium">Organization</label>
                <input {...reg("organizationName", { required: "Required" })} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]" />
                {errors.organizationName && <p className="mt-1 text-xs text-red-500">{errors.organizationName.message}</p>}
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">People served</label>
                <input type="number" min="1" {...reg("peopleCount", { required: "Required", valueAsNumber: true })} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]" />
                {errors.peopleCount && <p className="mt-1 text-xs text-red-500">{errors.peopleCount.message}</p>}
              </div>
            </>
          )}
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input type="email" {...reg("email", { required: "Email required" })} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]" />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Phone</label>
            <input {...reg("phone", { required: "Phone required" })} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]" />
            {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input type="password" {...reg("password", { required: "Password required", minLength: { value: 6, message: "Min 6 chars" } })} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]" />
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Address</label>
            <input {...reg("address", { required: "Address required" })} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]" />
            {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Latitude</label>
            <input step="any" type="number" {...reg("latitude", { valueAsNumber: true })} name="latitude" className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Longitude</label>
            <input step="any" type="number" {...reg("longitude", { valueAsNumber: true })} name="longitude" className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]" />
          </div>
          <div className="sm:col-span-2">
            <button type="button" onClick={useMyLocation()} className="text-xs font-medium text-[#2563EB] hover:underline">
              Use my current location
            </button>
          </div>
          <div className="sm:col-span-2">
            <button disabled={isSubmitting} className="w-full rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60">
              {isSubmitting ? "Creating account…" : "Create account"}
            </button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
          Already have an account? <Link to="/login" className="font-medium text-[#2563EB] hover:underline">Sign in</Link>
        </p>
      </div>
    </section>
  );
}