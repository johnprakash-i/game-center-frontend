import Card from "../ui/Card";

export default function AvailabilityGrid({
  availability,
}: {
  availability: { categoryName: string; totalDevices: number; availableNow: number }[];
}) {
  return (
    <Card>
      <h3 className="font-bold text-xl text-slate-900 mb-5">Live Availability</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {availability.map((a) => {
          const percent = Math.round((a.availableNow / a.totalDevices) * 100);
          return (
            <div
              key={a.categoryName}
              className="p-5 rounded-xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="font-bold text-slate-900">{a.categoryName}</p>
                <span className="text-sm font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-lg">
                  {a.availableNow} / {a.totalDevices}
                </span>
              </div>

              <div className="h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full transition-all duration-500"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <p className="text-xs font-semibold text-slate-600 mt-3">
                {a.availableNow === 0 ? (
                  <span className="text-rose-600">⚠️ All devices in use</span>
                ) : (
                  <span className="text-emerald-600">✓ {percent}% available</span>
                )}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}