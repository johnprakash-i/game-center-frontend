import {
  LayoutDashboard,
  LogOut,
  Gamepad2,
  Layers,
  SettingsIcon,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
    navigate("/");
  };

  const linkBase =
    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-semibold text-sm";
  const active = "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg";
  const normal = "hover:bg-emerald-50 text-slate-700 hover:text-emerald-700";

  return (
    <aside className="hidden md:flex md:flex-col w-72 bg-white/80 backdrop-blur-md border-r-2 border-slate-200 min-h-screen p-6 shadow-lg">
      <div className="flex items-center gap-3 mb-10 pb-6 border-b-2 border-slate-200">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
          <Gamepad2 className="text-white" size={24} />
        </div>
        <div>
          <h2 className="font-black text-lg text-slate-900">GameVerse</h2>
          <p className="text-xs text-slate-600 font-semibold">Admin Portal</p>
        </div>
      </div>

      <nav className="space-y-2 flex-1">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? active : normal}`
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/categories"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? active : normal}`
          }
        >
          <Layers size={20} />
          Categories
        </NavLink>
        
        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? active : normal}`
          }
        >
          <SettingsIcon size={20} />
          Slot Settings
        </NavLink>
      </nav>

      <button
        onClick={handleLogout}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-rose-50 text-rose-600 font-semibold transition-all duration-300 border-2 border-transparent hover:border-rose-300 mt-4"
      >
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
}