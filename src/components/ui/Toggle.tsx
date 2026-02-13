export default function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`w-14 h-8 rounded-full transition-all duration-300 flex items-center p-1 shadow-inner ${
        checked ? "bg-gradient-to-r from-emerald-500 to-teal-600" : "bg-slate-300"
      }`}
      aria-pressed={checked}
    >
      <span
        className={`w-6 h-6 rounded-full bg-white shadow-lg transition-all duration-300 transform ${
          checked ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
}