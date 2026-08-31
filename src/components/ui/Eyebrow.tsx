export default function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-[var(--color-gold)]" />
      <span
        className={`text-[11px] uppercase tracking-widest-xl font-medium ${
          light ? "text-ivory/80" : "text-[var(--color-gold)]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
