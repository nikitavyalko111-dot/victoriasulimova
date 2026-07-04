'use client';

import { motion } from 'framer-motion';
import { Phone, MessageCircle, Send, Instagram } from 'lucide-react';

export default function Contacts() {
  return (
    <section id="contacts" className="py-24 md:py-32 px-6 md:px-10 bg-milk">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow mb-4">Мы ждём вас</p>
          <h2 className="font-display text-3xl md:text-5xl mb-8">Контакты</h2>
          <p className="font-light mb-8 text-inkSoft">
            Россия, Ставропольский край, Пятигорск,
            <br />
            улица 295-й Стрелковой Дивизии, 17
          </p>

          <div className="space-y-4 mb-10 font-utility text-sm">
            {/* ЗАМЕНИТЕ ссылки и подписи на реальные контакты студии перед публикацией */}
            <a href="tel:+70000000000" className="flex items-center gap-3 hover:opacity-70 transition">
              <span className="w-10 h-10 rounded-full flex items-center justify-center bg-pink">
                <Phone size={16} />
              </span>
              <span>+7 (000) 000-00-00</span>
            </a>
            <a href="https://wa.me/70000000000" className="flex items-center gap-3 hover:opacity-70 transition">
              <span className="w-10 h-10 rounded-full flex items-center justify-center bg-pink">
                <MessageCircle size={16} />
              </span>
              <span>WhatsApp</span>
            </a>
            <a href="https://t.me/username" className="flex items-center gap-3 hover:opacity-70 transition">
              <span className="w-10 h-10 rounded-full flex items-center justify-center bg-pink">
                <Send size={16} />
              </span>
              <span>Telegram</span>
            </a>
            <a href="https://instagram.com/username" className="flex items-center gap-3 hover:opacity-70 transition">
              <span className="w-10 h-10 rounded-full flex items-center justify-center bg-pink">
                <Instagram size={16} />
              </span>
              <span>Instagram</span>
            </a>
            <a href="https://vk.com/username" className="flex items-center gap-3 hover:opacity-70 transition">
              <span className="w-10 h-10 rounded-full flex items-center justify-center bg-pink text-xs font-bold">
                VK
              </span>
              <span>ВКонтакте</span>
            </a>
          </div>

          <a
            href="https://yandex.ru/maps/?text=Пятигорск, улица 295-й Стрелковой Дивизии, 17"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Построить маршрут
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto"
        >
          <iframe
            title="Карта — Victoria Sulimova Studio"
            src="https://yandex.ru/map-widget/v1/?text=Пятигорск%2C%20улица%20295-й%20Стрелковой%20Дивизии%2C%2017&z=16"
            className="w-full h-full min-h-[360px] border-0"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
