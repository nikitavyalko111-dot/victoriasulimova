'use client';

import { motion } from 'framer-motion';

const services = [
  { t: 'Маникюр', d: 'Классический, комбинированный или аппаратный маникюр с идеальной подготовкой ногтевой пластины.' },
  { t: 'Педикюр', d: 'Комплексный уход за стопами: обработка, увлажнение, укрепление и эстетика на месяцы вперёд.' },
  { t: 'Наращивание ногтей', d: 'Гель и акригель — любая форма и длина, натуральный вид и надёжная носкость.' },
  { t: 'Укрепление ногтей', d: 'Восстановление и защита ослабленной ногтевой пластины биогелем или системами укрепления.' },
  { t: 'Покрытие гель-лаком', d: 'Стойкое покрытие премиальными гель-лаками с идеально ровным нанесением.' },
  { t: 'Дизайн ногтей любой сложности', d: 'От минимализма до художественной росписи — реализуем любую творческую задумку.' },
  { t: 'SMART-педикюр', d: 'Деликатная аппаратная методика для сложных случаев: врастание, натоптыши, трещины.' },
  { t: 'Обучение мастеров', d: 'Индивидуальные и групповые программы обучения маникюру и педикюру с сертификацией.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-10 bg-milk">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <p className="eyebrow mb-4">Прайс и направления</p>
            <h2 className="font-display text-3xl md:text-5xl">Услуги</h2>
          </div>
          <p className="max-w-sm text-sm font-light text-inkSoft">
            Стоимость уточняется на консультации и зависит от сложности дизайна и состояния ногтевой пластины.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="card-hover rounded-3xl overflow-hidden bg-white"
            >
              <div className="aspect-[4/3] placeholder-img">
                <span className="ph-mark">{s.t.toLowerCase()}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg mb-2">{s.t}</h3>
                <p className="text-sm font-light mb-5 text-inkSoft">{s.d}</p>
                <a href="#booking" className="btn-ghost text-xs py-2.5 px-5">
                  Записаться
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
