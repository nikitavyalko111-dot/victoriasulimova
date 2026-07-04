'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const heights = [
  'aspect-[4/5]', 'aspect-square', 'aspect-[3/4]',
  'aspect-[4/5]', 'aspect-square', 'aspect-[3/4]',
  'aspect-[4/5]', 'aspect-square', 'aspect-[3/4]',
];

export default function Gallery() {
  const [open, setOpen] = useState(false);

  return (
    <section id="gallery" className="py-24 md:py-32 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <p className="eyebrow mb-4">Портфолио</p>
        <h2 className="font-display text-3xl md:text-5xl mb-16">Галерея работ</h2>
        <div className="columns-2 md:columns-3 gap-5 space-y-5">
          {heights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              onClick={() => setOpen(true)}
              className={`${h} rounded-2xl placeholder-img break-inside-avoid cursor-zoom-in card-hover`}
            >
              <span className="ph-mark">работа №{i + 1}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90"
          >
            <button
              aria-label="Закрыть"
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 text-white"
            >
              <X size={32} />
            </button>
            <div className="max-w-3xl w-full aspect-[4/5] rounded-3xl placeholder-img" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
