'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-end bg-milk">
      <div className="absolute inset-0 placeholder-img">
        <div className="shine-sweep animate-sweep" />
        <span className="ph-mark">фото: ухоженные руки, студийный свет</span>
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(0deg, rgba(27,22,19,.55) 0%, rgba(27,22,19,.05) 55%, rgba(27,22,19,.1) 100%)',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28 w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-5 text-pink"
        >
          Пятигорск · студия премиального нейл-сервиса
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-white text-[2.6rem] leading-[1.08] md:text-7xl md:leading-[1.05] max-w-3xl mb-6"
        >
          Идеальный маникюр
          <br /> начинается здесь
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/85 text-base md:text-lg max-w-xl mb-10 font-light"
        >
          Премиальный маникюр, педикюр и обучение мастеров в Пятигорске.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap gap-4"
        >
          <a href="#booking" className="btn-primary bg-white text-ink">
            Записаться
          </a>
          <a href="#gallery" className="btn-ghost border-white/50 text-white">
            Смотреть работы
          </a>
        </motion.div>
      </div>
      <a
        href="#why"
        aria-label="Прокрутить вниз"
        className="absolute bottom-8 right-8 md:right-14 z-10 w-11 h-11 rounded-full flex items-center justify-center animate-bounce bg-white/15 backdrop-blur-sm"
      >
        <ArrowDown size={16} color="#fff" />
      </a>
    </section>
  );
}
