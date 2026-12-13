// Chapters group lessons and scenarios. To add a chapter: write its lessons/scenarios (unique ids),
// then add an entry below. The login screen lists every chapter automatically.
import { lessons } from './lessons.js';
import { scenarios } from './scenarios.js';

export const chapters = [
  {
    id: 'basics',
    title: { en: 'Basics', es: 'Fundamentos', de: 'Grundlagen', la: 'Elementa', th: 'พื้นฐาน', ja: '基礎', zh: '基础' },
    items: [...lessons, ...scenarios],
  },
];
