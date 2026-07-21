import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <div className="font-display text-6xl font-bold text-[#2563EB]">404</div>
      <h1 className="mt-3 text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">Page not found</h1>
      <p className="mt-2 text-sm text-[#6B7280] dark:text-[#94A3B8]">The page you're looking for doesn't exist or was moved.</p>
      <Link to="/" className="mt-6 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]">Back home</Link>
    </section>
  );
}