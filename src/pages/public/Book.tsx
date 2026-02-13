import { useEffect, useMemo, useState } from "react";
import PublicLayout from "../../components/public/PublicLayout";
import toast from "react-hot-toast";
import {
  createBooking,
  getPublicCategories,
  getSlots,
  type PublicCategory,
  type Slot,
} from "../../api/public";
import SlotList from "../../components/public/SlotList";
import BookingSuccessModal from "../../components/public/BookingSuccessModal";
import { CalendarDays, Gamepad2, IndianRupee, Phone, User } from "lucide-react";

function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function Book() {
  const [loadingCats, setLoadingCats] = useState(true);
  const [cats, setCats] = useState<PublicCategory[]>([]);

  const [categoryId, setCategoryId] = useState<string>("");
  const selectedCategory = useMemo(
    () => cats.find((c) => c._id === categoryId) || null,
    [cats, categoryId]
  );

  const [date, setDate] = useState(todayISO());
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedStart, setSelectedStart] = useState<string | null>(null);

  const durationMinutes = 60;

  const [form, setForm] = useState({ customerName: "", phoneNumber: "" });
  const [bookingLoading, setBookingLoading] = useState(false);

  const [successOpen, setSuccessOpen] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const loadCats = async () => {
    try {
      setLoadingCats(true);
      const data = await getPublicCategories();
      setCats(data);
      if (data.length) setCategoryId(data[0]._id);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load categories");
    } finally {
      setLoadingCats(false);
    }
  };

  const loadSlots = async (cid: string, d: string) => {
    try {
      setSlotsLoading(true);
      setSelectedStart(null);
      const data = await getSlots(cid, d);
      setSlots(data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load slots");
    } finally {
      setSlotsLoading(false);
    }
  };

  useEffect(() => {
    loadCats();
  }, []);

  useEffect(() => {
    if (categoryId && date) loadSlots(categoryId, date);
  }, [categoryId, date]);

  const estimatedTotal = useMemo(() => {
    if (!selectedCategory) return 0;
    return (durationMinutes / 60) * selectedCategory.hourlyPrice;
  }, [selectedCategory, durationMinutes]);

  const submit = async () => {
    if (!categoryId) return toast.error("Select a category");
    if (!form.customerName.trim()) return toast.error("Enter your name");
    if (!form.phoneNumber.trim()) return toast.error("Enter phone number");
    if (!selectedStart) return toast.error("Select a slot time");

    try {
      setBookingLoading(true);
      const booking = await createBooking({
        customerName: form.customerName.trim(),
        phoneNumber: form.phoneNumber.trim(),
        categoryId,
        bookingDate: date,
        startTime: selectedStart,
        durationMinutes,
      });

      setBookingId(booking.bookingId);
      setSuccessOpen(true);

      toast.success("Booked successfully 🎮");
      await loadSlots(categoryId, date);

      setForm({ customerName: "", phoneNumber: "" });
      setSelectedStart(null);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Booking failed");
    } finally {
      setBookingLoading(false);
    }
  };
const BASE_URL = import.meta.env.VITE_SERVER_URL;
  return (
    <PublicLayout>
      <section className="pt-6 md:pt-10 max-w-7xl mx-auto">
        <div className="flex items-start justify-between gap-4 flex-col lg:flex-row">
          <div className="w-full lg:w-auto">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Book a Gaming Slot
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Select category → pick date → choose available slot → confirm booking
            </p>
          </div>

          <div className="w-full lg:w-auto min-w-[280px] rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 shadow-lg p-5">
            <p className="text-sm font-medium text-slate-600">Estimated Total</p>
            <p className="text-3xl font-bold text-emerald-600 mt-1">
              ₹{estimatedTotal}
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Based on {durationMinutes} minutes session
            </p>
          </div>
        </div>

        {/* Categories */}
        <div className="mt-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
              <Gamepad2 className="text-white" size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Choose Your Gaming Setup</h2>
          </div>

          {loadingCats ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-32 rounded-2xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {cats.map((c) => {
                const active = c._id === categoryId;
                return (
                  <button
                    key={c._id}
                    type="button"
                    onClick={() => setCategoryId(c._id)}
                    className={[
                      "text-left rounded-2xl border-2 overflow-hidden transition-all duration-300 transform hover:scale-[1.02]",
                      active
                        ? "border-emerald-500 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-200"
                        : "bg-white border-slate-200 hover:border-emerald-300 hover:shadow-lg text-slate-900",
                    ].join(" ")}
                  >
                    <div className="flex gap-4 p-4">
                      <div
                        className={[
                          "w-20 h-20 rounded-xl overflow-hidden border-2 flex items-center justify-center flex-shrink-0",
                          active ? "border-white/30 bg-white/10" : "border-slate-200 bg-slate-50",
                        ].join(" ")}
                      >
                        {c.imageUrl ? (
                          <img
                              src={`${BASE_URL}${c.imageUrl}`}
                            alt={c.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className={active ? "text-white/70 text-xs" : "text-slate-400 text-xs"}>
                            IMG
                          </span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-base truncate">{c.name}</p>
                        <p className={["text-sm mt-1 line-clamp-2", active ? "text-white/90" : "text-slate-600"].join(" ")}>
                          {c.description}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                          <span
                            className={[
                              "inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg",
                              active ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-700 border border-emerald-200",
                            ].join(" ")}
                          >
                            <IndianRupee size={14} />
                            ₹{c.hourlyPrice}/hr
                          </span>
                          <span
                            className={[
                              "text-xs font-semibold px-3 py-1.5 rounded-lg",
                              active ? "bg-white/20 text-white" : "bg-teal-100 text-teal-700 border border-teal-200",
                            ].join(" ")}
                          >
                            {c.totalDevices} devices
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Date + Slots */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border-2 border-slate-200 bg-white shadow-md p-5">
              <div className="flex items-center justify-between gap-4 flex-col sm:flex-row">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                    <CalendarDays className="text-white" size={20} />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">Select Date</h2>
                </div>

                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white font-medium text-slate-700 outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
                />
              </div>

              <div className="mt-6">
                <p className="text-sm font-medium text-slate-600 mb-3">
                  Available Time Slots <span className="text-slate-400">(Full slots are disabled)</span>
                </p>
                <SlotList
                  slots={slots}
                  selected={selectedStart}
                  onSelect={setSelectedStart}
                  loading={slotsLoading}
                  bookingDate={date}
                />
              </div>
            </div>
          </div>

          {/* Booking form */}
          <div className="space-y-6">
            <div className="rounded-2xl border-2 border-slate-200 bg-white shadow-md p-6">
              <h2 className="text-lg font-bold text-slate-900">Your Details</h2>
              <p className="text-sm text-slate-600 mt-1">
                Quick booking without login. Use your Booking ID to track later.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 bg-white font-medium text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      value={form.phoneNumber}
                      onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                      placeholder="9876543210"
                      className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 bg-white font-medium text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-emerald-50 border-2 border-emerald-100">
                  <p className="font-bold text-slate-900 mb-3">Booking Summary</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Category</span>
                      <span className="font-semibold text-slate-900">{selectedCategory?.name || "-"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Date</span>
                      <span className="font-semibold text-slate-900">{date}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Time Slot</span>
                      <span className="font-semibold text-slate-900">{selectedStart ? `${selectedStart} (${durationMinutes}m)` : "-"}</span>
                    </div>
                    <div className="pt-2 mt-2 border-t-2 border-emerald-200 flex justify-between items-center">
                      <span className="font-bold text-slate-900">Total Amount</span>
                      <span className="font-bold text-emerald-600 text-lg">₹{estimatedTotal}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={submit}
                  disabled={bookingLoading}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  {bookingLoading ? "Processing..." : "Confirm Booking 🎮"}
                </button>

                <p className="text-xs text-slate-500 text-center">
                  You'll receive a Booking ID (GC-XXXXXX) to track your session
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingSuccessModal
        open={successOpen}
        bookingId={bookingId}
        onClose={() => setSuccessOpen(false)}
      />
    </PublicLayout>
  );
}