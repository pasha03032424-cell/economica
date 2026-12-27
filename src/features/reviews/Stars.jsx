import { Star } from "lucide-react";

// Bintang tampilan (mendukung nilai desimal, mis. 4.3)
export default function Stars({ value = 0, size = 16, className = "" }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} role="img" aria-label={`${value} dari 5 bintang`}>
      {[1, 2, 3, 4, 5].map((n) => {
        const fill = Math.max(0, Math.min(1, value - n + 1));
        return (
          <span key={n} className="relative inline-block" style={{ width: size, height: size }}>
            <Star size={size} className="absolute inset-0 opacity-30" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}><Star size={size} fill="currentColor" /></span>
          </span>
        );
      })}
    </span>
  );
}
