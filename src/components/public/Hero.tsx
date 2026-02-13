import { Sparkles, Ticket, Search, Zap, Trophy, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Pill from "../ui/Pill";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="pt-8 md:pt-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Pill>High-end PCs</Pill>
            <Pill>PlayStation 5</Pill>
            <Pill>VR Gaming</Pill>
            <Pill>Racing Rigs</Pill>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight">
            Book Your Epic{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-600">
              Gaming Session
            </span>{" "}
            in Seconds
          </h1>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Choose your perfect gaming setup, pick an available time slot, and get instant confirmation with a tracking ID. It's that simple!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={() => navigate("/book")}
              className="group inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-xl shadow-emerald-200 hover:shadow-2xl transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Ticket size={20} />
              Book Now
              <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
            </button>

            <button
              onClick={() => navigate("/track")}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-slate-300 bg-white text-slate-700 font-bold text-lg hover:border-emerald-400 hover:bg-emerald-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Search size={20} />
              Track Booking
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <Zap size={18} className="text-emerald-500" />
              Instant Booking
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <Trophy size={18} className="text-emerald-500" />
              Live Availability
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <Target size={18} className="text-emerald-500" />
              Premium Setups
            </div>
          </div>
        </div>

        {/* Visual panel */}
        <div className="relative">
          <div className="rounded-2xl border-2 border-emerald-200 bg-white shadow-2xl shadow-emerald-100 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <p className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Featured Experience</p>
              </div>
              <p className="text-2xl font-black text-slate-900 mt-1">
                Ultimate Gaming Arena ⚡
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-100 hover:border-emerald-300 transition-all duration-300 transform hover:scale-[1.05]">
                  <p className="text-sm font-bold text-slate-900">Ultra Smooth</p>
                  <p className="text-xs text-slate-600 mt-1 font-medium">60/120 min slots</p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-teal-50 to-white border-2 border-teal-100 hover:border-teal-300 transition-all duration-300 transform hover:scale-[1.05]">
                  <p className="text-sm font-bold text-slate-900">Live Status</p>
                  <p className="text-xs text-slate-600 mt-1 font-medium">Real-time updates</p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-100 hover:border-emerald-300 transition-all duration-300 transform hover:scale-[1.05]">
                  <p className="text-sm font-bold text-slate-900">Quick Booking</p>
                  <p className="text-xs text-slate-600 mt-1 font-medium">No login required</p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-teal-50 to-white border-2 border-teal-100 hover:border-teal-300 transition-all duration-300 transform hover:scale-[1.05]">
                  <p className="text-sm font-bold text-slate-900">Track ID</p>
                  <p className="text-xs text-slate-600 mt-1 font-medium">GC-XXXXXX format</p>
                </div>
              </div>
            </div>

            <div className="h-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500 animate-gradient" />
          </div>

          {/* Decorative elements */}
          <div className="absolute -z-10 -top-8 -right-8 w-48 h-48 rounded-full bg-emerald-200 blur-3xl opacity-50" />
          <div className="absolute -z-10 -bottom-10 -left-10 w-56 h-56 rounded-full bg-teal-200 blur-3xl opacity-50" />
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
}