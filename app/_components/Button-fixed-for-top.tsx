import { ChevronUp } from "lucide-react";
import Link from "next/link";

export function ButtonTop() {
  return (
    <div className="fixed bottom-4 left-4 z-50">
      <Link href="#top">
        <div className="rounded-full border-1 border-white/20 bg-gradient-to-b from-[#000000] via-[#03001A] to-[#050505] p-4 shadow-lg transition-transform hover:scale-110">
          <ChevronUp className="h-3 w-3 text-white lg:h-6 lg:w-6" />
        </div>
      </Link>
    </div>
  );
}
