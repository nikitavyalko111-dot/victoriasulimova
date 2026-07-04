'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <p className="eyebrow mb-4">В процессе</p>
        <h2 className="font-display text-3xl md:text-5xl mb-16">Видео и Reels</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="video-card relative aspect-[9/16] placeholder-img card-hover"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="play-btn">
                  <Play size={18} fill="#1B1613" color="#1B1613" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-xs mt-6 font-light text-inkSoft">
          * Замените блоки на видео/Reels из Instagram — вставьте прямые ссылки или embed-код.
        </p>
      </div>
    </section>
  );
}
