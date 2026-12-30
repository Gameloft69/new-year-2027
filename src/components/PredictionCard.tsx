import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye } from 'lucide-react';

interface PredictionCardProps {
  text: string;
  onReveal: () => void;
}

export function PredictionCard({ text, onReveal }: PredictionCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-amber-400/15 to-amber-300/5 border border-dashed border-amber-300/45 p-4 text-center">
      <div className="flex items-center justify-center gap-1.5 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2.5">
        <Sparkles className="w-4 h-4" />
        <span>Сюрприз на 2027 год</span>
      </div>

      {!isOpen ? (
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setIsOpen(true);
            onReveal();
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-300/20 border border-amber-300/60 text-amber-200 text-sm font-semibold hover:bg-amber-300/30 transition cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>Узнать, что ждёт в новом году</span>
        </motion.button>
      ) : (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white text-sm italic leading-relaxed"
        >
          «{text}»
        </motion.p>
      )}
    </div>
  );
}
