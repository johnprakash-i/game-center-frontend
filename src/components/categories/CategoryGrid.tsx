import { Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import Card from "../ui/Card";
import Toggle from "../ui/Toggle";
import type { Category } from "../../api/categories";

export default function CategoryGrid({
  categories,
  onEdit,
  onDelete,
  onToggleActive,
}: {
  categories: Category[];
  onEdit: (cat: Category) => void;
  onDelete: (cat: Category) => void;
  onToggleActive: (cat: Category, next: boolean) => void;
}) {
  const BASE_URL = import.meta.env.VITE_SERVER_URL;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {categories.map((cat) => (
        <Card key={cat._id}>
          <div className="flex gap-4">
            <div className="w-20 h-20 rounded-xl bg-slate-100 border-2 border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0">
              {cat.imageUrl ? (
                <img
                  src={`${BASE_URL}${cat.imageUrl}`}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="text-slate-300" size={24} />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-bold text-lg text-slate-900 truncate">
                    {cat.name}
                  </p>
                  <p className="text-sm text-slate-600 line-clamp-2 mt-1">
                    {cat.description}
                  </p>
                </div>

                <Toggle
                  checked={cat.isActive}
                  onChange={(next) => onToggleActive(cat, next)}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg border border-emerald-200">
                  ₹{cat.hourlyPrice}/hr
                </span>
                <span className="text-xs font-bold bg-gradient-to-r from-teal-100 to-teal-50 text-teal-700 px-3 py-1.5 rounded-lg border border-teal-200">
                  {cat.totalDevices} devices
                </span>
                <span
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${
                    cat.isActive
                      ? "bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-800 border-emerald-300"
                      : "bg-gradient-to-r from-rose-100 to-rose-50 text-rose-800 border-rose-300"
                  }`}
                >
                  {cat.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => onEdit(cat)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border-2 border-slate-300 bg-white hover:border-emerald-400 hover:bg-emerald-50 text-slate-700 font-semibold transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Pencil size={16} />
                  <span className="hidden sm:inline">Edit</span>
                </button>

                <button
                  onClick={() => onDelete(cat)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border-2 border-rose-300 bg-white hover:border-rose-500 hover:bg-rose-50 text-rose-700 font-semibold transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Trash2 size={16} />
                  <span className="hidden sm:inline">Delete</span>
                </button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}