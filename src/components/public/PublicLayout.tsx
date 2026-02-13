import PublicNavbar from "./PublicNavbar";
import { Heart } from "lucide-react";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/30">
      <PublicNavbar />
      <main className="px-4 sm:px-6 md:px-8 pb-12">{children}</main>
      
      <footer className="mt-16 border-t-2 border-slate-200 bg-white/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
          <div className="flex flex-col md:flex-row gap-6 md:gap-4 md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-bold text-slate-900">
                © {new Date().getFullYear()} Game Center
              </p>
              <p className="text-xs text-slate-600">
                Your ultimate gaming destination
              </p>
            </div>
            
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span>Made with</span>
              <Heart className="text-emerald-500 fill-emerald-500" size={16} />
              <span>for gamers</span>
              <span className="text-2xl">🎮</span>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-200">
            <div className="flex flex-wrap gap-4 text-xs text-slate-600">
              <a href="#" className="hover:text-emerald-600 transition-colors font-medium">Terms of Service</a>
              <span className="text-slate-300">•</span>
              <a href="#" className="hover:text-emerald-600 transition-colors font-medium">Privacy Policy</a>
              <span className="text-slate-300">•</span>
              <a href="#" className="hover:text-emerald-600 transition-colors font-medium">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}