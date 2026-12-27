import { BookOpen, Library } from "lucide-react";
import Materi from "./Materi.jsx";
import Kamus from "./Kamus.jsx";

export const educationTools = [
  { id: "materi", name: "Materi Belajar", icon: BookOpen, desc: "Pancasila, sejarah, UUD 1945, kewarganegaraan", Component: Materi },
  { id: "kamus", name: "Kamus Istilah", icon: Library, desc: "Istilah penting beserta artinya", Component: Kamus },
];
