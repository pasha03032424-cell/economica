// Simbol ECONOMICA: tiga simpul terhubung yang menanjak (ekonomi + konektivitas)
export default function Logo({ small = false }) {
  return (
    <span className="flex items-center gap-2.5 font-extrabold tracking-[0.04em]">
      <img
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        alt=""
        width="28"
        height="28"
        className="w-7 h-7 rounded-md ring-1 ring-white/20"
      />
      <span className={small ? "md:sr-only" : "text-white"}>ECONOMICA</span>
    </span>
  );
}