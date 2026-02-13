import { X } from "lucide-react";

const PRESETS = [30, 45, 60, 90, 120, 180];

export default function DurationChips({
  values,
  onChange,
}: {
  values: number[];
  onChange: (next: number[]) => void;
}) {
  const has = (n: number) => values.includes(n);

  const toggle = (n: number) => {
    if (has(n)) onChange(values.filter((v) => v !== n));
    else onChange([...values, n].sort((a, b) => a - b));
  };

  const remove = (n: number) => onChange(values.filter((v) => v !== n));

  return (
    <div className="space-y-4">
      {/* Selected */}
      <div className="flex flex-wrap gap-2">
        {values.length === 0 ? (
          <span className="text-sm font-medium text-slate-600 bg-slate-50 px-4 py-2 rounded-lg border-2 border-slate-200">
            No durations selected. Add at least one.
          </span>
        ) : (
          values.map((d) => (
            <span
              key={d}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 text-sm font-bold border-2 border-emerald-200 shadow-sm"
            >
              {d} min
              <button
                type="button"
                onClick={() => remove(d)}
                className="p-1 rounded-full hover:bg-emerald-200 transition-colors"
              >
                <X size={14} />
              </button>
            </span>
          ))
        )}
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            type="button"
            key={p}
            onClick={() => toggle(p)}
            className={`px-4 py-2.5 rounded-xl border-2 transition-all duration-300 text-sm font-bold transform hover:scale-[1.05] active:scale-[0.95] ${
              has(p)
                ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-emerald-400 shadow-lg"
                : "bg-white border-slate-300 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 shadow-sm"
            }`}
          >
            + {p} min
          </button>
        ))}
      </div>
    </div>
  );
}