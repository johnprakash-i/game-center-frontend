import { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import toast from "react-hot-toast";
import DurationChips from "../../components/settings/DurationChips";
import { getSystemConfig, saveSystemConfig, type SystemConfig } from "../../api/systemConfig";
import { Clock3, CalendarRange, Save, Info } from "lucide-react";

export default function Settings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<SystemConfig>({
    openingTime: "10:00",
    closingTime: "22:00",
    slotDurations: [60],
    maxAdvanceDays: 7,
  });

  const load = async () => {
    try {
      setLoading(true);
      const cfg = await getSystemConfig();
      setForm(cfg);
    } catch (err: any) {
      toast("Set your center timings & slot durations 👇", { icon: "⚙️" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const validate = () => {
    if (!form.openingTime || !form.closingTime) return "Opening/Closing time required";
    if (form.openingTime >= form.closingTime) return "Closing time must be after opening time";
    if (!form.slotDurations?.length) return "Select at least one slot duration";
    if (form.maxAdvanceDays < 1) return "Max advance days must be >= 1";
    return "";
  };

  const onSave = async () => {
    const msg = validate();
    if (msg) return toast.error(msg);

    try {
      setSaving(true);
      await saveSystemConfig(form);
      toast.success("Settings saved ✅");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      {loading ? (
        <Loader />
      ) : (
        <div className="space-y-6 max-w-7xl mx-auto">
          {/* Header */}
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">Slot Settings</h2>
            <p className="text-sm md:text-base text-slate-600 mt-1">
              Configure operating hours, slot durations, and booking advance limits
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Main config */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                    <Clock3 className="text-white" size={20} />
                  </div>
                  <h3 className="font-bold text-xl text-slate-900">Operating Hours</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Opening Time</label>
                    <Input
                      type="time"
                      value={form.openingTime}
                      onChange={(e) => setForm({ ...form, openingTime: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Closing Time</label>
                    <Input
                      type="time"
                      value={form.closingTime}
                      onChange={(e) => setForm({ ...form, closingTime: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mt-5 p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-100">
                  <p className="text-sm font-semibold text-slate-700 flex items-start gap-2">
                    <Info size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>
                      Bookings will only be accepted between{" "}
                      <span className="font-bold text-emerald-700">{form.openingTime}</span> and{" "}
                      <span className="font-bold text-emerald-700">{form.closingTime}</span>
                    </span>
                  </p>
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                    <CalendarRange className="text-white" size={20} />
                  </div>
                  <h3 className="font-bold text-xl text-slate-900">Slot Configuration</h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Allowed Slot Durations</label>
                    <p className="text-xs font-medium text-slate-600 mb-3">
                      Select the time durations users can choose when booking (e.g., 30, 60, 120 minutes)
                    </p>
                    <DurationChips
                      values={form.slotDurations}
                      onChange={(slotDurations) => setForm({ ...form, slotDurations })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-slate-700 block mb-2">Max Advance Booking (Days)</label>
                      <Input
                        type="number"
                        min={1}
                        value={form.maxAdvanceDays}
                        onChange={(e) =>
                          setForm({ ...form, maxAdvanceDays: Number(e.target.value) })
                        }
                      />
                      <p className="text-xs font-medium text-slate-600 mt-2">
                        Example: 7 means users can book up to 7 days in advance
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right: Save card */}
            <div className="space-y-6">
              <Card>
                <h3 className="font-bold text-xl text-slate-900 mb-4">Configuration Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50">
                    <span className="text-slate-600 font-medium">Opening Time</span>
                    <span className="font-bold text-slate-900">{form.openingTime}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50">
                    <span className="text-slate-600 font-medium">Closing Time</span>
                    <span className="font-bold text-slate-900">{form.closingTime}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50">
                    <span className="text-slate-600 font-medium">Slot Durations</span>
                    <span className="font-bold text-slate-900">
                      {form.slotDurations.join(", ")} min
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50">
                    <span className="text-slate-600 font-medium">Advance Days</span>
                    <span className="font-bold text-slate-900">{form.maxAdvanceDays}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Button loading={saving} onClick={onSave}>
                    <Save size={18} />
                    Save Configuration
                  </Button>
                </div>

                <div className="mt-4 p-3 rounded-lg bg-emerald-50 border-2 border-emerald-100">
                  <p className="text-xs font-semibold text-emerald-700 flex items-start gap-2">
                    <span className="flex-shrink-0">💡</span>
                    <span>60-minute slots are recommended for easier scheduling and billing</span>
                  </p>
                </div>
              </Card>

              <div className="p-5 rounded-xl bg-gradient-to-br from-white to-slate-50 border-2 border-slate-200 shadow-md">
                <p className="text-sm font-bold text-slate-900 mb-2">Next Steps</p>
                <p className="text-xs font-medium text-slate-600 leading-relaxed">
                  After configuring these settings, the user booking page will display available slots based on your operating hours and selected durations.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}