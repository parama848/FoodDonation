import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Logo from "../../components/common/Logo";

export default function Login() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPass, setShowPass] = useState(false);

  const onSubmit = async (data) => {
    try {
      const user = await login(data);
      toast.success(`Welcome back${user?.name ? ", " + user.name.split(" ")[0] : ""}!`);
      const from = location.state?.from?.pathname;
      if (from) return navigate(from, { replace: true });
      if (user?.role === "donor") navigate("/donor/dashboard");
      else if (user?.role === "foundation") navigate("/foundation/dashboard");
      else if (user?.role === "admin") navigate("/admin/dashboard");
      else navigate("/");
    } catch (err) {
      toast.error(err.displayMessage || "Login failed");
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-4 py-16">
      <div className="mb-8 flex justify-center"><Logo /></div>
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
        <h1 className="font-display text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">Welcome back</h1>
        <p className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">Sign in to continue to FoodBridge.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input type="email" {...register("email", { required: "Email is required" })} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#334155] dark:bg-[#0F172A]" />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-sm font-medium">Password</label>
              <button type="button" className="text-xs text-[#2563EB] hover:underline" onClick={() => toast("Password reset coming soon.")}>Forgot?</button>
            </div>
            <div className="relative">
              <input type={showPass ? "text" : "password"} {...register("password", { required: "Password is required" })} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 pr-10 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#334155] dark:bg-[#0F172A]" />
              <button type="button" onClick={() => setShowPass((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#6B7280]">
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
          </div>
          <button disabled={isSubmitting} className="w-full rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-60">
            {isSubmitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
          New here? <Link to="/register" className="font-medium text-[#2563EB] hover:underline">Create an account</Link>
        </p>
      </div>
    </section>
  );
}