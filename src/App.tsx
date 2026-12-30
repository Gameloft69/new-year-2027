import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Gift,
  ChevronLeft,
  ChevronRight,
  Wine,
  PartyPopper,
  LogOut,
  ImageOff,
} from 'lucide-react';
import { GREETINGS_DATA, type GreetingPerson } from './data/greetingsData.ts';
import { Snowfall } from './components/Snowfall.tsx';
import { PredictionCard } from './components/PredictionCard.tsx';
import { RetroMovie } from './components/RetroMovie.tsx';

export function App() {
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState(false);
  const [activePerson, setActivePerson] = useState<GreetingPerson | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  const triggerFireworks = () => {
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#f5d061', '#fb7185', '#38bdf8', '#ffffff'],
    });
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim().toLowerCase().replace(/ё/g, 'е');
    const found = GREETINGS_DATA.find((p) =>
      p.keys.some((k) => k.replace(/ё/g, 'е') === cleaned)
    );

    if (!found) {
      setError(true);
      return;
    }

    setError(false);
    setActivePerson(found);
    setPhotoIndex(0);
    setImgError(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(triggerFireworks, 250);
  };

  const nextPhoto = () => {
    if (!activePerson) return;
    setImgError(false);
    setPhotoIndex((prev) => (prev + 1) % activePerson.photos.length);
  };

  const prevPhoto = () => {
    if (!activePerson) return;
    setImgError(false);
    setPhotoIndex(
      (prev) => (prev - 1 + activePerson.photos.length) % activePerson.photos.length
    );
  };

  const handleLogout = () => {
    setActivePerson(null);
    setNameInput('');
    setError(false);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-gradient-to-b from-[#060d1f] via-[#0c1a38] to-[#13274f] flex flex-col items-center justify-center px-4 py-6 relative overflow-x-hidden font-sans">
      <Snowfall />

      <div className="fixed top-[-10%] left-1/2 -translate-x-1/2 w-[360px] h-[360px] bg-amber-400/10 rounded-full blur-[100px] pointer-events-none" />

      <main className="relative z-10 w-full max-w-[430px]">
        <AnimatePresence mode="wait">
          {!activePerson ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                x: error ? [0, -8, 8, -6, 6, 0] : 0,
              }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="glass-panel rounded-[32px] p-7 sm:p-8 shadow-2xl text-center"
            >
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-300/30 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Новогодняя почта 2027</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-[42px] font-bold text-amber-200 leading-tight mb-3 drop-shadow">
                С Новым Годом!
              </h1>

              <p className="text-slate-300 text-sm leading-relaxed mb-7">
                Введи своё имя, чтобы открыть персональную открытку, наши общие
                фото и узнать сюрприз на 2027 год
              </p>

              <form onSubmit={handleLogin} className="space-y-3.5">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (error) setError(false);
                  }}
                  placeholder="Например: Ольга"
                  autoComplete="off"
                  className="w-full px-5 py-4 rounded-2xl bg-slate-950/60 border border-white/15 text-white placeholder-slate-400 text-center text-base font-medium focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/20 transition"
                />

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 text-slate-950 font-semibold text-base shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Gift className="w-5 h-5" />
                  <span>Открыть поздравление</span>
                </motion.button>
              </form>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-rose-400 text-xs mt-3.5 font-medium"
                  >
                    Хм, такого имени нет в списке гостей. Попробуй написать иначе!
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key={activePerson.id}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="glass-panel rounded-[32px] p-5 sm:p-6 shadow-2xl space-y-4"
            >
              <div className="text-center pt-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300/90">
                  {activePerson.relation}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
                  {activePerson.title}
                </h2>
              </div>

              <div className="relative w-full rounded-2xl overflow-hidden border border-amber-300/30 bg-slate-950/70 shadow-xl min-h-[260px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {!imgError ? (
                    <motion.img
                      key={activePerson.photos[photoIndex]}
                      src={activePerson.photos[photoIndex]}
                      alt={activePerson.title}
                      initial={{ opacity: 0.3, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{ duration: 0.25 }}
                      drag={activePerson.photos.length > 1 ? 'x' : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -45) nextPhoto();
                        if (info.offset.x > 45) prevPhoto();
                      }}
                      onError={() => setImgError(true)}
                      className="w-full max-h-[420px] object-cover select-none cursor-grab active:cursor-grabbing"
                    />
                  ) : (
                    <div className="p-8 text-center text-slate-400 flex flex-col items-center gap-2">
                      <ImageOff className="w-8 h-8 text-amber-300/60" />
                      <p className="text-xs">
                        Файл не найден:{' '}
                        <span className="text-amber-200 font-mono">
                          {activePerson.photos[photoIndex]}
                        </span>
                      </p>
                    </div>
                  )}
                </AnimatePresence>

                {activePerson.photos.length > 1 && (
                  <>
                    <button
                      onClick={prevPhoto}
                      aria-label="Предыдущее фото"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/65 border border-white/20 text-amber-200 flex items-center justify-center backdrop-blur-md active:scale-90 transition cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextPhoto}
                      aria-label="Следующее фото"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/65 border border-white/20 text-amber-200 flex items-center justify-center backdrop-blur-md active:scale-90 transition cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-2.5 right-3 px-2.5 py-1 rounded-full bg-slate-950/75 border border-white/15 text-[11px] font-semibold text-slate-200 backdrop-blur-sm">
                      {photoIndex + 1} / {activePerson.photos.length}
                    </div>
                  </>
                )}
              </div>

              <div className="rounded-2xl bg-slate-950/45 border border-white/10 p-4 sm:p-5 text-sm sm:text-[15px] leading-relaxed text-slate-100">
                {activePerson.text}
              </div>

              <div className="rounded-2xl bg-white/[0.04] border-l-4 border-amber-300 p-4">
                <div className="flex items-center gap-1.5 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <Wine className="w-4 h-4" />
                  <span>Новогодний тост</span>
                </div>
                <p className="text-slate-200 text-sm leading-relaxed">
                  {activePerson.toast}
                </p>
              </div>

              <PredictionCard
                key={activePerson.id}
                text={activePerson.prediction}
                onReveal={triggerFireworks}
              />

              <RetroMovie />

              <div className="text-right font-serif text-xl sm:text-2xl text-amber-200 pr-1">
                {activePerson.signature} ✨
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={triggerFireworks}
                  className="py-3 px-4 rounded-xl bg-white/10 border border-white/15 text-slate-100 text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-white/15 transition cursor-pointer"
                >
                  <PartyPopper className="w-4 h-4 text-amber-300" />
                  <span>Ещё салют!</span>
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleLogout}
                  className="py-3 px-4 rounded-xl bg-white/10 border border-white/15 text-slate-100 text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-white/15 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-slate-300" />
                  <span>Сменить имя</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
