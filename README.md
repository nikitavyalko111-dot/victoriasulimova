# Victoria Sulimova Studio — сайт

Премиальный многостраничный (одностраничный со секциями) сайт студии маникюра и педикюра.
Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Swiper + React Hook Form.

## Запуск локально

```bash
npm install
npm run dev
```

Откройте http://localhost:3000

## Деплой на Vercel

**Вариант 1 — через сайт vercel.com**
1. Загрузите папку проекта в GitHub-репозиторий (или используйте `vercel` CLI, см. ниже).
2. Зайдите на https://vercel.com → New Project → выберите репозиторий.
3. Vercel сам определит, что это Next.js — просто нажмите Deploy.

**Вариант 2 — через CLI**
```bash
npm install -g vercel
vercel
```
Следуйте подсказкам в терминале — деплой займёт около минуты.

## Перед публикацией обязательно замените

- **Фото** — все блоки с плейсхолдерами (розово-золотой градиент) помечены комментарием
  `ph-mark` / "фото:" — замените на реальные изображения студии, работ, Виктории и дипломов.
  Файлы изображений удобно класть в `/public/images/` и подключать через компонент `next/image`.
- **Телефон / WhatsApp / Telegram / Instagram / VK** — во всех местах, помеченных
  комментарием `ЗАМЕНИТЕ`, сейчас стоят заглушки:
  - `components/Contacts.tsx`
  - `components/Footer.tsx`
  - `components/FloatingButtons.tsx`
- **Стоимость обучения** — редактируемое поле в `components/Education.tsx`
  (`contentEditable`, для реального сайта лучше сделать обычным текстом с нужной ценой).
- **Форма записи** (`components/Booking.tsx`) — сейчас при отправке просто показывает
  окно "Спасибо". Нужно подключить реальную обработку: API-роут Next.js
  (`app/api/booking/route.ts`), Telegram-бота, CRM или сервис вроде Formspree/Getform.
- **Карта** — сейчас встроена карта Яндекс по адресу студии. Проверьте, что виджет
  корректно показывает нужную точку, либо замените на Google Maps Embed.

## Структура проекта

```
app/
  layout.tsx        — шрифты, метатеги, JSON-LD
  page.tsx          — сборка всех секций
  globals.css        — переменные дизайна, эффекты (glass, placeholder, слайдер до/после)
components/
  Nav.tsx            — липкое меню, мобильное меню, тёмная тема
  Hero.tsx
  WhyUs.tsx
  Services.tsx
  Gallery.tsx        — грид + лайтбокс
  BeforeAfter.tsx    — интерактивный слайдер сравнения
  VideoSection.tsx
  Education.tsx
  About.tsx
  Reviews.tsx        — карусель отзывов (Swiper)
  Booking.tsx        — форма записи (React Hook Form)
  Contacts.tsx
  Footer.tsx
  FloatingButtons.tsx
  Preloader.tsx
```

## Дизайн-токены

Цвета, шрифты и радиусы заданы в `tailwind.config.ts` (white / milk / pink / ink / gold)
и подключены в `app/globals.css`. Шрифты — Playfair Display (заголовки), Inter (текст),
Manrope (интерфейс) — подключены через `next/font/google` в `app/layout.tsx`.
