import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import StatCard from "../../components/ui/StatCard";
import Loader from "../../components/ui/Loader";
import AvailabilityGrid from "../../components/dashboard/AvailabilityGrid";
import { getAdminDashboardStats, getAdminBookings } from "../../api/admin";
import toast from "react-hot-toast";
import { CalendarDays, IndianRupee, Activity, Clock, User, Phone, Filter, RefreshCw } from "lucide-react";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";

dayjs.extend(isBetween);

// Generate 24-hour time slots
const generateTimeSlots = () => {
  const slots = [{ label: "All Slots", value: "" }];
  for (let hour = 0; hour < 24; hour++) {
    const startHour = String(hour).padStart(2, "0");
    const endHour = String(hour + 1).padStart(2, "0");
    slots.push({
      label: `${startHour}:00 - ${endHour}:00`,
      value: `${startHour}:00|${endHour}:00`,
    });
  }
  return slots;
};

const SLOT_OPTIONS = generateTimeSlots();

// Helper function to determine booking status with time awareness
const getBookingStatus = (booking: any) => {
  const now = dayjs();
  const startDateTime = dayjs(`${booking.bookingDate} ${booking.startTime}`);
  const endDateTime = dayjs(`${booking.bookingDate} ${booking.endTime}`);

  // If explicitly cancelled or completed
  if (booking.status === "CANCELLED") {
    return { status: "CANCELLED", label: "Cancelled", color: "rose" };
  }
  if (booking.status === "COMPLETED") {
    return { status: "COMPLETED", label: "Completed", color: "slate" };
  }

  // Check if it's in the past
  if (endDateTime.isBefore(now)) {
    return { status: "COMPLETED", label: "Completed", color: "slate" };
  }

  // Check if it's currently ongoing
  if (now.isBetween(startDateTime, endDateTime, null, "[)")) {
    return { status: "ONGOING", label: "Ongoing", color: "emerald" };
  }

  // Otherwise it's upcoming
  return { status: "UPCOMING", label: "Upcoming", color: "blue" };
};

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [bookings, setBookings] = useState<any[]>([]);
  const [meta, setMeta] = useState<any>({ page: 1, limit: 10, total: 0, pages: 1 });

  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [slot, setSlot] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const slotParams = useMemo(() => {
    if (!slot) return {};
    const [slotStart, slotEnd] = slot.split("|");
    return { slotStart, slotEnd };
  }, [slot]);

  const loadStats = async () => {
    const data = await getAdminDashboardStats();
    setStats(data);
  };

  const loadBookings = async () => {
    try {
      setBookingsLoading(true);

      const res = await getAdminBookings({
        date,
        page,
        limit: meta.limit,
        status: status || undefined,
        search: search || undefined,
        ...slotParams,
      });

      setBookings(res.data || []);
      setMeta(res.meta || { page: 1, limit: 10, total: 0, pages: 1 });
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load bookings");
    } finally {
      setBookingsLoading(false);
    }
  };

  const loadAll = async () => {
    try {
      setLoading(true);
      await loadStats();
      await loadBookings();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setPage(1);
  }, [date, slot, status, search]);

  useEffect(() => {
    if (!stats) return;
    loadBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, slot, status, search, page]);

  return (
    <AdminLayout>
      {loading ? (
        <Loader />
      ) : (
        <div className="space-y-8 max-w-7xl mx-auto">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">Dashboard Overview</h2>
            <p className="text-sm md:text-base text-slate-600 mt-1">Real-time statistics and system status</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <StatCard label="Bookings Today" value={stats.bookingsToday} icon={<CalendarDays className="text-white" size={24} />} />
            <StatCard label="Active Sessions" value={stats.activeNow} icon={<Activity className="text-white" size={24} />} />
            <StatCard label="Revenue Today" value={`₹${stats.revenueToday}`} icon={<IndianRupee className="text-white" size={24} />} />
          </div>

          <AvailabilityGrid availability={stats.availability || []} />

          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900">Booking Management</h3>
                <p className="text-sm text-slate-600 mt-1">Filter, search, and manage all bookings</p>
              </div>
              <button onClick={loadBookings} className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]">
                <RefreshCw size={18} />
                <span className="hidden sm:inline">Refresh Data</span>
                <span className="sm:hidden">Refresh</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="text-emerald-600" size={20} />
                <h4 className="font-bold text-slate-900">Filters</h4>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-2">
                    <CalendarDays size={14} className="inline mr-1" />Date
                  </label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full border-2 border-slate-200 rounded-xl px-3 py-2.5 font-medium text-slate-700 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none transition" />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-2">
                    <Clock size={14} className="inline mr-1" />Time Slot
                  </label>
                  <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full border-2 border-slate-200 rounded-xl px-3 py-2.5 font-medium text-slate-700 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none transition">
                    {SLOT_OPTIONS.map((s) => (<option key={s.label} value={s.value}>{s.label}</option>))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-2">
                    <Activity size={14} className="inline mr-1" />Status
                  </label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border-2 border-slate-200 rounded-xl px-3 py-2.5 font-medium text-slate-700 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none transition">
                    <option value="">All Status</option>
                    <option value="ACTIVE">Active</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-2">
                    <User size={14} className="inline mr-1" />Search
                  </label>
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ID, Name, or Phone" className="w-full border-2 border-slate-200 rounded-xl px-3 py-2.5 font-medium text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none transition" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 overflow-hidden">
              {bookingsLoading ? (
                <div className="p-12"><Loader /></div>
              ) : (
                <>
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b-2 border-emerald-100">
                        <tr>
                          <th className="text-left px-5 py-4 font-bold text-slate-900">Booking ID</th>
                          <th className="text-left px-5 py-4 font-bold text-slate-900">Date</th>
                          <th className="text-left px-5 py-4 font-bold text-slate-900">Time Slot</th>
                          <th className="text-left px-5 py-4 font-bold text-slate-900">Customer</th>
                          <th className="text-left px-5 py-4 font-bold text-slate-900">Phone</th>
                          <th className="text-left px-5 py-4 font-bold text-slate-900">Status</th>
                          <th className="text-left px-5 py-4 font-bold text-slate-900">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="px-5 py-12 text-center">
                              <div className="flex flex-col items-center gap-3">
                                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
                                  <CalendarDays className="text-slate-400" size={32} />
                                </div>
                                <p className="font-bold text-slate-900">No bookings found</p>
                                <p className="text-sm text-slate-600">Try adjusting your filters</p>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          bookings.map((b) => {
                            const statusInfo = getBookingStatus(b);
                            return (
                              <tr key={b._id} className="border-t-2 border-slate-100 hover:bg-slate-50 transition">
                                <td className="px-5 py-4"><span className="font-bold text-emerald-700">{b.bookingId}</span></td>
                                <td className="px-5 py-4"><span className="font-semibold text-slate-900">{b.bookingDate}</span></td>
                                <td className="px-5 py-4">
                                  <div className="flex items-center gap-1.5 text-slate-700">
                                    <Clock size={14} className="text-slate-500" />
                                    <span className="font-medium">{b.startTime} - {b.endTime}</span>
                                  </div>
                                </td>
                                <td className="px-5 py-4">
                                  <div className="flex items-center gap-1.5">
                                    <User size={14} className="text-slate-500" />
                                    <span className="font-medium text-slate-900">{b.customerName}</span>
                                  </div>
                                </td>
                                <td className="px-5 py-4">
                                  <div className="flex items-center gap-1.5">
                                    <Phone size={14} className="text-slate-500" />
                                    <span className="font-medium text-slate-700">{b.phoneNumber}</span>
                                  </div>
                                </td>
                                <td className="px-5 py-4">
                                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border-2 ${
                                    statusInfo.color === "emerald" ? "bg-emerald-100 text-emerald-700 border-emerald-300" :
                                    statusInfo.color === "blue" ? "bg-blue-100 text-blue-700 border-blue-300" :
                                    statusInfo.color === "rose" ? "bg-rose-100 text-rose-700 border-rose-300" :
                                    "bg-slate-100 text-slate-700 border-slate-300"
                                  }`}>
                                    {statusInfo.status === "ONGOING" && "🔴"}
                                    {statusInfo.status === "UPCOMING" && "⏳"}
                                    {statusInfo.status === "COMPLETED" && "✓"}
                                    {statusInfo.status === "CANCELLED" && "✕"}
                                    {statusInfo.label}
                                  </span>
                                </td>
                                <td className="px-5 py-4"><span className="font-bold text-slate-900">₹{b.totalPrice}</span></td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="md:hidden divide-y-2 divide-slate-100">
                    {bookings.length === 0 ? (
                      <div className="p-8 text-center">
                        <div className="w-16 h-16 rounded-full bg-slate-100 mx-auto flex items-center justify-center mb-3">
                          <CalendarDays className="text-slate-400" size={32} />
                        </div>
                        <p className="font-bold text-slate-900">No bookings found</p>
                        <p className="text-sm text-slate-600 mt-1">Try adjusting your filters</p>
                      </div>
                    ) : (
                      bookings.map((b) => {
                        const statusInfo = getBookingStatus(b);
                        return (
                          <div key={b._id} className="p-4 space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-bold text-emerald-700 text-base">{b.bookingId}</span>
                              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border-2 ${
                                statusInfo.color === "emerald" ? "bg-emerald-100 text-emerald-700 border-emerald-300" :
                                statusInfo.color === "blue" ? "bg-blue-100 text-blue-700 border-blue-300" :
                                statusInfo.color === "rose" ? "bg-rose-100 text-rose-700 border-rose-300" :
                                "bg-slate-100 text-slate-700 border-slate-300"
                              }`}>
                                {statusInfo.status === "ONGOING" && "🔴"}
                                {statusInfo.status === "UPCOMING" && "⏳"}
                                {statusInfo.status === "COMPLETED" && "✓"}
                                {statusInfo.status === "CANCELLED" && "✕"}
                                {statusInfo.label}
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div>
                                <p className="text-xs text-slate-600 font-semibold mb-1">Date</p>
                                <p className="font-semibold text-slate-900">{b.bookingDate}</p>
                              </div>
                              <div>
                                <p className="text-xs text-slate-600 font-semibold mb-1">Time</p>
                                <p className="font-medium text-slate-700">{b.startTime} - {b.endTime}</p>
                              </div>
                              <div>
                                <p className="text-xs text-slate-600 font-semibold mb-1">Customer</p>
                                <p className="font-medium text-slate-900">{b.customerName}</p>
                              </div>
                              <div>
                                <p className="text-xs text-slate-600 font-semibold mb-1">Phone</p>
                                <p className="font-medium text-slate-700">{b.phoneNumber}</p>
                              </div>
                            </div>

                            <div className="pt-2 border-t border-slate-200">
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-slate-600 font-semibold">Total Amount</span>
                                <span className="text-lg font-bold text-emerald-600">₹{b.totalPrice}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-md border-2 border-slate-200 p-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-slate-700 font-semibold">
                  Total Bookings: <span className="text-emerald-600 font-bold">{meta.total}</span>
                </p>

                <div className="flex gap-2 items-center">
                  <button className="px-4 py-2 rounded-xl border-2 border-slate-300 bg-white font-bold text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:border-emerald-400 hover:bg-emerald-50 transition" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                    ← Prev
                  </button>

                  <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 text-sm font-bold text-slate-900">
                    Page {meta.page} / {meta.pages}
                  </div>

                  <button className="px-4 py-2 rounded-xl border-2 border-slate-300 bg-white font-bold text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:border-emerald-400 hover:bg-emerald-50 transition" disabled={page >= meta.pages} onClick={() => setPage((p) => p + 1)}>
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}