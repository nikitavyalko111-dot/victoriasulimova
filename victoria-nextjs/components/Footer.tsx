export default function Footer() {
  return (
    <footer className="pt-20 pb-10 px-6 md:px-10 bg-ink text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 mb-14">
        <div>
          <p className="font-display text-xl mb-4">Victoria Sulimova Studio</p>
          <p className="text-sm font-light text-white/60">
            Премиальный маникюр, педикюр и обучение мастеров в Пятигорске.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4 text-goldSoft">Меню</p>
          <ul className="space-y-2 text-sm font-light text-white/70">
            <li><a href="#services" className="hover:text-white transition">Услуги</a></li>
            <li><a href="#gallery" className="hover:text-white transition">Галерея</a></li>
            <li><a href="#education" className="hover:text-white transition">Обучение</a></li>
            <li><a href="#about" className="hover:text-white transition">О мастере</a></li>
            <li><a href="#reviews" className="hover:text-white transition">Отзывы</a></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4 text-goldSoft">Контакты</p>
          <ul className="space-y-2 text-sm font-light text-white/70">
            <li>Пятигорск, ул. 295-й Стрелковой Дивизии, 17</li>
            <li>+7 (000) 000-00-00</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4 text-goldSoft">Мы в соцсетях</p>
          <div className="flex gap-3 text-sm">
            <a href="#" className="w-9 h-9 rounded-full flex items-center justify-center border border-white/20 hover:bg-white/10 transition">IG</a>
            <a href="#" className="w-9 h-9 rounded-full flex items-center justify-center border border-white/20 hover:bg-white/10 transition">VK</a>
            <a href="#" className="w-9 h-9 rounded-full flex items-center justify-center border border-white/20 hover:bg-white/10 transition">TG</a>
          </div>
        </div>
      </div>
      <div className="section-divider mb-8" />
      <p className="text-center text-xs font-light text-white/40">
        © {new Date().getFullYear()} Victoria Sulimova Studio. Все права защищены.
      </p>
    </footer>
  );
}
