import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-3xl font-bold">Halaman tidak ditemukan</h1>
      <Link to="/" className="inline-block mt-4 px-4 py-2 rounded-xl bg-biru text-white">Kembali ke Dashboard</Link>
    </div>
  );
}
