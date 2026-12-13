// Chapters group lessons and scenarios. To add a chapter: write its lessons/scenarios (unique ids),
// then add an entry below. The login screen lists every chapter automatically.
import { lessons } from './lessons.js';
import { scenarios } from './scenarios.js';
import { lessons2, scenarios2 } from './chapter2.js';

export const chapters = [
  {
    id: 'basics',
    title: { en: 'Basics', es: 'Fundamentos', de: 'Grundlagen', la: 'Elementa', th: 'พื้นฐาน', ja: '基礎', zh: '基础' },
    items: [...lessons, ...scenarios],
  },
  {
    id: 'files-text',
    title: { en: 'Files and Text', es: 'Archivos y texto', de: 'Dateien und Text', la: 'Tabulae et textus', th: 'ไฟล์และข้อความ', ja: 'ファイルとテキスト', zh: '文件与文本' },
    items: [...lessons2, ...scenarios2],
  },
];
