'use client';

import { motion } from 'framer-motion';

const program = [
  'Анатомия ногтевой пластины и правила безопасности',
  'Аппаратный и комбинированный маникюр',
  'Покрытие гель-лаком и укрепление ногтей',
  'Наращивание ногтей: гель, акригель, формы',
  'SMART-педикюр и работа со сложными случаями',
  'Дизайн ногтей: от базового до сложного',
  'Основы клиентского сервиса и продвижения мастера',
];

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32 px-6 md:px-10 bg-ink">
      <div className="max-w-7xl mx-auto">
        <p className="eyebrow mb-4 text-goldSoft">Авторский курс Виктории Сулимовой</p>
        <h2 className="font-display text-3xl md:text-5xl mb-16 text-white">Обучение</h2>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-white/80 font-light mb-8 leading-relaxed">
              Комплексная программа для тех, кто хочет освоить профессию мастера маникюра и педикюра
              с нуля или выйти на новый уровень мастерства — с личной практикой и разбором ошибок.
            </p>

            <h3 className="font-display text-white text-xl mb-4">Программа обучения</h3>
            <ul className="space-y-3 mb-8 font-light text-white/75 text-sm">
              {program.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="text-gold">—</span> {p}
                </li>
              ))}
            </ul>

            <h3 className="font-display text-white text-xl mb-4">Чему вы научитесь</h3>
            <p className="text-white/75 font-light text-sm mb-8 leading-relaxed">
              Уверенно выполнять полный цикл процедур премиального уровня, работать со сложной
              анатомией рук и стоп, подбирать дизайн под клиента и выстраивать собственную практику.
            </p>

            <div className="flex flex-wrap gap-6">
              <div>
                <p className="eyebrow text-goldSoft">Длительность</p>
                <p className="text-white font-display text-lg">4 недели</p>
              </div>
              <div>
                <p className="eyebrow text-goldSoft">Формат</p>
                <p className="text-white font-display text-lg">Группа / индивидуально</p>
              </div>
              <div>
                <p className="eyebrow text-goldSoft">Стоимость</p>
                {/* редактируемое поле стоимости — отредактируйте текст ниже перед публикацией */}
                <p className="text-white font-display text-lg" suppressContentEditableWarning contentEditable>
                  от 45 000 ₽
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-[4/3] rounded-3xl placeholder-img mb-6">
              <span className="ph-mark">фото: выпускной день / диплом</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-8">
              <div className="aspect-square rounded-2xl placeholder-img" />
              <div className="aspect-square rounded-2xl placeholder-img" />
              <div className="aspect-square rounded-2xl placeholder-img" />
            </div>
            <div className="glass rounded-3xl p-6 mb-8">
              <div className="flex gap-1 mb-3 star">★★★★★</div>
              <p className="text-sm font-light text-white/85 mb-3">
                «Пришла без опыта, а через месяц уже принимала первых клиентов. Виктория объясняет
                так, что запоминается с первого раза».
              </p>
              <p className="eyebrow text-goldSoft">Выпускница курса</p>
            </div>
            <a href="#booking" className="btn-primary w-full justify-center bg-gold text-ink">
              Записаться на обучение
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
