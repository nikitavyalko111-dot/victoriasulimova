'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-milk flex flex-col items-center justify-center gap-3.5 transition-all duration-700 ${
        hidden ? 'opacity-0 invisible' : 'opacity-100 visible'
      }`}
    >
      <div className="w-[54px] h-[54px] rounded-nail bg-gradient-to-br from-pink to-goldSoft animate-pulse2" />
      <span className="font-utility text-[.72rem] tracking-[.3em] uppercase text-inkSoft">
        Victoria Sulimova Studio
      </span>
    </div>
  );
}
