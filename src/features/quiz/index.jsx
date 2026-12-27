import { Flag, History, Shapes, Globe, Brain, Sigma, Trophy } from "lucide-react";
import { quizzes } from "./data.js";
import QuizRunner from "./QuizRunner.jsx";
import Riwayat from "./Riwayat.jsx";

const icons = { pancasila: Flag, sejarah: History, lambang: Shapes, umum: Globe, logika: Brain, matematika: Sigma };

// Satu tool per kuis, ditambah halaman riwayat skor
export const quizTools = [
  ...quizzes.map((q) => ({ id: q.id, name: q.name, icon: icons[q.id], desc: q.desc, Component: () => <QuizRunner key={q.id} quiz={q} /> })),
  { id: "riwayat", name: "Riwayat Skor", icon: Trophy, desc: "Skor terbaik dan riwayat kuis", Component: Riwayat },
];
