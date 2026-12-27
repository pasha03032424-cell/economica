import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { trackView } from "../services/analytics.js";

// Mencatat kunjungan hanya saat path berubah (bukan setiap render).
export default function usePageTracking() {
  const { pathname } = useLocation();
  const last = useRef(null);
  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    trackView(pathname);
  }, [pathname]);
}
