// Katalog ringan untuk Dashboard (favorit, pencarian, populer). Nama harus sama dengan nama tool di
// features/productivity/index.js dan features/documents/index.js. Komponen tool tetap dimuat lazy.
import { ArrowLeftRight, Bot, Calculator, Code2, FileImage, FileStack, Gamepad2, GraduationCap, Image, ImagePlus, Landmark, ListChecks, MessageSquareQuote, Percent, QrCode, ScanText, StickyNote, Timer, Type, Users } from "lucide-react";

export const catalog = [
  { path: "/productivity?tool=kalkulator", name: "Kalkulator Ilmiah", icon: Calculator, desc: "Trigonometri, log, pangkat, kurung, riwayat", cat: "Produktivitas" },
  { path: "/productivity?tool=ipk", name: "Kalkulator IPK", icon: GraduationCap, desc: "Hitung IP dengan bobot nilai yang bisa diatur", cat: "Produktivitas" },
  { path: "/productivity?tool=persen", name: "Kalkulator Persentase", icon: Percent, desc: "Persen, diskon, kenaikan, penurunan", cat: "Produktivitas" },
  { path: "/productivity?tool=konversi", name: "Konverter Satuan", icon: ArrowLeftRight, desc: "8 kategori satuan, tukar dan salin", cat: "Produktivitas" },
  { path: "/productivity?tool=todo", name: "To-Do List", icon: ListChecks, desc: "Kategori, prioritas, deadline, filter", cat: "Produktivitas" },
  { path: "/productivity?tool=notes", name: "Notes", icon: StickyNote, desc: "Catatan dengan pin dan simpan otomatis", cat: "Produktivitas" },
  { path: "/productivity?tool=pomodoro", name: "Pomodoro Timer", icon: Timer, desc: "Fokus, istirahat, sesi, notifikasi", cat: "Produktivitas" },
  { path: "/documents?tool=pdf", name: "PDF Tools", icon: FileStack, desc: "Gabungkan, pisahkan, dan ambil halaman PDF", cat: "PDF Tools" },
  { path: "/documents?tool=gambar", name: "Image Tools", icon: Image, desc: "Konversi, kompres, dan ubah ukuran gambar", cat: "Image Converter" },
  { path: "/documents?tool=qr", name: "QR Code Generator", icon: QrCode, desc: "Teks, URL, telepon, kontak; unduh PNG", cat: "Code Generator" },
  { path: "/documents?tool=teks", name: "Text Tools", icon: Type, desc: "Penghitung kata dan pengubah huruf", cat: "Teks" },
  { path: "/documents?tool=pdf-scanner", name: "PDF Scanner", icon: ScanText, desc: "Baca teks PDF, termasuk hasil scan (OCR), cari kata, unduh .txt", cat: "PDF Tools" },
  { path: "/documents?tool=gambar-ke-pdf", name: "Image to PDF", icon: ImagePlus, desc: "Gabungkan JPG, PNG, WEBP menjadi satu PDF", cat: "Image Converter" },
  { path: "/documents?tool=pdf-ke-gambar", name: "PDF to Image", icon: FileImage, desc: "Ubah halaman PDF menjadi PNG atau JPG, unduh ZIP", cat: "Image Converter" },
  { path: "/documents?tool=code-generator", name: "Code Generator", icon: Code2, desc: "Buat kode HTML, CSS, JavaScript, React untuk gambar", cat: "Code Generator" },
  { path: "/education", name: "Education", icon: GraduationCap, desc: "Pancasila, UUD 1945, kewarganegaraan", cat: "Belajar" },
  { path: "/quiz", name: "Quiz & Games", icon: Gamepad2, desc: "Kuis dengan skor dan pembahasan", cat: "Belajar" },
  { path: "/information", name: "Public Information", icon: Landmark, desc: "Tautan ke sumber resmi", cat: "Informasi" },
  { path: "/ai", name: "AI Assistant", icon: Bot, desc: "Chat asisten belajar", cat: "Informasi" },
  { path: "/community", name: "Community", icon: Users, desc: "Forum, postingan, komentar", cat: "Komunitas" },
  { path: "/review", name: "Review Center", icon: MessageSquareQuote, desc: "Ulasan anonim dan statistik rating", cat: "Komunitas" },
];

export const categories = [...new Set(catalog.map((c) => c.cat))];
export const byName = (name) => catalog.find((c) => c.name === name);
