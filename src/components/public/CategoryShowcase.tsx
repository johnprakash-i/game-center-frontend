import { useEffect, useState } from "react";
import { getPublicCategories, type PublicCategory } from "../../api/public";
import toast from "react-hot-toast";
import { BadgeIndianRupee, Users, Sparkles } from "lucide-react";

export default function CategoryShowcase() {
  const [loading, setLoading] = useState(true);
  const [cats, setCats] = useState<PublicCategory[]>([]);

  const load = async () => {
    try {
      setLoading(true);
      const data = await getPublicCategories();
      setCats(data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);
  const BASE_URL = import.meta.env.VITE_SERVER_URL;
  return (
    <section className="mt-12 md:mt-16 max-w-7xl mx-auto">
      <div className="flex items-end justify-between gap-4 flex-col sm:flex-row mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-emerald-500" size={20} />
            <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
              Available Now
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Choose Your Gaming Setup
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-2">
            Premium gaming stations ready for booking
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-72 rounded-2xl bg-slate-100 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cats.map((c) => (
            <div
              key={c._id}
              className="group rounded-2xl bg-white border-2 border-slate-200 shadow-md hover:shadow-2xl hover:border-emerald-300 transition-all duration-300 overflow-hidden transform hover:scale-[1.02]"
            >
              <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-50 border-b-2 border-slate-200 overflow-hidden">
                {c.imageUrl ? (
                  <>
                    <img
                      src={`${BASE_URL}${c.imageUrl}`}
                      alt={c.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-slate-300 text-sm font-semibold">
                      No Image
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5">
                <p className="font-bold text-lg text-slate-900 truncate">
                  {c.name}
                </p>
                <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                  {c.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg bg-gradient-to-r from-emerald-50 to-emerald-100 text-emerald-700 border-2 border-emerald-200">
                    <BadgeIndianRupee size={14} />₹{c.hourlyPrice}/hr
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 border-2 border-teal-200">
                    <Users size={14} />
                    {c.totalDevices} devices
                  </span>
                </div>
              </div>

              {/* Hover highlight effect */}
              <div className="absolute inset-0 rounded-2xl ring-2 ring-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      )}

      {!loading && cats.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-full bg-slate-100 mx-auto flex items-center justify-center mb-4">
            <Sparkles className="text-slate-400" size={32} />
          </div>
          <p className="text-lg font-bold text-slate-900">
            No categories available
          </p>
          <p className="text-sm text-slate-600 mt-2">
            Check back soon for gaming setups!
          </p>
        </div>
      )}
    </section>
  );
}
