import { CheckCircle2, Copy, Search, X, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function BookingSuccessModal({
  open,
  bookingId,
  onClose,
}: {
  open: boolean;
  bookingId: string;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  if (!open) return null;

  const copy = async () => {
    await navigator.clipboard.writeText(bookingId);
    toast.success("Booking ID copied ✅");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border-2 border-emerald-200 overflow-hidden animate-slideUp">
        <div className="px-6 py-5 flex items-center justify-between bg-gradient-to-r from-emerald-50 to-teal-50 border-b-2 border-emerald-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
              <CheckCircle2 className="text-white" size={20} />
            </div>
            <p className="font-bold text-lg text-slate-900">Booking Confirmed!</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/70 transition-colors"
          >
            <X className="text-slate-600" size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-start gap-3 mb-5">
            <Sparkles className="text-emerald-500 flex-shrink-0 mt-1" size={20} />
            <p className="text-sm text-slate-700 font-medium leading-relaxed">
              Your gaming session is confirmed! Save this Booking ID to track your session or make changes later.
            </p>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl blur opacity-20"></div>
            <div className="relative flex items-center justify-between gap-3 p-5 rounded-xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">Your Booking ID</p>
                <span className="font-black text-emerald-600 text-xl md:text-2xl block truncate">{bookingId}</span>
              </div>
              <button
                onClick={copy}
                className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border-2 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-400 transition-all duration-300 text-slate-700 font-semibold shadow-sm hover:shadow-md transform hover:scale-[1.05] active:scale-[0.95]"
              >
                <Copy size={16} />
                Copy
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                navigate(`/track?bookingId=${encodeURIComponent(bookingId)}`);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Search size={18} />
              Track Booking
            </button>

            <button
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border-2 border-slate-300 bg-white text-slate-700 font-bold hover:border-emerald-400 hover:bg-emerald-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Close
            </button>
          </div>

          <div className="mt-5 p-4 rounded-xl bg-slate-50 border-2 border-slate-100">
            <p className="text-xs text-slate-600 font-medium flex items-start gap-2">
              <span className="text-emerald-500 flex-shrink-0">💡</span>
              <span>Screenshot or save this ID for quick access. You can use it anytime to check your booking status.</span>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}