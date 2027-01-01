/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The Server Administration course: a separate course next to the Linux tutorial, with its own entry on the first
// screen. It follows the skills guide "Remote Linux Server Administration" chapter by chapter and ends with its home lab.
// Chapters are open to everybody (`requires` is not used); inside a chapter the lessons unlock in order.
import { lessonsDeploy, scenariosDeploy } from './srv-deploy.js?v=20270101024831';
import { lessonsCloud, scenariosCloud } from './srv-cloud.js?v=20270101024831';
import { core, remote, network, security, monitor, automation } from './srv-admin.js?v=20270101024831';
import { aws, backup, containers, professional, homelab } from './srv-infra.js?v=20270101024831';
import { intro } from './srv-readings.js?v=20270101024831';
import { people } from './srv-people.js?v=20270101024831';

const bank = Object.fromEntries([...lessonsDeploy, ...scenariosDeploy, ...lessonsCloud, ...scenariosCloud].map(x => [x.id, x]));
const L = id => { if (!bank[id]) throw new Error('servercourse: unknown item ' + id); return bank[id]; };
const T = (en, es, de, la, th, ja, zh) => ({ en, es, de, la, th, ja, zh });

export const serverChapters = [
  { id: 'srv-core', icon: '🖥️', title: T('1. Core Server Administration', '1. Administración básica de servidores', '1. Grundlagen der Serververwaltung', '1. Fundamenta servitorum curandorum', '1. พื้นฐานการดูแลเซิร์ฟเวอร์', '1. サーバー管理の基礎', '1. 服务器管理基础'),
    items: [intro.welcome, intro.core, core.distros, L('dp-first'), core.storage, L('dp-access'), core.sudoers, L('dp-unit'), core.boot, core.logs, L('dp-routine'), core.scBoot] },
  { id: 'srv-remote', icon: '🔑', title: T('2. Remote Server Management', '2. Gestión remota de servidores', '2. Server aus der Ferne verwalten', '2. Servitores e longinquo regere', '2. การจัดการเซิร์ฟเวอร์ระยะไกล', '2. リモートサーバー管理', '2. 远程服务器管理'),
    items: [intro.remote, remote.jump, remote.tunnel, remote.transfer, remote.vpn, remote.audit, remote.scRepair] },
  { id: 'srv-network', icon: '🌐', title: T('3. Networking', '3. Redes', '3. Netzwerke', '3. Retia', '3. เครือข่าย', '3. ネットワーク', '3. 网络'),
    items: [intro.network, network.subnet, network.dhcp, network.vlan, network.nat, network.capture, L('dp-site'), network.balance, L('dp-sc-502')] },
  { id: 'srv-security', icon: '🛡️', title: T('4. Security Administration', '4. Administración de la seguridad', '4. Sicherheit', '4. Securitas', '4. ความปลอดภัย', '4. セキュリティ管理', '4. 安全管理'),
    items: [intro.security, security.ssh, security.firewall, security.mac, security.patch, security.mfa, security.audit, L('dp-tls'), security.scHarden] },
  { id: 'srv-monitor', icon: '📈', title: T('5. Monitoring and Troubleshooting', '5. Monitorización y solución de problemas', '5. Überwachung und Fehlersuche', '5. Observatio et errorum inquisitio', '5. การเฝ้าระวังและแก้ไขปัญหา', '5. 監視とトラブルシューティング', '5. 监控与故障排查'),
    items: [intro.monitor, monitor.io, monitor.leak, monitor.prometheus, monitor.alert, monitor.grafana, monitor.check, L('dp-sc-release')] },
  { id: 'srv-automation', icon: '🤖', title: T('6. Automation and Scripting', '6. Automatización y scripts', '6. Automatisierung und Skripte', '6. Automata et scripta', '6. ระบบอัตโนมัติและสคริปต์', '6. 自動化とスクリプト', '6. 自动化与脚本'),
    items: [intro.automation, automation.git, automation.python, automation.ansible, automation.playbook, L('cl-terraform'), automation.scFleet] },
  { id: 'srv-aws', icon: '☁️', title: T('7. Linux in the AWS Cloud', '7. Linux en la nube de AWS', '7. Linux in der AWS-Cloud', '7. Linux in nube AWS', '7. Linux บนคลาวด์ AWS', '7. AWS クラウド上の Linux', '7. AWS 云中的 Linux'),
    items: [intro.aws, L('cl-login'), L('cl-query'), L('cl-access'), L('cl-launch'), aws.vpc, aws.ebs, aws.scale, aws.watch, aws.ssm, aws.dns, L('cl-sc-bill'), L('cl-sc-leak')] },
  { id: 'srv-backup', icon: '💾', title: T('8. Backup and Disaster Recovery', '8. Copias de seguridad y recuperación', '8. Backup und Notfallwiederherstellung', '8. Exemplaria servata et recuperatio', '8. การสำรองและกู้คืนระบบ', '8. バックアップと災害復旧', '8. 备份与灾难恢复'),
    items: [intro.backup, L('dp-backup'), backup.restic, backup.database, L('cl-s3'), backup.plan, L('dp-sc-restore')] },
  { id: 'srv-containers', icon: '📦', title: T('9. Containers and Virtualization', '9. Contenedores y virtualización', '9. Container und Virtualisierung', '9. Capsae et machinae virtuales', '9. คอนเทนเนอร์และการจำลองเครื่อง', '9. コンテナと仮想化', '9. 容器与虚拟化'),
    items: [intro.containers, L('cl-docker'), containers.compose, containers.kubernetes, containers.kvm, L('cl-sc-ship')] },
  { id: 'srv-professional', icon: '🤝', title: T('10. Professional Skills', '10. Habilidades profesionales', '10. Berufliche Fähigkeiten', '10. Artes professionis', '10. ทักษะวิชาชีพ', '10. プロフェッショナルスキル', '10. 职业技能'),
    items: [intro.professional, professional.change, L('dp-release'), professional.docs, professional.explain, professional.scOnCall] },
  { id: 'srv-people', icon: '🗣️', title: T('11. Difficult Customers', '11. Clientes difíciles', '11. Schwierige Kunden', '11. Clientes difficiles', '11. ลูกค้าที่รับมือยาก', '11. 難しいお客様', '11. 难缠的客户'),
    items: [people.intro, people.angry, people.afraid, people.knows, people.no, people.mistake, people.scShop, people.scRights] },
  { id: 'srv-homelab', icon: '🏠', title: T('Final Project: Home Lab', 'Proyecto final: laboratorio en casa', 'Abschlussprojekt: Heimlabor', 'Opus finale: laboratorium domesticum', 'โปรเจกต์สุดท้าย: โฮมแล็บ', '最終課題：ホームラボ', '期末项目：家庭实验室'),
    items: [intro.homelab, homelab, intro.career] },
];
