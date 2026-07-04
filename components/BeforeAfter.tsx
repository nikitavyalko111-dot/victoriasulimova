'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function BeforeAfter() {
  const [value, setValue] = useState(50);

  return (
    <section className="py-24 md:py-32 px-6 md:px-10 bg-milk">
      <div className="max-w-5xl mx-auto text-center">
        <p className="eyebrow mb-4">Результат говорит сам за себя</p>
        <h2 className="font-display text-3xl md:text-5xl mb-14">До / После</h2>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <div className="ba-wrap aspect-[4/3]">
          <div className="ba-after placeholder-img">
            <span className="ph-mark">после: ухоженный маникюр</span>
          </div>
          <div
            className="ba-before placeholder-img"
            style={{ width: `${value}%`, background: 'linear-gradient(135deg,#E4DAD2,#CBBBB0)' }}
          >
            <span className="ph-mark" style={{ right: 'auto', left: 16 }}>
              до
            </span>
          </div>
          <div className="ba-handle" style={{ left: `${value}%` }} />
          <input
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="ba-range"
            aria-label="Сравнить до и после"
          />
        </div>
      </motion.div>
    </section>
  );
}
