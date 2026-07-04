'use client';

import { useEffect, useState } from 'react';
import { Phone, ArrowUp } from 'lucide-react';

export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* ЗАМЕНИТЕ номера на реальные перед публикацией */}
      <a
        href="https://wa.me/70000000000"
        aria-label="Написать в WhatsApp"
        className="fixed left-6 bottom-6 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-transform hover:-translate-y-1 hover:scale-105"
        style={{ background: '#25D366' }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.06-1.33A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.2 14.2c-.22.62-1.28 1.18-1.76 1.24-.45.06-.97.09-1.57-.1-.36-.11-.83-.27-1.43-.53-2.5-1.08-4.13-3.6-4.26-3.77-.13-.17-1.02-1.36-1.02-2.6 0-1.23.65-1.84.88-2.09.22-.25.5-.31.66-.31.17 0 .33 0 .48.01.15.01.36-.06.56.43.22.53.74 1.83.8 1.97.06.13.1.29.02.46-.08.17-.13.28-.26.43-.13.15-.27.34-.39.46-.13.13-.27.27-.11.53.15.25.68 1.12 1.46 1.81 1 .89 1.85 1.16 2.1 1.29.25.13.4.11.55-.07.15-.17.63-.73.8-.98.17-.25.34-.2.56-.12.22.08 1.42.67 1.66.79.25.13.41.19.47.29.07.11.07.61-.15 1.23z" />
        </svg>
      </a>
      <a
        href="tel:+70000000000"
        aria-label="Позвонить"
        className="fixed left-6 bottom-24 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-xl bg-ink transition-transform hover:-translate-y-1 hover:scale-105"
      >
        <Phone size={20} color="#fff" />
      </a>
      <button
        aria-label="Наверх"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed right-6 bottom-6 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-xl bg-white border border-ink/10 transition-all hover:-translate-y-1 hover:scale-105 ${
          visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp size={18} color="#1B1613" />
      </button>
    </>
  );
}
