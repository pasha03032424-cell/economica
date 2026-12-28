import { lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
const About = lazy(() => import("./pages/About.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Productivity = lazy(() => import("./pages/Productivity.jsx"));
const AllTools = lazy(() => import("./pages/AllTools.jsx"));
const Documents = lazy(() => import("./pages/Documents.jsx"));
const Education = lazy(() => import("./pages/Education.jsx"));
const Quiz = lazy(() => import("./pages/Quiz.jsx"));
const BedahBerita = lazy(() => import("./pages/BedahBerita.jsx"));
const Information = lazy(() => import("./pages/Information.jsx"));
const Ai = lazy(() => import("./pages/Ai.jsx"));
const Community = lazy(() => import("./pages/Community.jsx"));
const Market = lazy(() => import("./pages/Market.jsx"));
const Review = lazy(() => import("./pages/Review.jsx"));
const SejarahIndonesia = lazy(() => import("./pages/SejarahIndonesia.jsx"));
import NotFound from "./pages/NotFound.jsx";
import StagePage from "./components/StagePage.jsx";
import { pages } from "./utils/navigation.js";

// Halaman yang sudah dibuat. Tambahkan di sini setiap tahap selesai.
const built = {
  "/dashboard": <Dashboard />,
  "/productivity": <Productivity />,
  "/tools": <AllTools />,
  "/documents": <Documents />,
  "/education": <Education />,
  "/quiz": <Quiz />,
  "/bedah-berita": <BedahBerita />,
  "/information": <Information />,
  "/ai": <Ai />,
  "/community": <Community />,
  "/review": <Review />,
  "/market": <Market />,
  "/sejarah-indonesia": <SejarahIndonesia />,
  "/about": <About />,
  "/contact": <Contact />,
};

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {pages.map((p) => (
          <Route key={p.path} path={p.path} element={built[p.path] ?? <StagePage page={p} />} />
        ))}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        {["/login", "/register", "/profile", "/admin"].map((p) => (
          <Route key={p} path={p} element={<Navigate to="/dashboard" replace />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}