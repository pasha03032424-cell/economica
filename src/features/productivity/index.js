import { Calculator as CalcIcon, GraduationCap, Percent, ArrowLeftRight, ListChecks, StickyNote, Timer } from "lucide-react";
import Calculator from "./Calculator.jsx";
import Gpa from "./Gpa.jsx";
import Percentage from "./Percentage.jsx";
import Converter from "./Converter.jsx";
import Todo from "./Todo.jsx";
import Notes from "./Notes.jsx";
import Pomodoro from "./Pomodoro.jsx";

// Daftar tools Tahap 3. Tambah tool baru cukup menambah satu objek di sini.
export const productivityTools = [
  { id: "kalkulator", name: "Kalkulator Ilmiah", icon: CalcIcon, desc: "Trigonometri, log, pangkat, kurung, riwayat", Component: Calculator },
  { id: "ipk", name: "Kalkulator IPK", icon: GraduationCap, desc: "Hitung IP dengan bobot nilai yang bisa diatur", Component: Gpa },
  { id: "persen", name: "Kalkulator Persentase", icon: Percent, desc: "Persen, diskon, kenaikan, penurunan", Component: Percentage },
  { id: "konversi", name: "Konverter Satuan", icon: ArrowLeftRight, desc: "8 kategori satuan, tukar dan salin", Component: Converter },
  { id: "todo", name: "To-Do List", icon: ListChecks, desc: "Kategori, prioritas, deadline, filter", Component: Todo },
  { id: "notes", name: "Notes", icon: StickyNote, desc: "Catatan dengan pin dan simpan otomatis", Component: Notes },
  { id: "pomodoro", name: "Pomodoro Timer", icon: Timer, desc: "Fokus, istirahat, sesi, notifikasi", Component: Pomodoro },
];
