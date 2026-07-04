'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="aspect-[4/5] rounded-3xl placeholder-img"
        >
          <span className="ph-mark">фото: Виктория Сулимова</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow mb-4">Основатель студии</p>
          <h2 className="font-display text-3xl md:text-5xl mb-8">Виктория Сулимова</h2>
          <p className="font-light leading-relaxed mb-6 text-inkSoft">
            Виктория — мастер маникюра и педикюра с многолетним опытом и своей философией: красота
            начинается с внимания к деталям. За годы практики она выработала авторскую методику
            работы, которую сегодня передаёт своим ученицам.
          </p>
          <p className="font-light leading-relaxed mb-10 text-inkSoft">
            Постоянное повышение квалификации, участие в профессиональных конкурсах и любовь к
            своему делу — то, что отличает подход студии от массового сервиса.
          </p>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <p className="font-display text-3xl">10+</p>
              <p className="text-xs font-light text-inkSoft">лет практики</p>
            </div>
            <div>
              <p className="font-display text-3xl">2000+</p>
              <p className="text-xs font-light text-inkSoft">довольных клиентов</p>
            </div>
            <div>
              <p className="font-display text-3xl">150+</p>
              <p className="text-xs font-light text-inkSoft">обученных мастеров</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-10">
            <div className="aspect-[3/4] rounded-2xl placeholder-img">
              <span className="ph-mark text-[.5rem]">диплом</span>
            </div>
            <div className="aspect-[3/4] rounded-2xl placeholder-img">
              <span className="ph-mark text-[.5rem]">сертификат</span>
            </div>
            <div className="aspect-[3/4] rounded-2xl placeholder-img">
              <span className="ph-mark text-[.5rem]">сертификат</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
