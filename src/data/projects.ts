export type ProjectCategory = "interiors" | "monumental" | "furniture";

export type GalleryLayout =
  | "default"
  | "linbistro"
  | "beauty"
  | "heracles"
  | "koni"
  | "egypt"
  | "furniture"
  | "dosaaf";

export interface ResponsiveImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
}

export interface GalleryImage extends ResponsiveImage {
  fullSrc: string;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  categoryHref: string;
  categoryLabel: string;
  cardIndex: string;
  positionLabel: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  ogAlt: string;
  tags: string[];
  projectDescription?: string;
  featuredIndex?: string;
  featuredDescription?: string;
  cardImage: ResponsiveImage;
  galleryLayout: GalleryLayout;
  images: GalleryImage[];
  prevSlug: string;
  nextSlug: string;
}

export const SITE_URL = "https://domhome.pro";

export const NAV_ITEMS = [
  { href: "/", label: "Главная" },
  { href: "/projects", label: "Проекты" },
  { href: "/directions", label: "Направления" },
  { href: "/studio", label: "Мастерская" },
  { href: "/contacts", label: "Контакты" },
] as const;

export const PROJECTS: Project[] = [
  {
    "slug": "apartment-design",
    "name": "Проектирование квартир",
    "category": "interiors",
    "categoryHref": "/projects/#projects-interiors",
    "categoryLabel": "Интерьеры",
    "cardIndex": "01",
    "positionLabel": "ПРОЕКТ / 01 — 16",
    "metaTitle": "Проектирование квартир — жилые интерьеры | ДОМЪ",
    "metaDescription": "Подборка жилых интерьеров мастерской ДОМЪ: планировка, отделка и детали обстановки. Фотографии планировочных и декоративных решений для квартир.",
    "ogImage": "/assets/social/apartment-design-1-1536.jpg",
    "ogAlt": "Фотография 1 — Проектирование квартир",
    "tags": [
      "Интерьер",
      "Квартиры",
      "Проектирование"
    ],
    "featuredIndex": "01",
    "featuredDescription": "Подборка проектов жилых интерьеров: планировка, отделка и детали обстановки.",
    "cardImage": {
      "alt": "Фотография 1 — Проектирование квартир",
      "width": 1536,
      "height": 1159,
      "src": "/assets/images/apartment-design-1-800.webp",
      "srcSet": "/assets/images/apartment-design-1-480.webp 480w, /assets/images/apartment-design-1-800.webp 800w, /assets/images/apartment-design-1-1280.webp 1280w, /assets/images/apartment-design-1-1536.webp 1536w"
    },
    "galleryLayout": "default",
    "images": [
      {
        "alt": "Фотография 1 — Проектирование квартир",
        "width": 1536,
        "height": 1159,
        "src": "/assets/images/apartment-design-1-800.webp",
        "srcSet": "/assets/images/apartment-design-1-480.webp 480w, /assets/images/apartment-design-1-800.webp 800w, /assets/images/apartment-design-1-1280.webp 1280w, /assets/images/apartment-design-1-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-design-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — Проектирование квартир",
        "width": 1536,
        "height": 1086,
        "src": "/assets/images/apartment-design-2-800.webp",
        "srcSet": "/assets/images/apartment-design-2-480.webp 480w, /assets/images/apartment-design-2-800.webp 800w, /assets/images/apartment-design-2-1280.webp 1280w, /assets/images/apartment-design-2-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-design-2-1536.webp"
      },
      {
        "alt": "Фотография 3 — Проектирование квартир",
        "width": 1536,
        "height": 895,
        "src": "/assets/images/apartment-design-3-800.webp",
        "srcSet": "/assets/images/apartment-design-3-480.webp 480w, /assets/images/apartment-design-3-800.webp 800w, /assets/images/apartment-design-3-1280.webp 1280w, /assets/images/apartment-design-3-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-design-3-1536.webp"
      },
      {
        "alt": "Фотография 4 — Проектирование квартир",
        "width": 1536,
        "height": 895,
        "src": "/assets/images/apartment-design-4-800.webp",
        "srcSet": "/assets/images/apartment-design-4-480.webp 480w, /assets/images/apartment-design-4-800.webp 800w, /assets/images/apartment-design-4-1280.webp 1280w, /assets/images/apartment-design-4-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-design-4-1536.webp"
      },
      {
        "alt": "Фотография 5 — Проектирование квартир",
        "width": 864,
        "height": 1536,
        "src": "/assets/images/apartment-design-5-800.webp",
        "srcSet": "/assets/images/apartment-design-5-480.webp 480w, /assets/images/apartment-design-5-800.webp 800w, /assets/images/apartment-design-5-864.webp 864w",
        "fullSrc": "/assets/images/apartment-design-5-864.webp"
      },
      {
        "alt": "Фотография 6 — Проектирование квартир",
        "width": 1536,
        "height": 1071,
        "src": "/assets/images/apartment-design-6-800.webp",
        "srcSet": "/assets/images/apartment-design-6-480.webp 480w, /assets/images/apartment-design-6-800.webp 800w, /assets/images/apartment-design-6-1280.webp 1280w, /assets/images/apartment-design-6-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-design-6-1536.webp"
      },
      {
        "alt": "Фотография 7 — Проектирование квартир",
        "width": 1536,
        "height": 1026,
        "src": "/assets/images/apartment-design-7-800.webp",
        "srcSet": "/assets/images/apartment-design-7-480.webp 480w, /assets/images/apartment-design-7-800.webp 800w, /assets/images/apartment-design-7-1280.webp 1280w, /assets/images/apartment-design-7-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-design-7-1536.webp"
      },
      {
        "alt": "Фотография 8 — Проектирование квартир",
        "width": 1536,
        "height": 1227,
        "src": "/assets/images/apartment-design-8-800.webp",
        "srcSet": "/assets/images/apartment-design-8-480.webp 480w, /assets/images/apartment-design-8-800.webp 800w, /assets/images/apartment-design-8-1280.webp 1280w, /assets/images/apartment-design-8-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-design-8-1536.webp"
      },
      {
        "alt": "Фотография 9 — Проектирование квартир",
        "width": 1536,
        "height": 1086,
        "src": "/assets/images/apartment-design-9-800.webp",
        "srcSet": "/assets/images/apartment-design-9-480.webp 480w, /assets/images/apartment-design-9-800.webp 800w, /assets/images/apartment-design-9-1280.webp 1280w, /assets/images/apartment-design-9-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-design-9-1536.webp"
      },
      {
        "alt": "Фотография 10 — Проектирование квартир",
        "width": 1536,
        "height": 1086,
        "src": "/assets/images/apartment-design-10-800.webp",
        "srcSet": "/assets/images/apartment-design-10-480.webp 480w, /assets/images/apartment-design-10-800.webp 800w, /assets/images/apartment-design-10-1280.webp 1280w, /assets/images/apartment-design-10-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-design-10-1536.webp"
      }
    ],
    "prevSlug": "cyclists-mural",
    "nextSlug": "irina-saltykova-apartment"
  },
  {
    "slug": "irina-saltykova-apartment",
    "name": "Квартира Ирины Салтыковой",
    "category": "interiors",
    "categoryHref": "/projects/#projects-interiors",
    "categoryLabel": "Интерьеры",
    "cardIndex": "02",
    "positionLabel": "ПРОЕКТ / 02 — 16",
    "metaTitle": "Интерьер квартиры Ирины Салтыковой из фильма «Брат 2» | ДОМЪ",
    "metaDescription": "Жилой интерьер квартиры Ирины Салтыковой, фигурировавшей в фильме «Брат 2». Фотографии квартиры в портфолио мастерской ДОМЪ.",
    "ogImage": "/assets/social/irina-saltykova-apartment-1-1536.jpg",
    "ogAlt": "Фотография 1 — Квартира Ирины Салтыковой",
    "tags": [
      "Интерьер",
      "Квартира",
      "Проектирование"
    ],
    "featuredIndex": "03",
    "featuredDescription": "Жилой интерьер квартиры Ирины Салтыковой, фигурировавшей в фильме «Брат 2».",
    "cardImage": {
      "alt": "Фотография 1 — Квартира Ирины Салтыковой",
      "width": 1536,
      "height": 1066,
      "src": "/assets/images/irina-saltykova-apartment-1-800.webp",
      "srcSet": "/assets/images/irina-saltykova-apartment-1-480.webp 480w, /assets/images/irina-saltykova-apartment-1-800.webp 800w, /assets/images/irina-saltykova-apartment-1-1280.webp 1280w, /assets/images/irina-saltykova-apartment-1-1536.webp 1536w"
    },
    "galleryLayout": "default",
    "images": [
      {
        "alt": "Фотография 1 — Квартира Ирины Салтыковой",
        "width": 1536,
        "height": 1066,
        "src": "/assets/images/irina-saltykova-apartment-1-800.webp",
        "srcSet": "/assets/images/irina-saltykova-apartment-1-480.webp 480w, /assets/images/irina-saltykova-apartment-1-800.webp 800w, /assets/images/irina-saltykova-apartment-1-1280.webp 1280w, /assets/images/irina-saltykova-apartment-1-1536.webp 1536w",
        "fullSrc": "/assets/images/irina-saltykova-apartment-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — Квартира Ирины Салтыковой",
        "width": 1536,
        "height": 1076,
        "src": "/assets/images/irina-saltykova-apartment-2-800.webp",
        "srcSet": "/assets/images/irina-saltykova-apartment-2-480.webp 480w, /assets/images/irina-saltykova-apartment-2-800.webp 800w, /assets/images/irina-saltykova-apartment-2-1280.webp 1280w, /assets/images/irina-saltykova-apartment-2-1536.webp 1536w",
        "fullSrc": "/assets/images/irina-saltykova-apartment-2-1536.webp"
      },
      {
        "alt": "Фотография 3 — Квартира Ирины Салтыковой",
        "width": 1068,
        "height": 1536,
        "src": "/assets/images/irina-saltykova-apartment-3-800.webp",
        "srcSet": "/assets/images/irina-saltykova-apartment-3-480.webp 480w, /assets/images/irina-saltykova-apartment-3-800.webp 800w, /assets/images/irina-saltykova-apartment-3-1068.webp 1068w",
        "fullSrc": "/assets/images/irina-saltykova-apartment-3-1068.webp"
      },
      {
        "alt": "Фотография 4 — Квартира Ирины Салтыковой",
        "width": 1070,
        "height": 1536,
        "src": "/assets/images/irina-saltykova-apartment-4-800.webp",
        "srcSet": "/assets/images/irina-saltykova-apartment-4-480.webp 480w, /assets/images/irina-saltykova-apartment-4-800.webp 800w, /assets/images/irina-saltykova-apartment-4-1070.webp 1070w",
        "fullSrc": "/assets/images/irina-saltykova-apartment-4-1070.webp"
      },
      {
        "alt": "Фотография 5 — Квартира Ирины Салтыковой",
        "width": 1073,
        "height": 1536,
        "src": "/assets/images/irina-saltykova-apartment-5-800.webp",
        "srcSet": "/assets/images/irina-saltykova-apartment-5-480.webp 480w, /assets/images/irina-saltykova-apartment-5-800.webp 800w, /assets/images/irina-saltykova-apartment-5-1073.webp 1073w",
        "fullSrc": "/assets/images/irina-saltykova-apartment-5-1073.webp"
      },
      {
        "alt": "Фотография 6 — Квартира Ирины Салтыковой",
        "width": 1536,
        "height": 834,
        "src": "/assets/images/irina-saltykova-apartment-6-800.webp",
        "srcSet": "/assets/images/irina-saltykova-apartment-6-480.webp 480w, /assets/images/irina-saltykova-apartment-6-800.webp 800w, /assets/images/irina-saltykova-apartment-6-1280.webp 1280w, /assets/images/irina-saltykova-apartment-6-1536.webp 1536w",
        "fullSrc": "/assets/images/irina-saltykova-apartment-6-1536.webp"
      },
      {
        "alt": "Фотография 7 — Квартира Ирины Салтыковой",
        "width": 1536,
        "height": 828,
        "src": "/assets/images/irina-saltykova-apartment-7-800.webp",
        "srcSet": "/assets/images/irina-saltykova-apartment-7-480.webp 480w, /assets/images/irina-saltykova-apartment-7-800.webp 800w, /assets/images/irina-saltykova-apartment-7-1280.webp 1280w, /assets/images/irina-saltykova-apartment-7-1536.webp 1536w",
        "fullSrc": "/assets/images/irina-saltykova-apartment-7-1536.webp"
      },
      {
        "alt": "Фотография 8 — Квартира Ирины Салтыковой",
        "width": 1536,
        "height": 834,
        "src": "/assets/images/irina-saltykova-apartment-8-800.webp",
        "srcSet": "/assets/images/irina-saltykova-apartment-8-480.webp 480w, /assets/images/irina-saltykova-apartment-8-800.webp 800w, /assets/images/irina-saltykova-apartment-8-1280.webp 1280w, /assets/images/irina-saltykova-apartment-8-1536.webp 1536w",
        "fullSrc": "/assets/images/irina-saltykova-apartment-8-1536.webp"
      },
      {
        "alt": "Фотография 9 — Квартира Ирины Салтыковой",
        "width": 1536,
        "height": 1097,
        "src": "/assets/images/irina-saltykova-apartment-9-800.webp",
        "srcSet": "/assets/images/irina-saltykova-apartment-9-480.webp 480w, /assets/images/irina-saltykova-apartment-9-800.webp 800w, /assets/images/irina-saltykova-apartment-9-1280.webp 1280w, /assets/images/irina-saltykova-apartment-9-1536.webp 1536w",
        "fullSrc": "/assets/images/irina-saltykova-apartment-9-1536.webp"
      }
    ],
    "prevSlug": "apartment-design",
    "nextSlug": "beauty-salon"
  },
  {
    "slug": "beauty-salon",
    "name": "Салон красоты",
    "category": "interiors",
    "categoryHref": "/projects/#projects-interiors",
    "categoryLabel": "Интерьеры",
    "cardIndex": "03",
    "positionLabel": "ПРОЕКТ / 03 — 16",
    "metaTitle": "Интерьер салона красоты — проектирование и зонирование | ДОМЪ",
    "metaDescription": "Проект интерьера салона красоты от мастерской ДОМЪ. Фотографии показывают, как организованы рабочие зоны и как в пространстве работают цвет и мебель.",
    "ogImage": "/assets/social/beauty-salon-1-1536.jpg",
    "ogAlt": "Фотография 1 — Салон красоты",
    "tags": [
      "Интерьер",
      "Предприятие",
      "Проектирование"
    ],
    "featuredIndex": "05",
    "featuredDescription": "Проектирование интерьера и зонирование пространства салона красоты.",
    "cardImage": {
      "alt": "Фотография 1 — Салон красоты",
      "width": 1536,
      "height": 1098,
      "src": "/assets/images/beauty-salon-1-800.webp",
      "srcSet": "/assets/images/beauty-salon-1-480.webp 480w, /assets/images/beauty-salon-1-800.webp 800w, /assets/images/beauty-salon-1-1280.webp 1280w, /assets/images/beauty-salon-1-1536.webp 1536w"
    },
    "galleryLayout": "beauty",
    "images": [
      {
        "alt": "Фотография 1 — Салон красоты",
        "width": 1536,
        "height": 1098,
        "src": "/assets/images/beauty-salon-1-800.webp",
        "srcSet": "/assets/images/beauty-salon-1-480.webp 480w, /assets/images/beauty-salon-1-800.webp 800w, /assets/images/beauty-salon-1-1280.webp 1280w, /assets/images/beauty-salon-1-1536.webp 1536w",
        "fullSrc": "/assets/images/beauty-salon-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — Салон красоты",
        "width": 1095,
        "height": 1536,
        "src": "/assets/images/beauty-salon-2-800.webp",
        "srcSet": "/assets/images/beauty-salon-2-480.webp 480w, /assets/images/beauty-salon-2-800.webp 800w, /assets/images/beauty-salon-2-1095.webp 1095w",
        "fullSrc": "/assets/images/beauty-salon-2-1095.webp"
      },
      {
        "alt": "Фотография 3 — Салон красоты",
        "width": 1536,
        "height": 1108,
        "src": "/assets/images/beauty-salon-3-800.webp",
        "srcSet": "/assets/images/beauty-salon-3-480.webp 480w, /assets/images/beauty-salon-3-800.webp 800w, /assets/images/beauty-salon-3-1280.webp 1280w, /assets/images/beauty-salon-3-1536.webp 1536w",
        "fullSrc": "/assets/images/beauty-salon-3-1536.webp"
      },
      {
        "alt": "Фотография 4 — Салон красоты",
        "width": 1536,
        "height": 1097,
        "src": "/assets/images/beauty-salon-4-800.webp",
        "srcSet": "/assets/images/beauty-salon-4-480.webp 480w, /assets/images/beauty-salon-4-800.webp 800w, /assets/images/beauty-salon-4-1280.webp 1280w, /assets/images/beauty-salon-4-1536.webp 1536w",
        "fullSrc": "/assets/images/beauty-salon-4-1536.webp"
      },
      {
        "alt": "Фотография 5 — Салон красоты",
        "width": 1536,
        "height": 1095,
        "src": "/assets/images/beauty-salon-5-800.webp",
        "srcSet": "/assets/images/beauty-salon-5-480.webp 480w, /assets/images/beauty-salon-5-800.webp 800w, /assets/images/beauty-salon-5-1280.webp 1280w, /assets/images/beauty-salon-5-1536.webp 1536w",
        "fullSrc": "/assets/images/beauty-salon-5-1536.webp"
      }
    ],
    "prevSlug": "irina-saltykova-apartment",
    "nextSlug": "linbistro"
  },
  {
    "slug": "apartment-egypt",
    "name": "Квартира в египетском стиле",
    "category": "interiors",
    "categoryHref": "/projects/#projects-interiors",
    "categoryLabel": "Интерьеры",
    "cardIndex": "04",
    "positionLabel": "ПРОЕКТ / 04 — 16",
    "metaTitle": "Квартира в египетском стиле — проект интерьера | ДОМЪ",
    "metaDescription": "Квартира в египетском стиле в портфолио мастерской ДОМЪ. В галерее — общие виды комнат, отделка и декоративные детали жилого интерьера.",
    "ogImage": "/assets/social/apartment-egypt-1-1536.jpg",
    "ogAlt": "Фотография 1 — Квартира в египетском стиле",
    "tags": [
      "Интерьер",
      "Квартира",
      "Проектирование"
    ],
    "cardImage": {
      "alt": "Фотография 1 — Квартира в египетском стиле",
      "width": 1536,
      "height": 996,
      "src": "/assets/images/apartment-egypt-1-800.webp",
      "srcSet": "/assets/images/apartment-egypt-1-480.webp 480w, /assets/images/apartment-egypt-1-800.webp 800w, /assets/images/apartment-egypt-1-1280.webp 1280w, /assets/images/apartment-egypt-1-1536.webp 1536w"
    },
    "galleryLayout": "egypt",
    "images": [
      {
        "alt": "Фотография 1 — Квартира в египетском стиле",
        "width": 1536,
        "height": 996,
        "src": "/assets/images/apartment-egypt-1-800.webp",
        "srcSet": "/assets/images/apartment-egypt-1-480.webp 480w, /assets/images/apartment-egypt-1-800.webp 800w, /assets/images/apartment-egypt-1-1280.webp 1280w, /assets/images/apartment-egypt-1-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-egypt-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — Квартира в египетском стиле",
        "width": 1103,
        "height": 1536,
        "src": "/assets/images/apartment-egypt-2-800.webp",
        "srcSet": "/assets/images/apartment-egypt-2-480.webp 480w, /assets/images/apartment-egypt-2-800.webp 800w, /assets/images/apartment-egypt-2-1103.webp 1103w",
        "fullSrc": "/assets/images/apartment-egypt-2-1103.webp"
      },
      {
        "alt": "Фотография 3 — Квартира в египетском стиле",
        "width": 996,
        "height": 1536,
        "src": "/assets/images/apartment-egypt-3-800.webp",
        "srcSet": "/assets/images/apartment-egypt-3-480.webp 480w, /assets/images/apartment-egypt-3-800.webp 800w, /assets/images/apartment-egypt-3-996.webp 996w",
        "fullSrc": "/assets/images/apartment-egypt-3-996.webp"
      },
      {
        "alt": "Фотография 4 — Квартира в египетском стиле",
        "width": 986,
        "height": 1536,
        "src": "/assets/images/apartment-egypt-4-800.webp",
        "srcSet": "/assets/images/apartment-egypt-4-480.webp 480w, /assets/images/apartment-egypt-4-800.webp 800w, /assets/images/apartment-egypt-4-986.webp 986w",
        "fullSrc": "/assets/images/apartment-egypt-4-986.webp"
      },
      {
        "alt": "Фотография 5 — Квартира в египетском стиле",
        "width": 1001,
        "height": 1536,
        "src": "/assets/images/apartment-egypt-5-800.webp",
        "srcSet": "/assets/images/apartment-egypt-5-480.webp 480w, /assets/images/apartment-egypt-5-800.webp 800w, /assets/images/apartment-egypt-5-1001.webp 1001w",
        "fullSrc": "/assets/images/apartment-egypt-5-1001.webp"
      },
      {
        "alt": "Фотография 6 — Квартира в египетском стиле",
        "width": 1001,
        "height": 1536,
        "src": "/assets/images/apartment-egypt-6-800.webp",
        "srcSet": "/assets/images/apartment-egypt-6-480.webp 480w, /assets/images/apartment-egypt-6-800.webp 800w, /assets/images/apartment-egypt-6-1001.webp 1001w",
        "fullSrc": "/assets/images/apartment-egypt-6-1001.webp"
      },
      {
        "alt": "Фотография 7 — Квартира в египетском стиле",
        "width": 996,
        "height": 1536,
        "src": "/assets/images/apartment-egypt-7-800.webp",
        "srcSet": "/assets/images/apartment-egypt-7-480.webp 480w, /assets/images/apartment-egypt-7-800.webp 800w, /assets/images/apartment-egypt-7-996.webp 996w",
        "fullSrc": "/assets/images/apartment-egypt-7-996.webp"
      },
      {
        "alt": "Фотография 8 — Квартира в египетском стиле",
        "width": 1536,
        "height": 998,
        "src": "/assets/images/apartment-egypt-8-800.webp",
        "srcSet": "/assets/images/apartment-egypt-8-480.webp 480w, /assets/images/apartment-egypt-8-800.webp 800w, /assets/images/apartment-egypt-8-1280.webp 1280w, /assets/images/apartment-egypt-8-1536.webp 1536w",
        "fullSrc": "/assets/images/apartment-egypt-8-1536.webp"
      }
    ],
    "prevSlug": "ester-bar",
    "nextSlug": "dosaaf-stands"
  },
  {
    "slug": "restaurant-fresco",
    "name": "Росписи и живопись в ресторанах",
    "category": "interiors",
    "categoryHref": "/projects/#projects-interiors",
    "categoryLabel": "Интерьеры",
    "cardIndex": "05",
    "positionLabel": "ПРОЕКТ / 05 — 16",
    "metaTitle": "Росписи и живопись в ресторанах — оформление интерьеров | ДОМЪ",
    "metaDescription": "Подборка росписей, фресок и живописных работ мастерской ДОМЪ в ресторанных интерьерах. Фотографии произведений в архитектурной среде.",
    "ogImage": "/assets/social/restaurant-fresco-1-1800.jpg",
    "ogAlt": "Фотография 1 — Росписи и живопись в ресторанах",
    "tags": [
      "Интерьер",
      "Фреска",
      "Ресторан"
    ],
    "cardImage": {
      "alt": "Фотография 1 — Росписи и живопись в ресторанах",
      "width": 2048,
      "height": 1155,
      "src": "/assets/images/restaurant-fresco-1-800.webp",
      "srcSet": "/assets/images/restaurant-fresco-1-480.webp 480w, /assets/images/restaurant-fresco-1-800.webp 800w, /assets/images/restaurant-fresco-1-1280.webp 1280w, /assets/images/restaurant-fresco-1-1800.webp 1800w"
    },
    "galleryLayout": "default",
    "images": [
      {
        "alt": "Фотография 1 — Росписи и живопись в ресторанах",
        "width": 2048,
        "height": 1155,
        "src": "/assets/images/restaurant-fresco-1-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-1-480.webp 480w, /assets/images/restaurant-fresco-1-800.webp 800w, /assets/images/restaurant-fresco-1-1280.webp 1280w, /assets/images/restaurant-fresco-1-1800.webp 1800w",
        "fullSrc": "/assets/images/restaurant-fresco-1-1800.webp"
      },
      {
        "alt": "Фотография 2 — Росписи и живопись в ресторанах",
        "width": 2048,
        "height": 1155,
        "src": "/assets/images/restaurant-fresco-2-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-2-480.webp 480w, /assets/images/restaurant-fresco-2-800.webp 800w, /assets/images/restaurant-fresco-2-1280.webp 1280w, /assets/images/restaurant-fresco-2-1800.webp 1800w",
        "fullSrc": "/assets/images/restaurant-fresco-2-1800.webp"
      },
      {
        "alt": "Фотография 3 — Росписи и живопись в ресторанах",
        "width": 1536,
        "height": 1024,
        "src": "/assets/images/restaurant-fresco-3-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-3-480.webp 480w, /assets/images/restaurant-fresco-3-800.webp 800w, /assets/images/restaurant-fresco-3-1280.webp 1280w, /assets/images/restaurant-fresco-3-1536.webp 1536w",
        "fullSrc": "/assets/images/restaurant-fresco-3-1536.webp"
      },
      {
        "alt": "Фотография 4 — Росписи и живопись в ресторанах",
        "width": 1536,
        "height": 1024,
        "src": "/assets/images/restaurant-fresco-4-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-4-480.webp 480w, /assets/images/restaurant-fresco-4-800.webp 800w, /assets/images/restaurant-fresco-4-1280.webp 1280w, /assets/images/restaurant-fresco-4-1536.webp 1536w",
        "fullSrc": "/assets/images/restaurant-fresco-4-1536.webp"
      },
      {
        "alt": "Фотография 5 — Росписи и живопись в ресторанах",
        "width": 1280,
        "height": 853,
        "src": "/assets/images/restaurant-fresco-5-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-5-480.webp 480w, /assets/images/restaurant-fresco-5-800.webp 800w, /assets/images/restaurant-fresco-5-1280.webp 1280w",
        "fullSrc": "/assets/images/restaurant-fresco-5-1280.webp"
      },
      {
        "alt": "Фотография 6 — Росписи и живопись в ресторанах",
        "width": 1280,
        "height": 853,
        "src": "/assets/images/restaurant-fresco-6-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-6-480.webp 480w, /assets/images/restaurant-fresco-6-800.webp 800w, /assets/images/restaurant-fresco-6-1280.webp 1280w",
        "fullSrc": "/assets/images/restaurant-fresco-6-1280.webp"
      },
      {
        "alt": "Фотография 7 — Росписи и живопись в ресторанах",
        "width": 893,
        "height": 596,
        "src": "/assets/images/restaurant-fresco-7-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-7-480.webp 480w, /assets/images/restaurant-fresco-7-800.webp 800w, /assets/images/restaurant-fresco-7-893.webp 893w",
        "fullSrc": "/assets/images/restaurant-fresco-7-893.webp"
      },
      {
        "alt": "Фотография 8 — Росписи и живопись в ресторанах",
        "width": 895,
        "height": 600,
        "src": "/assets/images/restaurant-fresco-8-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-8-480.webp 480w, /assets/images/restaurant-fresco-8-800.webp 800w, /assets/images/restaurant-fresco-8-895.webp 895w",
        "fullSrc": "/assets/images/restaurant-fresco-8-895.webp"
      },
      {
        "alt": "Фотография 9 — Росписи и живопись в ресторанах",
        "width": 892,
        "height": 588,
        "src": "/assets/images/restaurant-fresco-9-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-9-480.webp 480w, /assets/images/restaurant-fresco-9-800.webp 800w, /assets/images/restaurant-fresco-9-892.webp 892w",
        "fullSrc": "/assets/images/restaurant-fresco-9-892.webp"
      },
      {
        "alt": "Фотография 10 — Росписи и живопись в ресторанах",
        "width": 894,
        "height": 587,
        "src": "/assets/images/restaurant-fresco-10-800.webp",
        "srcSet": "/assets/images/restaurant-fresco-10-480.webp 480w, /assets/images/restaurant-fresco-10-800.webp 800w, /assets/images/restaurant-fresco-10-894.webp 894w",
        "fullSrc": "/assets/images/restaurant-fresco-10-894.webp"
      },
      {
        "alt": "Фотография 11 — Росписи и живопись в ресторанах",
        "width": 600,
        "height": 892,
        "src": "/assets/images/restaurant-fresco-11-600.webp",
        "srcSet": "/assets/images/restaurant-fresco-11-480.webp 480w, /assets/images/restaurant-fresco-11-600.webp 600w",
        "fullSrc": "/assets/images/restaurant-fresco-11-600.webp"
      }
    ],
    "prevSlug": "prometheus-liberation",
    "nextSlug": "furniture-collection"
  },
  {
    "slug": "linbistro",
    "name": "Linbistro",
    "category": "interiors",
    "categoryHref": "/projects/#projects-interiors",
    "categoryLabel": "Интерьеры",
    "cardIndex": "06",
    "positionLabel": "ПРОЕКТ / 06 — 16",
    "metaTitle": "Linbistro — художественное оформление ресторана | ДОМЪ",
    "metaDescription": "Проект художественного оформления Linbistro. Фотографии показывают, как работы мастерской ДОМЪ взаимодействуют с интерьером ресторана.",
    "ogImage": "/assets/social/linbistro-1-1536.jpg",
    "ogAlt": "Фотография 1 — Linbistro",
    "tags": [
      "Художественное оформление",
      "Ресторан"
    ],
    "cardImage": {
      "alt": "Фотография 1 — Linbistro",
      "width": 1536,
      "height": 1024,
      "src": "/assets/images/linbistro-1-800.webp",
      "srcSet": "/assets/images/linbistro-1-480.webp 480w, /assets/images/linbistro-1-800.webp 800w, /assets/images/linbistro-1-1280.webp 1280w, /assets/images/linbistro-1-1536.webp 1536w"
    },
    "galleryLayout": "linbistro",
    "images": [
      {
        "alt": "Фотография 1 — Linbistro",
        "width": 1536,
        "height": 1024,
        "src": "/assets/images/linbistro-1-800.webp",
        "srcSet": "/assets/images/linbistro-1-480.webp 480w, /assets/images/linbistro-1-800.webp 800w, /assets/images/linbistro-1-1280.webp 1280w, /assets/images/linbistro-1-1536.webp 1536w",
        "fullSrc": "/assets/images/linbistro-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — Linbistro",
        "width": 1536,
        "height": 1024,
        "src": "/assets/images/linbistro-2-800.webp",
        "srcSet": "/assets/images/linbistro-2-480.webp 480w, /assets/images/linbistro-2-800.webp 800w, /assets/images/linbistro-2-1280.webp 1280w, /assets/images/linbistro-2-1536.webp 1536w",
        "fullSrc": "/assets/images/linbistro-2-1536.webp"
      },
      {
        "alt": "Фотография 3 — Linbistro",
        "width": 1536,
        "height": 1102,
        "src": "/assets/images/linbistro-3-800.webp",
        "srcSet": "/assets/images/linbistro-3-480.webp 480w, /assets/images/linbistro-3-800.webp 800w, /assets/images/linbistro-3-1280.webp 1280w, /assets/images/linbistro-3-1536.webp 1536w",
        "fullSrc": "/assets/images/linbistro-3-1536.webp"
      },
      {
        "alt": "Фотография 4 — Linbistro",
        "width": 1024,
        "height": 1536,
        "src": "/assets/images/linbistro-4-800.webp",
        "srcSet": "/assets/images/linbistro-4-480.webp 480w, /assets/images/linbistro-4-800.webp 800w, /assets/images/linbistro-4-1024.webp 1024w",
        "fullSrc": "/assets/images/linbistro-4-1024.webp"
      }
    ],
    "prevSlug": "beauty-salon",
    "nextSlug": "ester-bar"
  },
  {
    "slug": "ester-bar",
    "name": "Ester bar",
    "category": "interiors",
    "categoryHref": "/projects/#projects-interiors",
    "categoryLabel": "Интерьеры",
    "cardIndex": "07",
    "positionLabel": "ПРОЕКТ / 07 — 16",
    "metaTitle": "Ester bar — художественное оформление интерьера | ДОМЪ",
    "metaDescription": "Художественное оформление Ester bar в портфолио мастерской ДОМЪ. Фотографии произведений в пространстве заведения.",
    "ogImage": "/assets/social/ester-bar-1-1536.jpg",
    "ogAlt": "Фотография 1 — Ester bar",
    "tags": [
      "Художественное оформление",
      "Ресторан"
    ],
    "cardImage": {
      "alt": "Фотография 1 — Ester bar",
      "width": 1536,
      "height": 1024,
      "src": "/assets/images/ester-bar-1-800.webp",
      "srcSet": "/assets/images/ester-bar-1-480.webp 480w, /assets/images/ester-bar-1-800.webp 800w, /assets/images/ester-bar-1-1280.webp 1280w, /assets/images/ester-bar-1-1536.webp 1536w"
    },
    "galleryLayout": "default",
    "images": [
      {
        "alt": "Фотография 1 — Ester bar",
        "width": 1536,
        "height": 1024,
        "src": "/assets/images/ester-bar-1-800.webp",
        "srcSet": "/assets/images/ester-bar-1-480.webp 480w, /assets/images/ester-bar-1-800.webp 800w, /assets/images/ester-bar-1-1280.webp 1280w, /assets/images/ester-bar-1-1536.webp 1536w",
        "fullSrc": "/assets/images/ester-bar-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — Ester bar",
        "width": 1536,
        "height": 1024,
        "src": "/assets/images/ester-bar-2-800.webp",
        "srcSet": "/assets/images/ester-bar-2-480.webp 480w, /assets/images/ester-bar-2-800.webp 800w, /assets/images/ester-bar-2-1280.webp 1280w, /assets/images/ester-bar-2-1536.webp 1536w",
        "fullSrc": "/assets/images/ester-bar-2-1536.webp"
      },
      {
        "alt": "Фотография 3 — Ester bar",
        "width": 1536,
        "height": 1024,
        "src": "/assets/images/ester-bar-3-800.webp",
        "srcSet": "/assets/images/ester-bar-3-480.webp 480w, /assets/images/ester-bar-3-800.webp 800w, /assets/images/ester-bar-3-1280.webp 1280w, /assets/images/ester-bar-3-1536.webp 1536w",
        "fullSrc": "/assets/images/ester-bar-3-1536.webp"
      },
      {
        "alt": "Фотография 4 — Ester bar",
        "width": 1536,
        "height": 1024,
        "src": "/assets/images/ester-bar-4-800.webp",
        "srcSet": "/assets/images/ester-bar-4-480.webp 480w, /assets/images/ester-bar-4-800.webp 800w, /assets/images/ester-bar-4-1280.webp 1280w, /assets/images/ester-bar-4-1536.webp 1536w",
        "fullSrc": "/assets/images/ester-bar-4-1536.webp"
      }
    ],
    "prevSlug": "linbistro",
    "nextSlug": "apartment-egypt"
  },
  {
    "slug": "dosaaf-stands",
    "name": "Отделение ДОСААФ",
    "category": "monumental",
    "categoryHref": "/projects/#projects-monumental",
    "categoryLabel": "Монументальное искусство",
    "cardIndex": "08",
    "positionLabel": "ПРОЕКТ / 08 — 16",
    "metaTitle": "Отделение ДОСААФ — интерьер и монументальная картина | ДОМЪ",
    "metaDescription": "Дизайн-проект обновлённого отделения ДОСААФ. Монументальная картина интегрирована в архитектуру интерьера. Галерея проекта мастерской ДОМЪ.",
    "ogImage": "/assets/social/dosaaf-stands-1-1536.jpg",
    "ogAlt": "Фотография 1 — Отделение ДОСААФ",
    "tags": [
      "Искусство",
      "Монументальное произведение",
      "Проектирование"
    ],
    "projectDescription": "Дизайн-проект обновленного отделения ДОСААФ с созданием специальной монументальной композиции",
    "featuredIndex": "02",
    "featuredDescription": "Дизайн-проект обновлённого отделения ДОСААФ с интегрированной в пространство монументальной картиной.",
    "cardImage": {
      "alt": "Фотография 2 — Отделение ДОСААФ",
      "width": 1536,
      "height": 864,
      "src": "/assets/images/dosaaf-stands-2-800.webp",
      "srcSet": "/assets/images/dosaaf-stands-2-480.webp 480w, /assets/images/dosaaf-stands-2-800.webp 800w, /assets/images/dosaaf-stands-2-1280.webp 1280w, /assets/images/dosaaf-stands-2-1536.webp 1536w"
    },
    "galleryLayout": "dosaaf",
    "images": [
      {
        "alt": "Фотография 1 — Отделение ДОСААФ",
        "width": 1536,
        "height": 1031,
        "src": "/assets/images/dosaaf-stands-1-800.webp",
        "srcSet": "/assets/images/dosaaf-stands-1-480.webp 480w, /assets/images/dosaaf-stands-1-800.webp 800w, /assets/images/dosaaf-stands-1-1280.webp 1280w, /assets/images/dosaaf-stands-1-1536.webp 1536w",
        "fullSrc": "/assets/images/dosaaf-stands-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — Отделение ДОСААФ",
        "width": 1536,
        "height": 864,
        "src": "/assets/images/dosaaf-stands-2-800.webp",
        "srcSet": "/assets/images/dosaaf-stands-2-480.webp 480w, /assets/images/dosaaf-stands-2-800.webp 800w, /assets/images/dosaaf-stands-2-1280.webp 1280w, /assets/images/dosaaf-stands-2-1536.webp 1536w",
        "fullSrc": "/assets/images/dosaaf-stands-2-1536.webp"
      },
      {
        "alt": "Фотография 3 — Отделение ДОСААФ",
        "width": 1536,
        "height": 864,
        "src": "/assets/images/dosaaf-stands-3-800.webp",
        "srcSet": "/assets/images/dosaaf-stands-3-480.webp 480w, /assets/images/dosaaf-stands-3-800.webp 800w, /assets/images/dosaaf-stands-3-1280.webp 1280w, /assets/images/dosaaf-stands-3-1536.webp 1536w",
        "fullSrc": "/assets/images/dosaaf-stands-3-1536.webp"
      }
    ],
    "prevSlug": "apartment-egypt",
    "nextSlug": "cathedral-dome"
  },
  {
    "slug": "cathedral-dome",
    "name": "Роспись храма Христа Спасителя",
    "category": "monumental",
    "categoryHref": "/projects/#projects-monumental",
    "categoryLabel": "Монументальное искусство",
    "cardIndex": "09",
    "positionLabel": "ПРОЕКТ / 09 — 16",
    "metaTitle": "Роспись купола храма Христа Спасителя | ДОМЪ",
    "metaDescription": "Проектирование росписей купола храма Христа Спасителя и выполнение отдельных фрагментов. Галерея монументальной живописи мастерской ДОМЪ.",
    "ogImage": "/assets/social/cathedral-dome-1-891.jpg",
    "ogAlt": "Фотография 8 — Роспись храма Христа Спасителя",
    "tags": [
      "Интерьер",
      "Храм",
      "Монументальное произведение"
    ],
    "featuredIndex": "04",
    "featuredDescription": "Проектирование росписей купола храма Христа Спасителя и выполнение отдельных фрагментов росписи.",
    "cardImage": {
      "alt": "Фотография 8 — Роспись храма Христа Спасителя",
      "width": 891,
      "height": 588,
      "src": "/assets/images/cathedral-dome-1-800.webp",
      "srcSet": "/assets/images/cathedral-dome-1-480.webp 480w, /assets/images/cathedral-dome-1-800.webp 800w, /assets/images/cathedral-dome-1-891.webp 891w"
    },
    "galleryLayout": "default",
    "images": [
      {
        "alt": "Фотография 8 — Роспись храма Христа Спасителя",
        "width": 891,
        "height": 588,
        "src": "/assets/images/cathedral-dome-1-800.webp",
        "srcSet": "/assets/images/cathedral-dome-1-480.webp 480w, /assets/images/cathedral-dome-1-800.webp 800w, /assets/images/cathedral-dome-1-891.webp 891w",
        "fullSrc": "/assets/images/cathedral-dome-1-891.webp"
      },
      {
        "alt": "Фотография 1 — Роспись храма Христа Спасителя",
        "width": 592,
        "height": 903,
        "src": "/assets/images/cathedral-dome-2-592.webp",
        "srcSet": "/assets/images/cathedral-dome-2-480.webp 480w, /assets/images/cathedral-dome-2-592.webp 592w",
        "fullSrc": "/assets/images/cathedral-dome-2-592.webp"
      },
      {
        "alt": "Фотография 2 — Роспись храма Христа Спасителя",
        "width": 598,
        "height": 893,
        "src": "/assets/images/cathedral-dome-3-598.webp",
        "srcSet": "/assets/images/cathedral-dome-3-480.webp 480w, /assets/images/cathedral-dome-3-598.webp 598w",
        "fullSrc": "/assets/images/cathedral-dome-3-598.webp"
      },
      {
        "alt": "Фотография 3 — Роспись храма Христа Спасителя",
        "width": 597,
        "height": 892,
        "src": "/assets/images/cathedral-dome-4-597.webp",
        "srcSet": "/assets/images/cathedral-dome-4-480.webp 480w, /assets/images/cathedral-dome-4-597.webp 597w",
        "fullSrc": "/assets/images/cathedral-dome-4-597.webp"
      },
      {
        "alt": "Фотография 4 — Роспись храма Христа Спасителя",
        "width": 880,
        "height": 595,
        "src": "/assets/images/cathedral-dome-5-800.webp",
        "srcSet": "/assets/images/cathedral-dome-5-480.webp 480w, /assets/images/cathedral-dome-5-800.webp 800w, /assets/images/cathedral-dome-5-880.webp 880w",
        "fullSrc": "/assets/images/cathedral-dome-5-880.webp"
      },
      {
        "alt": "Фотография 5 — Роспись храма Христа Спасителя",
        "width": 894,
        "height": 596,
        "src": "/assets/images/cathedral-dome-6-800.webp",
        "srcSet": "/assets/images/cathedral-dome-6-480.webp 480w, /assets/images/cathedral-dome-6-800.webp 800w, /assets/images/cathedral-dome-6-894.webp 894w",
        "fullSrc": "/assets/images/cathedral-dome-6-894.webp"
      },
      {
        "alt": "Фотография 6 — Роспись храма Христа Спасителя",
        "width": 892,
        "height": 594,
        "src": "/assets/images/cathedral-dome-7-800.webp",
        "srcSet": "/assets/images/cathedral-dome-7-480.webp 480w, /assets/images/cathedral-dome-7-800.webp 800w, /assets/images/cathedral-dome-7-892.webp 892w",
        "fullSrc": "/assets/images/cathedral-dome-7-892.webp"
      },
      {
        "alt": "Фотография 7 — Роспись храма Христа Спасителя",
        "width": 893,
        "height": 594,
        "src": "/assets/images/cathedral-dome-8-800.webp",
        "srcSet": "/assets/images/cathedral-dome-8-480.webp 480w, /assets/images/cathedral-dome-8-800.webp 800w, /assets/images/cathedral-dome-8-893.webp 893w",
        "fullSrc": "/assets/images/cathedral-dome-8-893.webp"
      },
      {
        "alt": "Фотография 9 — Роспись храма Христа Спасителя",
        "width": 881,
        "height": 595,
        "src": "/assets/images/cathedral-dome-9-800.webp",
        "srcSet": "/assets/images/cathedral-dome-9-480.webp 480w, /assets/images/cathedral-dome-9-800.webp 800w, /assets/images/cathedral-dome-9-881.webp 881w",
        "fullSrc": "/assets/images/cathedral-dome-9-881.webp"
      }
    ],
    "prevSlug": "dosaaf-stands",
    "nextSlug": "heracles-mural"
  },
  {
    "slug": "dead-christ",
    "name": "«Мёртвый Христос»",
    "category": "monumental",
    "categoryHref": "/projects/#projects-monumental",
    "categoryLabel": "Монументальное искусство",
    "cardIndex": "10",
    "positionLabel": "ПРОЕКТ / 10 — 16",
    "metaTitle": "«Мёртвый Христос» — фреска по Мантенье | ДОМЪ",
    "metaDescription": "«Мёртвый Христос» — фреска по мотивам произведения Андреа Мантеньи. Фотографии работы в портфолио монументальной живописи мастерской ДОМЪ.",
    "ogImage": "/assets/social/dead-christ-1-1221.jpg",
    "ogAlt": "Фотография 1 — «Мёртвый Христос»",
    "tags": [
      "Искусство",
      "Фреска",
      "Мантенья"
    ],
    "cardImage": {
      "alt": "Фотография 1 — «Мёртвый Христос»",
      "width": 1221,
      "height": 1024,
      "src": "/assets/images/dead-christ-1-800.webp",
      "srcSet": "/assets/images/dead-christ-1-480.webp 480w, /assets/images/dead-christ-1-800.webp 800w, /assets/images/dead-christ-1-1221.webp 1221w"
    },
    "galleryLayout": "default",
    "images": [
      {
        "alt": "Фотография 1 — «Мёртвый Христос»",
        "width": 1221,
        "height": 1024,
        "src": "/assets/images/dead-christ-1-800.webp",
        "srcSet": "/assets/images/dead-christ-1-480.webp 480w, /assets/images/dead-christ-1-800.webp 800w, /assets/images/dead-christ-1-1221.webp 1221w",
        "fullSrc": "/assets/images/dead-christ-1-1221.webp"
      },
      {
        "alt": "Фотография 2 — «Мёртвый Христос»",
        "width": 1280,
        "height": 765,
        "src": "/assets/images/dead-christ-2-800.webp",
        "srcSet": "/assets/images/dead-christ-2-480.webp 480w, /assets/images/dead-christ-2-800.webp 800w, /assets/images/dead-christ-2-1280.webp 1280w",
        "fullSrc": "/assets/images/dead-christ-2-1280.webp"
      },
      {
        "alt": "Фотография 3 — «Мёртвый Христос»",
        "width": 1280,
        "height": 922,
        "src": "/assets/images/dead-christ-3-800.webp",
        "srcSet": "/assets/images/dead-christ-3-480.webp 480w, /assets/images/dead-christ-3-800.webp 800w, /assets/images/dead-christ-3-1280.webp 1280w",
        "fullSrc": "/assets/images/dead-christ-3-1280.webp"
      }
    ],
    "prevSlug": "furniture-collection",
    "nextSlug": "cyclists-mural"
  },
  {
    "slug": "koni-diomeda",
    "name": "«Кони Диомеда»",
    "category": "monumental",
    "categoryHref": "/projects/#projects-monumental",
    "categoryLabel": "Монументальное искусство",
    "cardIndex": "11",
    "positionLabel": "ПРОЕКТ / 11 — 16",
    "metaTitle": "«Кони Диомеда» — живопись в портфолио мастерской ДОМЪ",
    "metaDescription": "«Кони Диомеда» — живописная работа из раздела «Искусство». Репродукции проекта в портфолио архитектурно-монументальной мастерской ДОМЪ.",
    "ogImage": "/assets/social/koni-diomeda-1-1536.jpg",
    "ogAlt": "Фотография 1 — «Кони Диомеда»",
    "tags": [
      "Искусство",
      "Живопись"
    ],
    "cardImage": {
      "alt": "Фотография 1 — «Кони Диомеда»",
      "width": 1536,
      "height": 1157,
      "src": "/assets/images/koni-diomeda-1-800.webp",
      "srcSet": "/assets/images/koni-diomeda-1-480.webp 480w, /assets/images/koni-diomeda-1-800.webp 800w, /assets/images/koni-diomeda-1-1280.webp 1280w, /assets/images/koni-diomeda-1-1536.webp 1536w"
    },
    "galleryLayout": "koni",
    "images": [
      {
        "alt": "Фотография 1 — «Кони Диомеда»",
        "width": 1536,
        "height": 1157,
        "src": "/assets/images/koni-diomeda-1-800.webp",
        "srcSet": "/assets/images/koni-diomeda-1-480.webp 480w, /assets/images/koni-diomeda-1-800.webp 800w, /assets/images/koni-diomeda-1-1280.webp 1280w, /assets/images/koni-diomeda-1-1536.webp 1536w",
        "fullSrc": "/assets/images/koni-diomeda-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — «Кони Диомеда»",
        "width": 1536,
        "height": 1152,
        "src": "/assets/images/koni-diomeda-2-800.webp",
        "srcSet": "/assets/images/koni-diomeda-2-480.webp 480w, /assets/images/koni-diomeda-2-800.webp 800w, /assets/images/koni-diomeda-2-1280.webp 1280w, /assets/images/koni-diomeda-2-1536.webp 1536w",
        "fullSrc": "/assets/images/koni-diomeda-2-1536.webp"
      }
    ],
    "prevSlug": "heracles-mural",
    "nextSlug": "prometheus-liberation"
  },
  {
    "slug": "prometheus-liberation",
    "name": "«Освобождение Прометея»",
    "category": "monumental",
    "categoryHref": "/projects/#projects-monumental",
    "categoryLabel": "Монументальное искусство",
    "cardIndex": "12",
    "positionLabel": "ПРОЕКТ / 12 — 16",
    "metaTitle": "«Освобождение Прометея» — живопись | ДОМЪ",
    "metaDescription": "«Освобождение Прометея» — живописная работа в портфолио мастерской ДОМЪ. Изображение произведения и другие проекты в разделе «Искусство».",
    "ogImage": "/assets/social/prometheus-liberation-1-1536.jpg",
    "ogAlt": "Фотография 1 — «Освобождение Прометея»",
    "tags": [
      "Искусство",
      "Живопись"
    ],
    "cardImage": {
      "alt": "Фотография 1 — «Освобождение Прометея»",
      "width": 1536,
      "height": 1152,
      "src": "/assets/images/prometheus-liberation-1-800.webp",
      "srcSet": "/assets/images/prometheus-liberation-1-480.webp 480w, /assets/images/prometheus-liberation-1-800.webp 800w, /assets/images/prometheus-liberation-1-1280.webp 1280w, /assets/images/prometheus-liberation-1-1536.webp 1536w"
    },
    "galleryLayout": "default",
    "images": [
      {
        "alt": "Фотография 1 — «Освобождение Прометея»",
        "width": 1536,
        "height": 1152,
        "src": "/assets/images/prometheus-liberation-1-800.webp",
        "srcSet": "/assets/images/prometheus-liberation-1-480.webp 480w, /assets/images/prometheus-liberation-1-800.webp 800w, /assets/images/prometheus-liberation-1-1280.webp 1280w, /assets/images/prometheus-liberation-1-1536.webp 1536w",
        "fullSrc": "/assets/images/prometheus-liberation-1-1536.webp"
      }
    ],
    "prevSlug": "koni-diomeda",
    "nextSlug": "restaurant-fresco"
  },
  {
    "slug": "heracles-mural",
    "name": "«Геракл стреляющий из лука»",
    "category": "monumental",
    "categoryHref": "/projects/#projects-monumental",
    "categoryLabel": "Монументальное искусство",
    "cardIndex": "13",
    "positionLabel": "ПРОЕКТ / 13 — 16",
    "metaTitle": "«Геракл стреляющий из лука» — монументальная живопись | ДОМЪ",
    "metaDescription": "«Геракл стреляющий из лука» — монументальное произведение в портфолио мастерской ДОМЪ. Фотографии общей композиции и отдельных фрагментов.",
    "ogImage": "/assets/social/heracles-mural-1-1536.jpg",
    "ogAlt": "Фотография 1 — «Геракл стреляющий из лука»",
    "tags": [
      "Искусство",
      "Монументальное произведение"
    ],
    "cardImage": {
      "alt": "Фотография 1 — «Геракл стреляющий из лука»",
      "width": 1536,
      "height": 1078,
      "src": "/assets/images/heracles-mural-1-800.webp",
      "srcSet": "/assets/images/heracles-mural-1-480.webp 480w, /assets/images/heracles-mural-1-800.webp 800w, /assets/images/heracles-mural-1-1280.webp 1280w, /assets/images/heracles-mural-1-1536.webp 1536w"
    },
    "galleryLayout": "heracles",
    "images": [
      {
        "alt": "Фотография 1 — «Геракл стреляющий из лука»",
        "width": 1536,
        "height": 1078,
        "src": "/assets/images/heracles-mural-1-800.webp",
        "srcSet": "/assets/images/heracles-mural-1-480.webp 480w, /assets/images/heracles-mural-1-800.webp 800w, /assets/images/heracles-mural-1-1280.webp 1280w, /assets/images/heracles-mural-1-1536.webp 1536w",
        "fullSrc": "/assets/images/heracles-mural-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — «Геракл стреляющий из лука»",
        "width": 1400,
        "height": 1536,
        "src": "/assets/images/heracles-mural-2-800.webp",
        "srcSet": "/assets/images/heracles-mural-2-480.webp 480w, /assets/images/heracles-mural-2-800.webp 800w, /assets/images/heracles-mural-2-1280.webp 1280w, /assets/images/heracles-mural-2-1400.webp 1400w",
        "fullSrc": "/assets/images/heracles-mural-2-1400.webp"
      },
      {
        "alt": "Фотография 3 — «Геракл стреляющий из лука»",
        "width": 1536,
        "height": 1024,
        "src": "/assets/images/heracles-mural-3-800.webp",
        "srcSet": "/assets/images/heracles-mural-3-480.webp 480w, /assets/images/heracles-mural-3-800.webp 800w, /assets/images/heracles-mural-3-1280.webp 1280w, /assets/images/heracles-mural-3-1536.webp 1536w",
        "fullSrc": "/assets/images/heracles-mural-3-1536.webp"
      },
      {
        "alt": "Фотография 4 — «Геракл стреляющий из лука»",
        "width": 1114,
        "height": 1536,
        "src": "/assets/images/heracles-mural-4-800.webp",
        "srcSet": "/assets/images/heracles-mural-4-480.webp 480w, /assets/images/heracles-mural-4-800.webp 800w, /assets/images/heracles-mural-4-1114.webp 1114w",
        "fullSrc": "/assets/images/heracles-mural-4-1114.webp"
      },
      {
        "alt": "Фотография 5 — «Геракл стреляющий из лука»",
        "width": 845,
        "height": 1536,
        "src": "/assets/images/heracles-mural-5-800.webp",
        "srcSet": "/assets/images/heracles-mural-5-480.webp 480w, /assets/images/heracles-mural-5-800.webp 800w, /assets/images/heracles-mural-5-845.webp 845w",
        "fullSrc": "/assets/images/heracles-mural-5-845.webp"
      },
      {
        "alt": "Фотография 6 — «Геракл стреляющий из лука»",
        "width": 1136,
        "height": 830,
        "src": "/assets/images/heracles-mural-6-800.webp",
        "srcSet": "/assets/images/heracles-mural-6-480.webp 480w, /assets/images/heracles-mural-6-800.webp 800w, /assets/images/heracles-mural-6-1136.webp 1136w",
        "fullSrc": "/assets/images/heracles-mural-6-1136.webp"
      },
      {
        "alt": "Фотография 7 — «Геракл стреляющий из лука»",
        "width": 683,
        "height": 1024,
        "src": "/assets/images/heracles-mural-7-683.webp",
        "srcSet": "/assets/images/heracles-mural-7-480.webp 480w, /assets/images/heracles-mural-7-683.webp 683w",
        "fullSrc": "/assets/images/heracles-mural-7-683.webp"
      },
      {
        "alt": "Фотография 8 — «Геракл стреляющий из лука»",
        "width": 1278,
        "height": 819,
        "src": "/assets/images/heracles-mural-8-800.webp",
        "srcSet": "/assets/images/heracles-mural-8-480.webp 480w, /assets/images/heracles-mural-8-800.webp 800w, /assets/images/heracles-mural-8-1278.webp 1278w",
        "fullSrc": "/assets/images/heracles-mural-8-1278.webp"
      },
      {
        "alt": "Фотография 9 — «Геракл стреляющий из лука»",
        "width": 633,
        "height": 929,
        "src": "/assets/images/heracles-mural-9-633.webp",
        "srcSet": "/assets/images/heracles-mural-9-480.webp 480w, /assets/images/heracles-mural-9-633.webp 633w",
        "fullSrc": "/assets/images/heracles-mural-9-633.webp"
      },
      {
        "alt": "Фотография 10 — «Геракл стреляющий из лука»",
        "width": 683,
        "height": 1024,
        "src": "/assets/images/heracles-mural-10-683.webp",
        "srcSet": "/assets/images/heracles-mural-10-480.webp 480w, /assets/images/heracles-mural-10-683.webp 683w",
        "fullSrc": "/assets/images/heracles-mural-10-683.webp"
      },
      {
        "alt": "Фотография 11 — «Геракл стреляющий из лука»",
        "width": 683,
        "height": 1024,
        "src": "/assets/images/heracles-mural-11-683.webp",
        "srcSet": "/assets/images/heracles-mural-11-480.webp 480w, /assets/images/heracles-mural-11-683.webp 683w",
        "fullSrc": "/assets/images/heracles-mural-11-683.webp"
      },
      {
        "alt": "Фотография 12 — «Геракл стреляющий из лука»",
        "width": 683,
        "height": 1024,
        "src": "/assets/images/heracles-mural-12-683.webp",
        "srcSet": "/assets/images/heracles-mural-12-480.webp 480w, /assets/images/heracles-mural-12-683.webp 683w",
        "fullSrc": "/assets/images/heracles-mural-12-683.webp"
      },
      {
        "alt": "Фотография 13 — «Геракл стреляющий из лука»",
        "width": 683,
        "height": 989,
        "src": "/assets/images/heracles-mural-13-683.webp",
        "srcSet": "/assets/images/heracles-mural-13-480.webp 480w, /assets/images/heracles-mural-13-683.webp 683w",
        "fullSrc": "/assets/images/heracles-mural-13-683.webp"
      }
    ],
    "prevSlug": "cathedral-dome",
    "nextSlug": "koni-diomeda"
  },
  {
    "slug": "cyclists-mural",
    "name": "«Велосипедисты»",
    "category": "monumental",
    "categoryHref": "/projects/#projects-monumental",
    "categoryLabel": "Монументальное искусство",
    "cardIndex": "14",
    "positionLabel": "ПРОЕКТ / 14 — 16",
    "metaTitle": "«Велосипедисты» — мурал в Крыму | ДОМЪ",
    "metaDescription": "«Велосипедисты» — мурал в Крыму в разделе монументального искусства мастерской ДОМЪ. Фотографии композиции и её деталей.",
    "ogImage": "/assets/social/cyclists-mural-1-1280.jpg",
    "ogAlt": "Фотография 1 — «Велосипедисты»",
    "tags": [
      "Искусство",
      "Мурал",
      "Крым"
    ],
    "cardImage": {
      "alt": "Фотография 1 — «Велосипедисты»",
      "width": 1280,
      "height": 853,
      "src": "/assets/images/cyclists-mural-1-800.webp",
      "srcSet": "/assets/images/cyclists-mural-1-480.webp 480w, /assets/images/cyclists-mural-1-800.webp 800w, /assets/images/cyclists-mural-1-1280.webp 1280w"
    },
    "galleryLayout": "default",
    "images": [
      {
        "alt": "Фотография 1 — «Велосипедисты»",
        "width": 1280,
        "height": 853,
        "src": "/assets/images/cyclists-mural-1-800.webp",
        "srcSet": "/assets/images/cyclists-mural-1-480.webp 480w, /assets/images/cyclists-mural-1-800.webp 800w, /assets/images/cyclists-mural-1-1280.webp 1280w",
        "fullSrc": "/assets/images/cyclists-mural-1-1280.webp"
      },
      {
        "alt": "Фотография 2 — «Велосипедисты»",
        "width": 1280,
        "height": 853,
        "src": "/assets/images/cyclists-mural-2-800.webp",
        "srcSet": "/assets/images/cyclists-mural-2-480.webp 480w, /assets/images/cyclists-mural-2-800.webp 800w, /assets/images/cyclists-mural-2-1280.webp 1280w",
        "fullSrc": "/assets/images/cyclists-mural-2-1280.webp"
      },
      {
        "alt": "Фотография 3 — «Велосипедисты»",
        "width": 1280,
        "height": 853,
        "src": "/assets/images/cyclists-mural-3-800.webp",
        "srcSet": "/assets/images/cyclists-mural-3-480.webp 480w, /assets/images/cyclists-mural-3-800.webp 800w, /assets/images/cyclists-mural-3-1280.webp 1280w",
        "fullSrc": "/assets/images/cyclists-mural-3-1280.webp"
      }
    ],
    "prevSlug": "dead-christ",
    "nextSlug": "apartment-design"
  },
  {
    "slug": "sailors-mural",
    "name": "«Моряки»",
    "category": "monumental",
    "categoryHref": "/projects/#projects-monumental",
    "categoryLabel": "Монументальное искусство",
    "cardIndex": "15",
    "positionLabel": "ПРОЕКТ / 15 — 16",
    "metaTitle": "«Моряки» — мурал мастерской ДОМЪ",
    "metaDescription": "«Моряки» — настенная роспись из раздела монументального искусства мастерской ДОМЪ. В галерее — общий вид композиции и её фрагменты.",
    "ogImage": "/assets/social/sailors-mural-1-1280.jpg",
    "ogAlt": "Фотография 1 — «Моряки»",
    "tags": [
      "Искусство",
      "Мурал"
    ],
    "cardImage": {
      "alt": "Фотография 1 — «Моряки»",
      "width": 1280,
      "height": 853,
      "src": "/assets/images/sailors-mural-1-800.webp",
      "srcSet": "/assets/images/sailors-mural-1-480.webp 480w, /assets/images/sailors-mural-1-800.webp 800w, /assets/images/sailors-mural-1-1280.webp 1280w"
    },
    "galleryLayout": "default",
    "images": [
      {
        "alt": "Фотография 1 — «Моряки»",
        "width": 1280,
        "height": 853,
        "src": "/assets/images/sailors-mural-1-800.webp",
        "srcSet": "/assets/images/sailors-mural-1-480.webp 480w, /assets/images/sailors-mural-1-800.webp 800w, /assets/images/sailors-mural-1-1280.webp 1280w",
        "fullSrc": "/assets/images/sailors-mural-1-1280.webp"
      },
      {
        "alt": "Фотография 2 — «Моряки»",
        "width": 1280,
        "height": 853,
        "src": "/assets/images/sailors-mural-2-800.webp",
        "srcSet": "/assets/images/sailors-mural-2-480.webp 480w, /assets/images/sailors-mural-2-800.webp 800w, /assets/images/sailors-mural-2-1280.webp 1280w",
        "fullSrc": "/assets/images/sailors-mural-2-1280.webp"
      },
      {
        "alt": "Фотография 3 — «Моряки»",
        "width": 1280,
        "height": 853,
        "src": "/assets/images/sailors-mural-3-800.webp",
        "srcSet": "/assets/images/sailors-mural-3-480.webp 480w, /assets/images/sailors-mural-3-800.webp 800w, /assets/images/sailors-mural-3-1280.webp 1280w",
        "fullSrc": "/assets/images/sailors-mural-3-1280.webp"
      },
      {
        "alt": "Фотография 4 — «Моряки»",
        "width": 1280,
        "height": 853,
        "src": "/assets/images/sailors-mural-4-800.webp",
        "srcSet": "/assets/images/sailors-mural-4-480.webp 480w, /assets/images/sailors-mural-4-800.webp 800w, /assets/images/sailors-mural-4-1280.webp 1280w",
        "fullSrc": "/assets/images/sailors-mural-4-1280.webp"
      }
    ],
    "prevSlug": "cyclists-mural",
    "nextSlug": "apartment-design"
  },
  {
    "slug": "furniture-collection",
    "name": "Мебель на заказ",
    "category": "furniture",
    "categoryHref": "/projects/#projects-furniture",
    "categoryLabel": "Мебель",
    "cardIndex": "16",
    "positionLabel": "ПРОЕКТ / 16 — 16",
    "metaTitle": "Авторская мебель на заказ — портфолио мастерской ДОМЪ",
    "metaDescription": "Авторская мебель, спроектированная и изготовленная для конкретных интерьеров. Фотографии предметов и деталей отделки в портфолио ДОМЪ.",
    "ogImage": "/assets/social/furniture-collection-1-1536.jpg",
    "ogAlt": "Фотография 1 — Мебель на заказ",
    "tags": [
      "Мебель"
    ],
    "featuredIndex": "06",
    "featuredDescription": "Подборка предметов авторской мебели, спроектированной и изготовленной для конкретных интерьеров.",
    "cardImage": {
      "alt": "Фотография 1 — Мебель на заказ",
      "width": 1536,
      "height": 1103,
      "src": "/assets/images/furniture-collection-1-800.webp",
      "srcSet": "/assets/images/furniture-collection-1-480.webp 480w, /assets/images/furniture-collection-1-800.webp 800w, /assets/images/furniture-collection-1-1280.webp 1280w, /assets/images/furniture-collection-1-1536.webp 1536w"
    },
    "galleryLayout": "furniture",
    "images": [
      {
        "alt": "Фотография 1 — Мебель на заказ",
        "width": 1536,
        "height": 1103,
        "src": "/assets/images/furniture-collection-1-800.webp",
        "srcSet": "/assets/images/furniture-collection-1-480.webp 480w, /assets/images/furniture-collection-1-800.webp 800w, /assets/images/furniture-collection-1-1280.webp 1280w, /assets/images/furniture-collection-1-1536.webp 1536w",
        "fullSrc": "/assets/images/furniture-collection-1-1536.webp"
      },
      {
        "alt": "Фотография 2 — Мебель на заказ",
        "width": 1096,
        "height": 1536,
        "src": "/assets/images/furniture-collection-2-800.webp",
        "srcSet": "/assets/images/furniture-collection-2-480.webp 480w, /assets/images/furniture-collection-2-800.webp 800w, /assets/images/furniture-collection-2-1096.webp 1096w",
        "fullSrc": "/assets/images/furniture-collection-2-1096.webp"
      },
      {
        "alt": "Фотография 3 — Мебель на заказ",
        "width": 1536,
        "height": 1185,
        "src": "/assets/images/furniture-collection-3-800.webp",
        "srcSet": "/assets/images/furniture-collection-3-480.webp 480w, /assets/images/furniture-collection-3-800.webp 800w, /assets/images/furniture-collection-3-1280.webp 1280w, /assets/images/furniture-collection-3-1536.webp 1536w",
        "fullSrc": "/assets/images/furniture-collection-3-1536.webp"
      },
      {
        "alt": "Фотография 4 — Мебель на заказ",
        "width": 1106,
        "height": 1536,
        "src": "/assets/images/furniture-collection-4-800.webp",
        "srcSet": "/assets/images/furniture-collection-4-480.webp 480w, /assets/images/furniture-collection-4-800.webp 800w, /assets/images/furniture-collection-4-1106.webp 1106w",
        "fullSrc": "/assets/images/furniture-collection-4-1106.webp"
      },
      {
        "alt": "Фотография 5 — Мебель на заказ",
        "width": 1536,
        "height": 1101,
        "src": "/assets/images/furniture-collection-5-800.webp",
        "srcSet": "/assets/images/furniture-collection-5-480.webp 480w, /assets/images/furniture-collection-5-800.webp 800w, /assets/images/furniture-collection-5-1280.webp 1280w, /assets/images/furniture-collection-5-1536.webp 1536w",
        "fullSrc": "/assets/images/furniture-collection-5-1536.webp"
      },
      {
        "alt": "Фотография 6 — Мебель на заказ",
        "width": 1536,
        "height": 1057,
        "src": "/assets/images/furniture-collection-6-800.webp",
        "srcSet": "/assets/images/furniture-collection-6-480.webp 480w, /assets/images/furniture-collection-6-800.webp 800w, /assets/images/furniture-collection-6-1280.webp 1280w, /assets/images/furniture-collection-6-1536.webp 1536w",
        "fullSrc": "/assets/images/furniture-collection-6-1536.webp"
      },
      {
        "alt": "Фотография 7 — Мебель на заказ",
        "width": 1027,
        "height": 1536,
        "src": "/assets/images/furniture-collection-7-800.webp",
        "srcSet": "/assets/images/furniture-collection-7-480.webp 480w, /assets/images/furniture-collection-7-800.webp 800w, /assets/images/furniture-collection-7-1027.webp 1027w",
        "fullSrc": "/assets/images/furniture-collection-7-1027.webp"
      },
      {
        "alt": "Фотография 8 — Мебель на заказ",
        "width": 1029,
        "height": 1536,
        "src": "/assets/images/furniture-collection-8-800.webp",
        "srcSet": "/assets/images/furniture-collection-8-480.webp 480w, /assets/images/furniture-collection-8-800.webp 800w, /assets/images/furniture-collection-8-1029.webp 1029w",
        "fullSrc": "/assets/images/furniture-collection-8-1029.webp"
      },
      {
        "alt": "Фотография 9 — Мебель на заказ",
        "width": 1034,
        "height": 1536,
        "src": "/assets/images/furniture-collection-9-800.webp",
        "srcSet": "/assets/images/furniture-collection-9-480.webp 480w, /assets/images/furniture-collection-9-800.webp 800w, /assets/images/furniture-collection-9-1034.webp 1034w",
        "fullSrc": "/assets/images/furniture-collection-9-1034.webp"
      },
      {
        "alt": "Фотография 10 — Мебель на заказ",
        "width": 1536,
        "height": 1027,
        "src": "/assets/images/furniture-collection-10-800.webp",
        "srcSet": "/assets/images/furniture-collection-10-480.webp 480w, /assets/images/furniture-collection-10-800.webp 800w, /assets/images/furniture-collection-10-1280.webp 1280w, /assets/images/furniture-collection-10-1536.webp 1536w",
        "fullSrc": "/assets/images/furniture-collection-10-1536.webp"
      }
    ],
    "prevSlug": "restaurant-fresco",
    "nextSlug": "dead-christ"
  }
];

export const FEATURED_PROJECT_SLUGS: string[] = [
  "apartment-design",
  "dosaaf-stands",
  "irina-saltykova-apartment",
  "cathedral-dome",
  "beauty-salon",
  "furniture-collection"
];

export const FEATURED_PROJECTS: Project[] = FEATURED_PROJECT_SLUGS.map(
  (slug) => PROJECTS.find((project) => project.slug === slug)!
);

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return PROJECTS.filter((project) => project.category === category);
}
