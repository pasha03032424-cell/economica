import { FileStack, Image, QrCode, Type, ScanText, ImagePlus, FileImage, Code2 } from "lucide-react";
import PdfTools from "./PdfTools.jsx";
import ImageTools from "./ImageTools.jsx";
import QrTool from "./QrTool.jsx";
import TextTools from "./TextTools.jsx";
import PdfScanner from "./PdfScanner.jsx";
import ImageToPdf from "./ImageToPdf.jsx";
import PdfToImage from "./PdfToImage.jsx";
import CodeGenerator from "./CodeGenerator.jsx";

// Daftar tools Tahap 4. Semua diproses lokal di browser.
export const documentTools = [
  { id: "pdf", cat: "PDF Tools", name: "PDF Tools", icon: FileStack, desc: "Gabungkan, pisahkan, dan ambil halaman PDF", Component: PdfTools },
  { id: "gambar", cat: "Image Converter", name: "Image Tools", icon: Image, desc: "Konversi, kompres, dan ubah ukuran gambar", Component: ImageTools },
  { id: "qr", cat: "Code Generator", name: "QR Code Generator", icon: QrCode, desc: "Teks, URL, telepon, kontak; unduh PNG", Component: QrTool },
  { id: "teks", cat: "Teks", name: "Text Tools", icon: Type, desc: "Penghitung kata dan pengubah huruf", Component: TextTools },
  { id: "pdf-scanner", cat: "PDF Tools", name: "PDF Scanner", icon: ScanText, desc: "Baca teks PDF, termasuk hasil scan (OCR), cari kata, unduh .txt", Component: PdfScanner },
  { id: "gambar-ke-pdf", cat: "Image Converter", name: "Image to PDF", icon: ImagePlus, desc: "Gabungkan JPG, PNG, WEBP menjadi satu PDF", Component: ImageToPdf },
  { id: "pdf-ke-gambar", cat: "Image Converter", name: "PDF to Image", icon: FileImage, desc: "Ubah halaman PDF menjadi PNG atau JPG, unduh ZIP", Component: PdfToImage },
  { id: "code-generator", cat: "Code Generator", name: "Code Generator", icon: Code2, desc: "Buat kode HTML, CSS, JavaScript, React untuk gambar", Component: CodeGenerator },
];
