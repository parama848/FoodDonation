import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#111827] dark:bg-[#0F172A] dark:text-[#F8FAFC]">
      <Navbar />
      <main className="min-h-[calc(100vh-4rem)]"><Outlet /></main>
      <Footer />
    </div>
  );
}