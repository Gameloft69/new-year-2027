import { Film } from 'lucide-react';

export function RetroMovie() {
  return (
    <div className="rounded-2xl bg-slate-950/55 border border-amber-300/30 p-3.5 space-y-2.5">
      <div className="flex items-center justify-center gap-1.5 text-amber-300 text-xs font-bold uppercase tracking-wider">
        <Film className="w-4 h-4" />
        <span>Новогоднее настроение</span>
      </div>

      <div className="relative w-full rounded-xl overflow-hidden bg-black border border-white/10 shadow-inner">
        <video
          src="/video/mult.mp4"
          controls
          playsInline
          preload="metadata"
          className="w-full max-h-[240px] object-cover"
        />
      </div>
    </div>
  );
}