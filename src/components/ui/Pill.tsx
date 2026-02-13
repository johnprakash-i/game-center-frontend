export default function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 border-2 border-emerald-200 text-emerald-700 text-xs font-bold shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300 transform hover:scale-[1.05]">
      {children}
    </span>
  );
}