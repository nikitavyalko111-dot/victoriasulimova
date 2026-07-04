'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Gem, Target, Sparkles, Award, GraduationCap, BadgeCheck } from 'lucide-react';

const items = [
  {
    icon: ShieldCheck,
    title: 'Абсолютная стерильность',
    text: 'Крафт-пакеты, автоклав, одноразовые расходники — стандарт медицинской чистоты на каждой процедуре.',
  },
  {
    icon: Gem,
    title: 'Премиальные материалы',
    text: 'Профессиональные гель-лаки и системы наращивания от проверенных мировых брендов.',
  },
  {
    icon: Target,
    title: 'Индивидуальный подход',
    text: 'Форма, длина и дизайн подбираются под форму руки, образ жизни и пожелания клиента.',
  },
  {
    icon: Sparkles,
    title: 'Современные техники',
    text: 'SMART-педикюр, аппаратный маникюр, актуальные дизайны — следим за мировыми трендами.',
  },
  {
    icon: Award,
    title: 'Опыт работы',
    text: 'Тысячи довольных клиентов и выпускников — опыт, которому доверяют.',
  },
  {
    icon: GraduationCap,
    title: 'Авторское обучение',
    text: 'Собственная методика Виктории Сулимовой — от базы до сложного дизайна и бизнес-подхода.',
  },
  {
    icon: BadgeCheck,
    title: 'Сертификаты после обучения',
    text: 'Каждый выпускник курса получает именной сертификат студии.',
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="py-24 md:py-32 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <p className="eyebrow mb-4">Наши принципы</p>
        <h2 className="font-display text-3xl md:text-5xl max-w-2xl mb-16">Почему выбирают нас</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className={`card-hover p-8 rounded-3xl bg-milk ${
                i === items.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="nail-icon mb-6">
                <item.icon size={24} color="#1B1613" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-lg mb-2">{item.title}</h3>
              <p className="text-sm font-light text-inkSoft">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
