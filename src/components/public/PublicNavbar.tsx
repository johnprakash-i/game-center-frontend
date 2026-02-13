import { NavLink, useNavigate } from "react-router-dom";
import { Gamepad2, Ticket, Search, Shield } from "lucide-react";

export default function PublicNavbar() {
  const navigate = useNavigate();

  const link =
    "px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 hover:bg-emerald-50 text-slate-700";
  const active = "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 shadow-lg";

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b-2 border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 flex items-center justify-between gap-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
            <Gamepad2 className="text-white" size={24} />
          </div>
          <div className="leading-tight hidden sm:block">
            <p className="font-black text-lg text-slate-900 tracking-tight">Game Center</p>
            <p className="text-xs text-slate-600 font-semibold">Premium Gaming Hub</p>
          </div>
        </button>

        <nav className="flex items-center gap-2 md:gap-3">
          <NavLink 
            to="/book" 
            className={({ isActive }) => `${link} ${isActive ? active : ""} hidden sm:inline-flex items-center gap-2`}
          >
            <Ticket size={16} /> 
            <span className="hidden md:inline">Book Now</span>
            <span className="md:hidden">Book</span>
          </NavLink>

          <NavLink 
            to="/track" 
            className={({ isActive }) => `${link} ${isActive ? active : ""} hidden sm:inline-flex items-center gap-2`}
          >
            <Search size={16} /> 
            <span className="hidden md:inline">Track</span>
            <span className="md:hidden">Track</span>
          </NavLink>

          {/* Mobile Book Button */}
          <NavLink 
            to="/book"
            className={({ isActive }) => `sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 ${
              isActive 
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' 
                : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <Ticket size={18} />
          </NavLink>

          {/* Mobile Track Button */}
          <NavLink 
            to="/track"
            className={({ isActive }) => `sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 ${
              isActive 
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' 
                : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <Search size={18} />
          </NavLink>

          <NavLink
            to="/admin"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border-2 border-slate-300 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-[1.05] active:scale-[0.95]"
          >
            <Shield size={16} /> 
            <span className="hidden lg:inline">Admin</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}