import { useState } from "react";
import toast from "react-hot-toast";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e) => {
    e.preventDefault();
    toast.success("Message received — we'll be in touch shortly.");
    setForm({ name: "", email: "", message: "" });
  };
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">Get in touch</h1>
          <p className="mt-3 text-[#6B7280] dark:text-[#94A3B8]">Questions, partnerships, or press — we typically reply within a day.</p>
          <ul className="mt-8 space-y-4 text-sm text-[#6B7280] dark:text-[#94A3B8]">
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#2563EB]" /> hello@foodbridge.app</li>
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#2563EB]" /> +91 98765 43210</li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#2563EB]" /> Bengaluru, India</li>
          </ul>
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B]">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#334155] dark:bg-[#0F172A]" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#334155] dark:bg-[#0F172A]" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Message</label>
            <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5} className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#334155] dark:bg-[#0F172A]" />
          </div>
          <button className="w-full rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]">Send message</button>
        </form>
      </div>
    </section>
  );
}