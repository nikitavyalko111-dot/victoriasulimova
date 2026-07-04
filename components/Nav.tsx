'use client';

import { useEffect, useState } from 'react';
import { Moon, Menu, X } from 'lucide-react';

const links = [
  { href: '#home', label: 'Главная' },
  { href: '#services', label: 'Услуги' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#education', label: 'Обучение' },
  { href: '#about', label: 'О мастере' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        solid ? 'bg-milk/85 backdrop-blur-md shadow-[0_1px_0_rgba(27,22,19,.06)]' : ''
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
        <a href="#home" className="font-display text-xl md:text-2xl tracking-wide text-ink">
          Victoria&nbsp;Sulimova
        </a>
        <ul className="hidden lg:flex items-center gap-9 font-utility text-sm text-ink">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:opacity-60 transition">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button
            aria-label="Переключить тёмную тему"
            onClick={() => setDark((d) => !d)}
            className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center border border-ink/20"
          >
            <Moon size={17} />
          </button>
          <a href="#booking" className="btn-primary hidden md:inline-flex">
            Записаться
          </a>
          <button
            aria-label="Меню"
            onClick={() => setOpen(true)}
            className="lg:hidden w-10 h-10 flex items-center justify-center"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      <div
        className={`lg:hidden fixed inset-0 top-0 h-screen w-full glass flex flex-col items-center justify-center gap-8 font-display text-2xl transition-all duration-500 ${
          open ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <button
          aria-label="Закрыть меню"
          onClick={() => setOpen(false)}
          className="absolute top-6 right-6"
        >
          <X size={28} />
        </button>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#booking" onClick={() => setOpen(false)} className="btn-primary mt-4">
          Записаться
        </a>
      </div>
    </header>
  );
}
