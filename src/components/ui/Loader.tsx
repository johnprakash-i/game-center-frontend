import { Loader2 } from "lucide-react";

export default function Loader({ full }: { full?: boolean }) {
  return (
    <div className={full ? "min-h-screen flex items-center justify-center" : ""}>
      <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
    </div>
  );
}