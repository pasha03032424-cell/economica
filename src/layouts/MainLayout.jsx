import { Suspense, useCallback, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import Footer from "../components/Footer.jsx";
import useLocalStorage from "../hooks/useLocalStorage.js";
import usePageTracking from "../hooks/usePageTracking.js";

export default function MainLayout() {
  const [collapsed, setCollapsed] = useLocalStorage("pg-sidebar", false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  usePageTracking();
  const closeMenu = useCallback(() => setMobileOpen(false), []);

  return (
    <div className="min-h-screen flex bg-slate-50 text-navy dark:bg-[#0d1628] dark:text-slate-100">
      <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onClose={closeMenu} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar onToggleCollapse={() => setCollapsed(!collapsed)} onOpenMobile={() => setMobileOpen(true)} />
        {/* key=pathname memicu animasi setiap pindah halaman */}
        <main key={pathname} className="page-enter flex-1 w-full max-w-6xl mx-auto px-4 py-8"><Suspense fallback={<p role="status" className="py-16 text-center text-slate-500">Memuat ECONOMICA…</p>}><Outlet /></Suspense></main>
        <Footer />
      </div>
    </div>
  );
}
