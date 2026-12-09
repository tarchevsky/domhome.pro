# Что не перенесено

- [x] Удалить дефолтный `src/app/favicon.ico` (от шаблона Next.js — перебивает иконку `/assets/brand/dom-mark.png`).
- [x] Проверить домен в `SITE_URL`, `public/robots.txt` и `public/sitemap.xml` — переведено на `https://domhome.pro`.
- [x] Заменить `<img>` на `next/image` (`Image`) — предупреждения ESLint `@next/next/no-img-element` убраны.
- [ ] Провести визуальную сверку всех страниц (desktop / tablet / mobile) с `html version` в браузере, особенно раскладки галерей (`linbistro`, `beauty-salon`, `heracles-mural`, `furniture-collection`, `dosaaf-stands`) и лайтбокс.
- [ ] Проверить якорные переходы со смещением под шапку (`/directions/#interiors`, `/projects/#projects-monumental` и т.д.).
- [ ] Удалить папку `html version/` из репозитория после финальной приёмки.
