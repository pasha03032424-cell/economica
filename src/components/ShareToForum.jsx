import { Link } from "react-router-dom";
import { MessagesSquare } from "lucide-react";

// Tautan ke Forum dengan formulir postingan yang sudah terisi (dipakai di banyak halaman)
export default function ShareToForum({ title, body = "", cat = "Diskusi Umum", label = "Diskusikan di Forum" }) {
  const qs = new URLSearchParams({ new: "1", cat, title, body });
  return (
    <Link to={`/community?${qs}`} className="inline-flex items-center gap-1 text-sm text-biru hover:underline">
      <MessagesSquare size={14} />{label}
    </Link>
  );
}
