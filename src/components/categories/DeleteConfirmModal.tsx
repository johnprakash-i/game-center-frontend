import { AlertTriangle, X } from "lucide-react";


export default function DeleteConfirmModal({
  open,
  title,
  loading,
  onClose,
  onConfirm,
}: {
  open: boolean;
  title: string;
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border-2 border-rose-200 overflow-hidden animate-slideUp">
        <div className="px-6 py-5 flex items-center justify-between bg-gradient-to-r from-rose-50 to-red-50 border-b-2 border-rose-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500 flex items-center justify-center shadow-md">
              <AlertTriangle className="text-white" size={20} />
            </div>
            <p className="font-bold text-lg text-slate-900">Confirm Deletion</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/70 transition-colors">
            <X className="text-slate-600" size={20} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm text-slate-700 font-medium leading-relaxed">
            Are you sure you want to delete <span className="font-bold text-slate-900">"{title}"</span>?
          </p>
          <div className="mt-4 p-4 rounded-xl bg-rose-50 border-2 border-rose-100">
            <p className="text-xs text-rose-700 font-semibold flex items-start gap-2">
              <span className="flex-shrink-0">⚠️</span>
              <span>This will remove the category from user booking page and cannot be undone.</span>
            </p>
          </div>

        <div className="flex gap-3 pt-2">
  <button
    type="button"
    onClick={onClose}
    className="flex-1 py-2.5 rounded-xl border-2 border-slate-300 bg-white hover:border-emerald-400 hover:bg-emerald-50 text-slate-700 font-bold transition-all duration-300"
  >
    Cancel
  </button>

  <button
    type="button"   // ❗ IMPORTANT (not submit)
    onClick={onConfirm}   // ✅ call delete function
    disabled={loading}
    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
  >
    {loading && (
      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
    )}
    Delete Category
  </button>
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