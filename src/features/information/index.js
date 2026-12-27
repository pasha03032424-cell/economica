import { Search, Link2, BarChart3 } from "lucide-react";
import InfoSearch from "./InfoSearch.jsx";
import Sumber from "./Sumber.jsx";
import InfoStats from "./InfoStats.jsx";

export const informationTools = [
  { id: "cari", name: "Pusat Informasi", icon: Search, desc: "Cari dan filter informasi publik", Component: InfoSearch },
  { id: "sumber", name: "Sumber Resmi", icon: Link2, desc: "Tautan situs resmi pemerintah", Component: Sumber },
  { id: "statistik", name: "Statistik Informasi", icon: BarChart3, desc: "Ringkasan dan grafik informasi", Component: InfoStats },
];
