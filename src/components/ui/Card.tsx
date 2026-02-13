export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 border-2 border-slate-200 hover:shadow-xl transition-shadow duration-300">
      {children}
    </div>
  );
}