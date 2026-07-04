'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';

const reviews = [
  {
    name: 'Алина К.',
    text: 'Хожу к Виктории уже больше года — ни разу не разочаровалась. Руки после процедуры выглядят как с обложки.',
  },
  {
    name: 'Марина С.',
    text: 'Атмосфера студии сразу располагает. Стерильно, красиво, а результат держится в разы дольше, чем где-либо ещё.',
  },
  {
    name: 'Елена В.',
    text: 'Прошла курс обучения — очень насыщенная программа, много практики. Уже работаю с первыми клиентами.',
  },
  {
    name: 'Диана Т.',
    text: 'SMART-педикюр решил проблему, с которой я мучилась годами. Спасибо за профессионализм и деликатность.',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 px-6 md:px-10 bg-milk">
      <div className="max-w-7xl mx-auto">
        <p className="eyebrow mb-4">Нам доверяют</p>
        <h2 className="font-display text-3xl md:text-5xl mb-16">Отзывы клиентов</h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1.05}
            breakpoints={{ 768: { slidesPerView: 2.2 }, 1200: { slidesPerView: 3.2 } }}
            className="pb-14"
          >
            {reviews.map((r) => (
              <SwiperSlide key={r.name}>
                <div className="bg-white rounded-3xl p-8 h-full card-hover">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-full placeholder-img flex-shrink-0" />
                    <div>
                      <p className="font-display">{r.name}</p>
                      <div className="star">★★★★★</div>
                    </div>
                  </div>
                  <p className="text-sm font-light text-inkSoft">{r.text}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
