import type { Slot } from "../../api/public";
import { Clock, CheckCircle2, XCircle } from "lucide-react";
import dayjs from "dayjs";

export default function SlotList({
  slots,
  selected,
  onSelect,
  loading,
  bookingDate,
}: {
  slots: Slot[];
  selected: string | null;
  onSelect: (startTime: string) => void;
  loading?: boolean;
  bookingDate?: string;
}) {
const isSlotExpired = (slotStart: string) => {
  if (!bookingDate) return false;

  const now = dayjs();
  const today = dayjs().format("YYYY-MM-DD");

  
  if (bookingDate !== today) return false;

  const thresholdMins = 30;

  
  const slotDateTime = dayjs(`${bookingDate} ${slotStart}`, "YYYY-MM-DD HH:mm");

 
  return slotDateTime.isBefore(now.subtract(thresholdMins, "minute"));
};

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-20 rounded-xl bg-slate-100 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (!slots.length) {
    return (
      <div className="p-8 rounded-xl bg-gradient-to-br from-slate-50 to-white border-2 border-slate-200 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 mx-auto flex items-center justify-center mb-4">
          <Clock className="text-slate-400" size={28} />
        </div>
        <p className="font-bold text-slate-900 text-lg">No slots available</p>
        <p className="text-sm text-slate-600 mt-2">
          Try selecting a different date or category
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {slots.map((s) => {
        const isSelected = selected === s.start;
        const isFull = s.isFull;
        const isExpired = isSlotExpired(s.start);
        const disabled = isFull || isExpired;

        return (
          <button
            key={s.start}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(s.start)}
            className={[
              "relative p-4 rounded-xl border-2 text-left transition-all duration-300 overflow-hidden transform hover:scale-[1.05] active:scale-[0.95]",
              disabled
                ? "bg-gradient-to-br from-slate-100 to-slate-50 border-slate-300 text-slate-500 opacity-60 cursor-not-allowed hover:scale-100"
                : isSelected
                ? "bg-gradient-to-r from-emerald-500 to-teal-600 border-emerald-400 text-white shadow-lg shadow-emerald-200"
                : "bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md text-slate-900",
            ].join(" ")}
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={[
                  "inline-flex items-center gap-1.5 text-xs font-bold",
                  disabled ? "text-slate-600" : isSelected ? "text-white" : "text-slate-700"
                ].join(" ")}>
                  <Clock size={14} />
                  {s.start}
                </span>
                
                {isSelected && !disabled && (
                  <CheckCircle2 className="text-white" size={16} />
                )}
                
                {disabled && (
                  <XCircle className="text-slate-500" size={16} />
                )}
              </div>

              <div className="text-xs font-semibold">
                <span className={disabled ? "text-slate-500" : isSelected ? "text-white/90" : "text-slate-500"}>
                  {s.start} - {s.end}
                </span>
              </div>

              <div className="mt-3">
                <span
                  className={[
                    "inline-flex items-center text-xs font-bold px-2.5 py-1 rounded-lg",
                    isFull
                      ? "bg-rose-100 text-rose-800 border border-rose-200"
                      : isExpired
                      ? "bg-slate-200 text-slate-700 border border-slate-300"
                      : isSelected
                      ? "bg-white/20 text-white border border-white/30"
                      : "bg-emerald-100 text-emerald-700 border border-emerald-200",
                  ].join(" ")}
                >
                  {isFull ? "FULL" : isExpired ? "EXPIRED" : `${s.available} available`}
                </span>
              </div>
            </div>

            {!disabled && !isSelected && (
              <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-emerald-200 blur-2xl opacity-30" />
            )}
          </button>
        );
      })}
    </div>
  );
}