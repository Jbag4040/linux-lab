/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapters group lessons and scenarios. To add a chapter: write its lessons/scenarios (unique ids),
// then add an entry below. The login screen lists every chapter automatically.
import { lessons } from './lessons.js?v=20270101194153';
import { frontMatter, readings1, readings2, readings3, readings4, readings5, readings6, readings7, readings8 } from './readings.js?v=20270101194153';
import { scenarios } from './scenarios.js?v=20270101194153';
import { lessons2, scenarios2 } from './chapter2.js?v=20270101194153';
import { lessons3, scenarios3 } from './chapter3.js?v=20270101194153';
import { lessons4, scenarios4 } from './chapter4.js?v=20270101194153';
import { lessons5, scenarios5 } from './chapter5.js?v=20270101194153';
import { lessons6, scenarios6 } from './chapter6.js?v=20270101194153';
import { lessons7, scenarios7 } from './chapter7.js?v=20270101194153';
import { lessons8, scenarios8 } from './chapter8.js?v=20270101194153';
import { scenarios9 } from './chapter9.js?v=20270101194153';
import { midterm, finalExam } from './mc.js?v=20270101194153';
import { exam1, exam2, exam3, exam4, exam5, exam6, exam7, exam8 } from './exams.js?v=20270101194153';

// Each reading sits immediately before the lesson it introduces. A lesson with no reading yet is simply
// left alone, so the other chapters keep working untouched while their readings are still being written.
const weave = (rs, ls) => ls.flatMap((l, i) => (rs[i] ? [rs[i], l] : [l]));

export const chapters = [
  {
    id: 'basics', icon: '💻',
    title: { en: 'Basics', es: 'Fundamentos', de: 'Grundlagen', la: 'Elementa', th: 'พื้นฐาน', ja: '基礎', zh: '基础' },
    items: [...frontMatter, ...weave(readings1, lessons), ...scenarios, exam1],
  },
  {
    id: 'files-text', icon: '📄',
    title: { en: 'Files and Text', es: 'Archivos y texto', de: 'Dateien und Text', la: 'Tabulae et textus', th: 'ไฟล์และข้อความ', ja: 'ファイルとテキスト', zh: '文件与文本' },
    items: [...weave(readings2, lessons2), ...scenarios2, exam2],
  },
  {
    id: 'users-perms', icon: '👤',
    title: { en: 'Users and Permissions', es: 'Usuarios y permisos', de: 'Benutzer und Rechte', la: 'Usores et permissiones', th: 'ผู้ใช้และสิทธิ์การเข้าถึง', ja: 'ユーザーと権限', zh: '用户与权限' },
    items: [...weave(readings3, lessons3), ...scenarios3, exam3],
  },
  {
    id: 'processes', icon: '⚙️',
    title: { en: 'Processes and Resources', es: 'Procesos y recursos', de: 'Prozesse und Ressourcen', la: 'Processus et opes', th: 'โพรเซสและทรัพยากร', ja: 'プロセスとリソース', zh: '进程与资源' },
    items: [...weave(readings4, lessons4), ...scenarios4, exam4],
  },
  {
    id: 'midterm', requires: 'exam-4', icon: '📝',
    title: { en: 'Midterm Exam', es: 'Examen parcial', de: 'Zwischenprüfung', la: 'Examen medium', th: 'สอบกลางภาค', ja: '中間試験', zh: '期中考试' },
    items: [midterm],
  },
  {
    id: 'remote', icon: '🌐',
    title: { en: 'Remote Access and Packages', es: 'Acceso remoto y paquetes', de: 'Fernzugriff und Pakete', la: 'Accessus remotus et fasciculi', th: 'การเข้าถึงระยะไกลและแพ็กเกจ', ja: 'リモートアクセスとパッケージ', zh: '远程访问与软件包' },
    items: [...weave(readings5, lessons5), ...scenarios5, exam5],
  },
  {
    id: 'netadv', icon: '📡',
    title: { en: 'Advanced Networking', es: 'Redes avanzadas', de: 'Fortgeschrittene Netzwerke', la: 'Retia provectiora', th: 'เครือข่ายขั้นสูง', ja: '高度なネットワーク', zh: '高级网络' },
    items: [...weave(readings6, lessons6), ...scenarios6, exam6],
  },
  {
    id: 'scripting', icon: '📜',
    title: { en: 'Shell Scripting', es: 'Scripts de shell', de: 'Shell-Skripte', la: 'Scripta testae', th: 'การเขียนเชลล์สคริปต์', ja: 'シェルスクリプト', zh: 'Shell 脚本' },
    items: [...weave(readings7, lessons7), ...scenarios7, exam7],
  },
  {
    id: 'troubleshoot', icon: '🛠️',
    title: { en: 'Troubleshooting and Capstone', es: 'Solución de problemas y proyecto final', de: 'Fehlersuche und Abschlussprojekt', la: 'Inquisitio errorum et opus finale', th: 'การแก้ไขปัญหาและโปรเจกต์สรุป', ja: 'トラブルシューティングと総合演習', zh: '故障排查与综合实战' },
    items: [...weave(readings8, lessons8), ...scenarios8, exam8],
  },
  {
    id: 'final', requires: 'exam-8', icon: '🏁',
    title: { en: 'Final Exam and Scenarios', es: 'Examen final y escenarios', de: 'Abschlussprüfung und Szenarien', la: 'Examen finale et casus', th: 'สอบปลายภาคและสถานการณ์', ja: '期末試験とシナリオ', zh: '期末考试与场景' },
    items: [finalExam, ...scenarios9],
  },
];
