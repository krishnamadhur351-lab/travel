import { Compass } from "lucide-react";

export default function Loading() {
  return (
    <div className="animate-fade-in flex min-h-[70vh] flex-col items-center justify-center bg-[#faf7f2] px-4 pt-20">
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0f4c5c] text-white shadow-lg">
        <Compass className="h-7 w-7 animate-spin text-[#f4a261]" />
      </div>
      <p className="font-display mt-4 text-lg font-semibold text-[#0f4c5c]">
        Loading TRAVELO...
      </p>
      <div className="mt-6 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-44 animate-pulse rounded-2xl bg-white/80 shadow-xs"
          />
        ))}
      </div>
    </div>
  );
}
