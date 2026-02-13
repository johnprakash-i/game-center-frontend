import { Menu, Activity } from "lucide-react";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b-2 border-slate-200 px-4 sm:px-6 py-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 rounded-xl hover:bg-emerald-50 transition-colors">
          <Menu className="text-slate-700" size={22} />
        </button>
        <h1 className="font-black text-lg sm:text-xl text-slate-900">Admin Dashboard</h1>
      </div>

      <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-700 bg-gradient-to-r from-emerald-100 to-teal-100 px-4 py-2 rounded-full border-2 border-emerald-200 shadow-sm">
        <Activity size={16} className="animate-pulse" />
        <span className="hidden sm:inline">Live Stats</span>
        <span className="sm:hidden">Live</span>
      </div>
    </header>
  );
}