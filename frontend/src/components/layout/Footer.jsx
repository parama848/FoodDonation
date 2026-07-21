import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import Logo from "../common/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#0F172A]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-[#6B7280] dark:text-[#94A3B8]">
            Connecting surplus food with people who need it. Real-time donation matching for donors and foundations.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">Platform</h4>
          <ul className="mt-3 space-y-2 text-sm text-[#6B7280] dark:text-[#94A3B8]">
            <li><Link className="hover:text-[#111827] dark:hover:text-[#F8FAFC]" to="/">Home</Link></li>
            <li><Link className="hover:text-[#111827] dark:hover:text-[#F8FAFC]" to="/about">About</Link></li>
            <li><Link className="hover:text-[#111827] dark:hover:text-[#F8FAFC]" to="/contact">Contact</Link></li>
            <li><Link className="hover:text-[#111827] dark:hover:text-[#F8FAFC]" to="/register">Get started</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">Connect</h4>
          <div className="mt-3 flex items-center gap-3 text-[#6B7280] dark:text-[#94A3B8]">
            <a href="#" aria-label="Twitter" className="hover:text-[#111827] dark:hover:text-[#F8FAFC]"><Twitter className="h-4 w-4" /></a>
            <a href="#" aria-label="GitHub" className="hover:text-[#111827] dark:hover:text-[#F8FAFC]"><Github className="h-4 w-4" /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-[#111827] dark:hover:text-[#F8FAFC]"><Linkedin className="h-4 w-4" /></a>
            <a href="mailto:hello@foodbridge.app" aria-label="Email" className="hover:text-[#111827] dark:hover:text-[#F8FAFC]"><Mail className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#E5E7EB] py-5 text-center text-xs text-[#6B7280] dark:border-[#334155] dark:text-[#94A3B8]">
        © {new Date().getFullYear()} FoodBridge. All rights reserved.
      </div>
    </footer>
  );
}