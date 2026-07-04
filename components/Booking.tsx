'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

type FormData = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  comment?: string;
};

const inputClass =
  'w-full px-5 py-4 rounded-2xl border font-light border-ink/15 bg-milk';

export default function Booking() {
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // TODO: подключите реальный обработчик — API-роут, Telegram-бот или CRM.
    // Пример: await fetch('/api/booking', { method: 'POST', body: JSON.stringify(data) });
    console.log('booking submitted', data);
    setSuccess(true);
    reset();
  };

  return (
    <section id="booking" className="py-24 md:py-32 px-6 md:px-10 bg-white">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="eyebrow mb-4">Запись онлайн</p>
        <h2 className="font-display text-3xl md:text-5xl">Запишитесь на процедуру</h2>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-2xl mx-auto grid sm:grid-cols-2 gap-5"
      >
        <div className="sm:col-span-1">
          <label className="eyebrow block mb-2">Имя</label>
          <input {...register('name', { required: true })} className={inputClass} placeholder="Ваше имя" />
          {errors.name && <p className="text-xs text-pinkDeep mt-1">Укажите имя</p>}
        </div>
        <div className="sm:col-span-1">
          <label className="eyebrow block mb-2">Телефон</label>
          <input {...register('phone', { required: true })} type="tel" className={inputClass} placeholder="+7 (___) ___-__-__" />
          {errors.phone && <p className="text-xs text-pinkDeep mt-1">Укажите телефон</p>}
        </div>
        <div className="sm:col-span-2">
          <label className="eyebrow block mb-2">Услуга</label>
          <select {...register('service', { required: true })} className={inputClass} defaultValue="">
            <option value="" disabled>Выберите услугу</option>
            <option>Маникюр</option>
            <option>Педикюр</option>
            <option>Наращивание ногтей</option>
            <option>Укрепление ногтей</option>
            <option>Покрытие гель-лаком</option>
            <option>Дизайн ногтей</option>
            <option>SMART-педикюр</option>
            <option>Обучение</option>
          </select>
        </div>
        <div className="sm:col-span-1">
          <label className="eyebrow block mb-2">Дата</label>
          <input {...register('date', { required: true })} type="date" className={inputClass} />
        </div>
        <div className="sm:col-span-1">
          <label className="eyebrow block mb-2">Время</label>
          <input {...register('time', { required: true })} type="time" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className="eyebrow block mb-2">Комментарий</label>
          <textarea {...register('comment')} rows={3} className={inputClass} placeholder="Пожелания по дизайну, мастеру и т.д." />
        </div>
        <div className="sm:col-span-2 flex justify-center mt-2">
          <button type="submit" className="btn-primary">Отправить заявку</button>
        </div>
      </form>

      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass rounded-3xl p-10 max-w-sm w-full text-center"
            >
              <div className="nail-icon mx-auto mb-6">
                <Check size={24} color="#1B1613" />
              </div>
              <h3 className="font-display text-xl mb-3">Спасибо!</h3>
              <p className="text-sm font-light mb-8 text-inkSoft">
                Ваша заявка отправлена. Мы скоро свяжемся с вами.
              </p>
              <button onClick={() => setSuccess(false)} className="btn-primary w-full justify-center">
                Хорошо
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
