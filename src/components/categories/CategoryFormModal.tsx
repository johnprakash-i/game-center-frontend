import { useEffect, useMemo, useState } from "react";
import { X, Image as ImageIcon } from "lucide-react";
import type { Category } from "../../api/categories";
import Input from "../ui/Input";
import Toggle from "../ui/Toggle";

type Mode = "create" | "edit";

export default function CategoryFormModal({
  open,
  mode,
  initial,
  loading,
  onClose,
  onSubmit,
}: {
  open: boolean;
  mode: Mode;
  initial?: Category | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (fd: FormData) => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [hourlyPrice, setHourlyPrice] = useState<number>(100);
  const [totalDevices, setTotalDevices] = useState<number>(1);
  const [isActive, setIsActive] = useState(true);
  const [file, setFile] = useState<File | null>(null);

  const preview = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && initial) {
      setName(initial.name);
      setDescription(initial.description);
      setHourlyPrice(initial.hourlyPrice);
      setTotalDevices(initial.totalDevices);
      setIsActive(initial.isActive);
      setFile(null);
    } else {
      setName("");
      setDescription("");
      setHourlyPrice(100);
      setTotalDevices(1);
      setIsActive(true);
      setFile(null);
    }
  }, [open, mode, initial]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("name", name.trim());
    fd.append("description", description.trim());
    fd.append("hourlyPrice", String(hourlyPrice));
    fd.append("totalDevices", String(totalDevices));
    fd.append("isActive", String(isActive));
    if (file) fd.append("image", file);

    onSubmit(fd);
  };
const BASE_URL = import.meta.env.VITE_SERVER_URL;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border-2 border-emerald-200 overflow-hidden animate-slideUp max-h-[90vh] flex flex-col">
        <div className="px-5 py-4 flex items-center justify-between bg-gradient-to-r from-emerald-50 to-teal-50 border-b-2 border-emerald-100 flex-shrink-0">
          <div>
            <p className="font-bold text-lg text-slate-900">
              {mode === "create" ? "Add Category" : "Edit Category"}
            </p>
            <p className="text-xs text-slate-600 font-medium">
              Device type, pricing, and availability
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/70 transition-colors flex-shrink-0"
          >
            <X className="text-slate-600" size={20} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          <form onSubmit={submit} className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-slate-700 block mb-1.5">Category Name</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="PlayStation 5" required />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-slate-700 block mb-1.5">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Next-gen console gaming..."
                  className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none min-h-[70px] font-medium text-slate-700 placeholder:text-slate-400 transition resize-none"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-1.5">Hourly Price (₹)</label>
                <Input
                  type="number"
                  value={hourlyPrice}
                  onChange={(e) => setHourlyPrice(Number(e.target.value))}
                  min={0}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-1.5">Total Devices</label>
                <Input
                  type="number"
                  value={totalDevices}
                  onChange={(e) => setTotalDevices(Number(e.target.value))}
                  min={1}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-slate-700 block mb-2">Cover Image</label>
                <div className="flex items-start gap-3">
                  <label className="flex-1 cursor-pointer p-3 rounded-xl border-2 border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50 transition-all duration-300">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                    />
                    <div className="flex items-center gap-2 text-slate-700 font-semibold">
                      <ImageIcon size={16} />
                      <span className="text-sm">Choose Image</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 font-medium">
                      Recommended: 800x800px
                    </p>
                  </label>

                  <div className="w-20 h-20 rounded-xl bg-slate-100 border-2 border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0">
                    {preview ? (
                      <img src={preview} className="w-full h-full object-cover" alt="Preview" />
                    ) : initial?.imageUrl ? (
                      <img
                        src={`${BASE_URL}${initial.imageUrl}`}
                      
                        className="w-full h-full object-cover"
                        alt="Current"
                      />
                    ) : (
                      <ImageIcon className="text-slate-300" size={24} />
                    )}
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="flex items-center justify-between p-3 rounded-xl border-2 border-emerald-100 bg-gradient-to-br from-emerald-50 to-white">
                  <div>
                    <p className="text-sm font-bold text-slate-900">Active Status</p>
                    <p className="text-xs text-slate-600">Show in user booking page</p>
                  </div>
                  <Toggle checked={isActive} onChange={setIsActive} />
                </div>
              </div>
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
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                {mode === "create" ? "Create" : "Save"}
              </button>
            </div>
          </form>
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