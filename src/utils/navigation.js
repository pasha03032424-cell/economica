import { LayoutDashboard, Wrench, Calculator, FileText, GraduationCap, Gamepad2, Landmark, Bot, Users, Info, Mail, ScanText, ImagePlus, FileImage, Code2, MessageSquareQuote, TrendingUp, Newspaper, History } from "lucide-react";

// Daftar semua halaman. "stage" = tahap pengerjaan.
// Halaman dengan stage > CURRENT_STAGE menampilkan status "sedang dibangun".
// "keywords" dipakai pencarian global.
export const CURRENT_STAGE = 8;

export const pages = [
  { path: "/dashboard", name: "Dashboard", icon: LayoutDashboard, stage: 2, group: "Utama", desc: "Beranda: favorit, terakhir dipakai, statistik", keywords: "beranda home awal statistik grafik favorit" },
  { path: "/tools", name: "All Tools", icon: Wrench, stage: 3, group: "Utama", desc: "Semua tools dalam satu daftar", keywords: "semua alat" },
  { path: "/productivity", name: "Productivity", icon: Calculator, stage: 3, group: "Tools", desc: "Kalkulator, IPK, to-do, notes, pomodoro", keywords: "kalkulator ilmiah ipk persentase diskon konversi satuan todo notes catatan pomodoro timer" },
  { path: "/documents", name: "Document Tools", icon: FileText, stage: 4, group: "Tools", desc: "PDF, gambar, QR, teks", keywords: "ocr scanner pdf scanner image to pdf pdf to image code generator kode html css react kompres gabung pisah merge split jpg png gambar qr code word counter huruf" },
  { path: "/education", name: "Education", icon: GraduationCap, stage: 5, group: "Belajar", desc: "Pancasila, UUD 1945, kewarganegaraan", keywords: "pancasila sila sejarah uud 1945 kewarganegaraan kamus materi rangkuman" },
  { path: "/quiz", name: "Quiz & Games", icon: Gamepad2, stage: 5, group: "Belajar", desc: "Kuis dengan skor dan pembahasan", keywords: "kuis pancasila sejarah lambang logika matematika skor" },
  { path: "/bedah-berita", name: "Bedah Berita & Sila", icon: Newspaper, stage: 8, group: "Belajar", desc: "Bedah kasus berita, pelanggaran sila, dan zona abu-abu", keywords: "berita sila pancasila kasus paradoks zona abu analisis kritis" },
  { path: "/sejarah-indonesia", name: "Jejak Sejarah & Ekonomi", icon: History, stage: 8, group: "Belajar", desc: "Perjalanan bangsa, ekonomi, pembangunan, dan era presiden RI (1945–2026)", keywords: "sejarah indonesia presiden soekarno soeharto habibie gus dur megawati sby jokowi prabowo ekonomi apbn pdb inflasi kurs krisis pembangunan" },
  { path: "/information", name: "Public Information", icon: Landmark, stage: 6, group: "Informasi", desc: "Tautan ke sumber resmi", keywords: "cpns casn beasiswa pendidikan kampus pelayanan publik peraturan" },
  { path: "/market", name: "Market Harian", icon: TrendingUp, stage: 8, group: "Informasi", desc: "Kripto, emas, dan kurs USD/IDR", keywords: "bitcoin crypto emas dolar rupiah kurs harga pasar" },
  { path: "/ai", name: "AI Assistant", icon: Bot, stage: 6, group: "Informasi", desc: "Chat asisten belajar", keywords: "ai chat asisten tanya" },
  { path: "/community", name: "Community", icon: Users, stage: 7, group: "Komunitas", desc: "Forum, postingan, komentar", keywords: "forum diskusi postingan komentar like sosial relawan gotong royong bullying" },
  { path: "/review", name: "Review Center", icon: MessageSquareQuote, stage: 8, group: "Komunitas", desc: "Ulasan anonim dan statistik rating", keywords: "review ulasan rating bintang anonim penilaian masukan feedback" },
  { path: "/about", name: "About Us", icon: Info, stage: 1, group: "Lainnya", desc: "Tentang platform ini", keywords: "tentang" },
  { path: "/contact", name: "Contact", icon: Mail, stage: 1, group: "Lainnya", desc: "Hubungi pengembang", keywords: "kontak email" },
];

// Pintasan ke tool tertentu (hanya data ringan, komponennya dimuat saat halaman dibuka)
const toolLinks = [
  { path: "/documents?tool=pdf-scanner", name: "PDF Scanner", icon: ScanText, desc: "PDF Tools · baca teks dan OCR", keywords: "ocr scan pdf teks cari" },
  { path: "/documents?tool=gambar-ke-pdf", name: "Image to PDF", icon: ImagePlus, desc: "Image Converter · gambar menjadi PDF", keywords: "jpg png webp gabung gambar pdf" },
  { path: "/documents?tool=pdf-ke-gambar", name: "PDF to Image", icon: FileImage, desc: "Image Converter · PDF menjadi gambar", keywords: "png jpg zip halaman pdf" },
  { path: "/documents?tool=code-generator", name: "Code Generator", icon: Code2, desc: "Kode HTML, CSS, React untuk gambar", keywords: "kode html css javascript react img background gambar" },
];

// Mencari halaman dan tool berdasarkan nama, deskripsi, dan kata kunci
export function searchPages(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return [...pages, ...toolLinks].filter((p) => `${p.name} ${p.desc} ${p.keywords}`.toLowerCase().includes(q));
}