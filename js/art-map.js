/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Which plate each lesson has, chosen by its subject, and which inks each chapter is printed in.
// A reading (r-…) shows the subject of the lesson that follows it from a second angle, so that two plates in a row never
// look alike: the folders of a tree as nested areas, a schedule as a clock, a barrier as a passage.
export const INK_OF = {
  basics: 'petrol', 'files-text': 'moss', 'users-perms': 'plum', processes: 'slate', midterm: 'steel', remote: 'petrol', netadv: 'slate', scripting: 'moss', troubleshoot: 'oxide', final: 'steel',
  'srv-core': 'steel', 'srv-remote': 'petrol', 'srv-network': 'slate', 'srv-security': 'oxide', 'srv-monitor': 'ochre', 'srv-automation': 'moss', 'srv-aws': 'slate', 'srv-backup': 'steel', 'srv-containers': 'petrol', 'srv-professional': 'plum', 'srv-people': 'petrol', 'srv-homelab': 'ochre',
  'practice-1': 'petrol', 'practice-2': 'moss', 'practice-3': 'slate', 'practice-4': 'plum', 'practice-5': 'oxide', 'tickets-1': 'petrol', 'tickets-2': 'steel', 'tickets-3': 'oxide', 'tickets-4': 'plum', 'tickets-5': 'slate', 'tickets-6': 'ochre',
};
const two = { two: true };
const SECOND = { tree: 'treemap', treemap: 'tree', text: 'sorting', bits: 'guilloche', hilbert: 'graph', waves: 'globe', graph: 'hexes', chords: 'strands', barrier: 'passage', traces: 'schedule', flow: 'strands', strands: 'branches', hexes: 'stacks', stacks: 'treemap', table: 'text', guilloche: 'print', platter: 'curves', sorting: 'flow', dial: 'orbits', schedule: 'dial', orbits: 'branches', decide: 'contours', passage: 'barrier', contours: 'branches', print: 'bits', fault: 'contours', branches: 'contours', globe: 'waves', curves: 'traces' };
export const PLATE_OF = {
  // Basics
  'r-welcome': 'chords', 'r-make-things': 'stacks', 'r-syllabus': 'contours', 'where-am-i': 'tree', 'make-things': 'treemap', 'write-read': 'text', permissions: 'bits', 'net-basics': 'hilbert', 'ping-layers': 'waves', dns: 'graph', services: 'chords', firewall: 'barrier', logs: ['traces', { flat: true }], 'sc-ssh': 'fault', 'sc-net': 'globe', 'sc-web': 'waves', 'exam-1': 'decide',
  // Files and Text
  'r-c2-sort-uniq': 'table', 'c2-copy-move': ['flow', { stages: 1 }], 'c2-wildcards': 'hexes', 'c2-head-tail': 'table', 'c2-grep': 'text', 'c2-pipes': ['flow', { stages: 4 }], 'c2-sort-uniq': 'sorting', 'c2-find': 'tree', 'c2-cut-sed': 'strands', 'c2-sc-cleanup': 'platter', 'c2-sc-attacker': 'print', 'c2-sc-typo': 'fault', 'exam-2': 'decide',
  // Users and Permissions
  'c3-id': 'print', 'c3-accounts': 'table', 'c3-ls-l': 'bits', 'c3-chmod-sym': 'guilloche', 'c3-chmod-num': 'hilbert', 'c3-sudo': 'passage', 'c3-chown': 'treemap', 'c3-users': 'hexes', 'c3-sc-locked': 'barrier', 'c3-sc-onboard': 'graph', 'c3-sc-audit': 'print', 'exam-3': 'decide',
  // Processes and Resources
  'r-c4-resources': 'curves', 'c4-ps': 'schedule', 'c4-resources': 'traces', 'c4-disk': 'platter', 'c4-find-proc': 'tree', 'c4-kill': 'schedule', 'c4-service': 'dial', 'c4-journal': 'text', 'c4-cron': 'dial', 'c4-sc-runaway': 'schedule', 'c4-sc-disk': 'treemap', 'c4-sc-rogue': 'chords', 'exam-4': 'decide', midterm: 'contours',
  // Remote Access and Packages
  'c5-keygen': ['guilloche', two], 'c5-copy-id': 'guilloche', 'c5-remote': ['globe', { hops: 2 }], 'c5-scp': ['flow', { stages: 1 }], 'c5-config': 'strands', 'c5-apt': 'graph', 'c5-apt-manage': 'stacks', 'c5-sshd': 'passage', 'c5-sc-deploy': 'flow', 'c5-sc-fetch': 'hilbert', 'c5-sc-harden': 'barrier', 'exam-5': 'decide',
  // Advanced Networking
  'c6-nc': ['barrier', { gaps: 1 }], 'c6-traceroute': ['globe', { hops: 8 }], 'c6-dig': 'graph', 'c6-curl': 'waves', 'c6-ufw': ['barrier', { gaps: 3 }], 'c6-ufw-from': 'barrier', 'c6-ss': 'chords', 'c6-netplan': 'hilbert', 'c6-sc-blocked': 'passage', 'c6-sc-netplan': 'fault', 'c6-sc-backdoor': 'chords', 'exam-6': 'decide',
  // Shell Scripting
  'r-c7-vars': 'bits', 'r-c7-backup': 'schedule', 'c7-first': 'text', 'c7-vars': 'table', 'c7-args': ['flow', { stages: 2 }], 'c7-if': 'decide', 'c7-for': 'orbits', 'c7-exit': 'bits', 'c7-func': 'orbits', 'c7-backup': 'dial', 'c7-sc-broken': 'fault', 'c7-sc-health': 'traces', 'c7-sc-blocker': 'barrier', 'exam-7': 'decide',
  // Troubleshooting and Capstone
  'c8-method': 'contours', 'c8-logs': 'text', 'c8-reach': 'waves', 'c8-slow': 'traces', 'c8-denied': 'bits', 'c8-safe': ['branches', { back: true }], 'c8-diag': 'schedule', 'c8-report': 'table', 'c8-sc-web': 'fault', 'c8-sc-slow': 'platter', 'c8-sc-deploy': 'flow', 'exam-8': 'decide',
  'final-exam': 'contours', 'f9-sc-launch': 'orbits', 'f9-sc-breach': 'print', 'f9-sc-pipeline': ['flow', { stages: 5 }],
  // Server Administration
  'sr-welcome': 'stacks', 'sr-core': 'hexes', 'sa-distros': 'branches', 'dp-first': 'contours', 'sa-storage': 'platter', 'dp-access': 'guilloche', 'sa-sudoers': 'bits', 'dp-unit': 'schedule', 'sa-boot': 'tree', 'sa-logs': 'text', 'dp-routine': 'dial', 'sa-sc-reboot': 'fault',
  'sr-remote': ['globe', { big: true, hops: 3 }], 'rm-jump': ['barrier', { gaps: 1 }], 'rm-tunnel': 'passage', 'rm-transfer': ['flow', { stages: 1 }], 'rm-vpn': ['strands', { n: 3 }], 'rm-access': 'print', 'rm-sc-repair': 'fault',
  'sr-network': 'graph', 'nw-subnet': 'hilbert', 'nw-dhcp': 'table', 'nw-vlan': ['strands', { n: 5, hot: 2 }], 'nw-nat': ['barrier', { gaps: 1 }], 'nw-capture': 'waves', 'dp-site': ['flow', { stages: 1 }], 'nw-balance': 'decide', 'dp-sc-502': 'fault',
  'sr-security': 'print', 'se-ssh': 'guilloche', 'se-firewall': ['barrier', { gaps: 3 }], 'se-mac': 'treemap', 'se-patch': 'hexes', 'se-mfa': ['guilloche', two], 'se-audit': 'text', 'dp-tls': 'guilloche', 'se-sc-harden': 'passage',
  'sr-monitor': 'traces', 'mo-io': 'platter', 'mo-leak': 'treemap', 'mo-prom': 'traces', 'mo-alert': 'waves', 'mo-grafana': 'curves', 'mo-check': 'dial', 'dp-sc-release': 'schedule',
  'sr-automation': 'orbits', 'au-git': 'branches', 'au-python': 'text', 'au-ansible': 'hexes', 'au-playbook': 'schedule', 'cl-terraform': 'graph', 'au-sc-fleet': 'stacks',
  'sr-aws': ['globe', { big: true }], 'cl-login': 'print', 'cl-query': 'table', 'cl-access': 'guilloche', 'cl-launch': 'orbits', 'cl-vpc': 'hilbert', 'cl-ebs': 'platter', 'cl-scale': 'decide', 'cl-watch': 'traces', 'cl-ssm': 'chords', 'cl-dns': 'graph', 'cl-sc-bill': 'curves', 'cl-sc-leak': 'fault',
  'sr-backup': 'curves', 'dp-backup': 'stacks', 'br-restic': 'treemap', 'br-database': 'table', 'cl-s3': 'stacks', 'br-plan': 'curves', 'dp-sc-restore': ['branches', { back: true }],
  'sr-containers': 'treemap', 'cl-docker': ['stacks', { tall: 12 }], 'ct-compose': 'graph', 'ct-kubernetes': 'hexes', 'ct-kvm': 'treemap', 'cl-sc-ship': 'flow',
  'sr-professional': 'contours', 'pr-change': 'decide', 'dp-release': ['branches', { back: true }], 'pr-docs': 'text', 'pr-explain': ['waves', {}], 'pr-sc-oncall': 'dial',
  'ppl-intro': 'waves', 'ppl-angry': 'traces', 'ppl-afraid': 'contours', 'ppl-knows': 'decide', 'ppl-no': 'passage', 'ppl-mistake': ['branches', { back: true }], 'ppl-sc-shop': 'barrier', 'ppl-sc-rights': 'treemap',
  'sr-homelab': 'treemap', 'hl-final': 'stacks', 'sr-career': 'contours',
  // Practice scenarios
  'pr-lost-found': 'tree', 'pr-script-wont-run': 'bits', 'pr-sleeping-web': 'waves', 'pr-runaway': 'schedule', 'pr-spring-cleaning': 'treemap', 'pr-nightly-backup': 'dial', 'pr-new-teammate': 'graph', 'pr-needle-log': 'text', 'pr-office-ssh': ['barrier', { gaps: 1 }], 'pr-port-conflict': 'chords', 'pr-team-folder': 'hexes', 'pr-stubborn-process': 'schedule', 'pr-netplan-typo': 'fault', 'pr-lock-front-door': 'guilloche', 'pr-fresh-server': 'contours', 'pr-log-watchdog': 'traces', 'pr-security-report': 'print', 'pr-midnight-flood': 'flow', 'pr-weekend-backup': 'curves', 'pr-moving-day': 'strands', 'pr-dead-hand': ['dial', { jobs: 1 }],
  // Tickets
  'tk-locked-file': 'bits', 'tk-hidden': 'tree', 'tk-canteen': 'graph', 'tk-leaver': 'passage', 'tk-old-site': 'globe', 'tk-twice': 'orbits', 'tk-weekend': 'dial', 'tk-intranet': 'hilbert', 'tk-jpeg': 'sorting', 'tk-count': 'table', 'tk-partner': ['barrier',{gaps:1}], 'tk-oldports': 'passage', 'tk-semicolon': 'fault', 'tk-two-tests': 'chords', 'tk-unit': 'schedule', 'tk-nonames': 'globe', 'tk-release': ['branches',{back:true}], 'tk-telnetd': 'stacks', 'tk-keyfile': 'guilloche', 'tk-untar': 'treemap', 'tk-miner': 'traces', 'tk-second-key': 'strands', 'tk-guesser': 'print', 'tk-ghost-admin': 'hexes', 'tk-secret-env': 'bits', 'tk-diskfull': 'platter', 'tk-open-root': 'passage', 'tk-after-power': 'waves', 'tk-bad-release': ['branches',{back:true}], 'tk-handover': 'text',
  'tk-changed-team': 'strands', 'tk-new-colleague': 'print', 'tk-forms': 'bits', 'tk-two-lists': 'sorting', 'tk-new-name': 'text', 'tk-scattered': 'tree', 'tk-one-letter': 'fault', 'tk-only-mara': 'table', 'tk-dead-link': 'branches', 'tk-no-entry': 'passage',
  'tk-c-shouting': 'waves', 'tk-c-boss': 'guilloche', 'tk-c-ashamed': 'contours', 'tk-c-expert': ['barrier',{gaps:1}], 'tk-c-hurry': 'dial', 'tk-c-my-fault': 'schedule', 'tk-c-third-time': 'orbits', 'tk-c-stranger': 'print', 'tk-c-it-is-nothing': 'bits', 'tk-c-forgotten': 'curves',
  'tk-wrong-clock': 'dial', 'tk-fourteen': 'stacks', 'tk-exactly-this': 'passage', 'tk-lost-disk': 'platter', 'tk-hungry': 'curves', 'tk-busy-disk': 'traces', 'tk-good-backup': 'treemap', 'tk-before-update': 'hexes', 'tk-secret-in-git': 'branches', 'tk-not-secure': 'guilloche',
  'tk-camera-net': 'hilbert', 'tk-router': 'flow', 'tk-two-doors': 'passage', 'tk-peek': 'strands', 'tk-home-office': 'guilloche', 'tk-far-away': 'globe', 'tk-half-pool': 'chords', 'tk-open-db': 'barrier', 'tk-no-way-out': 'graph', 'tk-second-lock': 'bits',
  'tk-stopped-box': 'stacks', 'tk-wrong-port': 'passage', 'tk-whole-stack': 'hexes', 'tk-bad-image': ['branches',{back:true}], 'tk-sale': 'waves', 'tk-public-bucket': ['barrier',{gaps:1}], 'tk-forgotten-vm': 'curves', 'tk-wide-open': 'globe', 'tk-same-everywhere': 'chords', 'tk-safety-net': 'contours',
};
// Everything paint() needs for one lesson
export function plateOf(chapterId, itemId) {
  const own = PLATE_OF[itemId], v = own ?? PLATE_OF[itemId.replace(/^r-/, '')] ?? 'contours', [plate, opt = {}] = Array.isArray(v) ? v : [v], ink = INK_OF[chapterId] ?? 'petrol';
  return own || !SECOND[plate] ? { id: itemId, plate, opt, ink } : { id: itemId, plate: SECOND[plate], opt: {}, ink };
}
