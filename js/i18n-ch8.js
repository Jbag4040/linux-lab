/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 8 and exam translations (es, de, la, th, ja, zh). Merged by i18n.js and i18n-body.js.
export const T8 = {
 "c8-method": {
  "es": [
   "Solución de problemas paso a paso",
   "Ejecuta las cuatro pruebas por capas en este orden: `ip a`, `ip route`, `ping -c 1 8.8.8.8` y `nslookup example.com`."
  ],
  "de": [
   "Fehlersuche Schritt für Schritt",
   "Führe die vier Schichttests in dieser Reihenfolge aus: `ip a`, `ip route`, `ping -c 1 8.8.8.8` und `nslookup example.com`."
  ],
  "la": [
   "Inquisitio errorum gradatim",
   "Age quattuor probationes per gradus hoc ordine: `ip a`, `ip route`, `ping -c 1 8.8.8.8` et `nslookup example.com`."
  ],
  "th": [
   "แก้ปัญหาทีละขั้น",
   "รันการทดสอบทั้งสี่ชั้นตามลำดับนี้: `ip a` `ip route` `ping -c 1 8.8.8.8` และ `nslookup example.com`"
  ],
  "ja": [
   "トラブルシューティングを順を追って",
   "4 つの階層テストをこの順に実行してください：`ip a`、`ip route`、`ping -c 1 8.8.8.8`、`nslookup example.com`。"
  ],
  "zh": [
   "一步一步排查故障",
   "按这个顺序运行四个分层测试：`ip a`、`ip route`、`ping -c 1 8.8.8.8` 和 `nslookup example.com`。"
  ]
 },
 "c8-logs": {
  "es": [
   "Sigue las pruebas",
   "Muestra las últimas 3 líneas del diario de ssh con `journalctl -u ssh -n 3` y luego lista los 2 inicios de sesión fallidos más recientes con `grep Failed /var/log/auth.log | tail -n 2`."
  ],
  "de": [
   "Den Spuren folgen",
   "Zeige die letzten 3 Zeilen des ssh-Journals mit `journalctl -u ssh -n 3` und liste dann die 2 neuesten fehlgeschlagenen Anmeldungen mit `grep Failed /var/log/auth.log | tail -n 2` auf."
  ],
  "la": [
   "Vestigia sequere",
   "Ostende ultimas 3 lineas diarii ssh cum `journalctl -u ssh -n 3`, deinde enumera 2 recentissimos ingressus falsos cum `grep Failed /var/log/auth.log | tail -n 2`."
  ],
  "th": [
   "ตามหลักฐาน",
   "แสดง 3 บรรทัดสุดท้ายของเจอร์นัล ssh ด้วย `journalctl -u ssh -n 3` จากนั้นแสดงการล็อกอินล้มเหลว 2 รายการล่าสุดด้วย `grep Failed /var/log/auth.log | tail -n 2`"
  ],
  "ja": [
   "証拠をたどる",
   "`journalctl -u ssh -n 3` で ssh のジャーナルの最後の 3 行を表示し、次に `grep Failed /var/log/auth.log | tail -n 2` で最新の失敗したログイン 2 件を一覧にしてください。"
  ],
  "zh": [
   "跟着证据走",
   "用 `journalctl -u ssh -n 3` 显示 ssh 日志的最后 3 行，然后用 `grep Failed /var/log/auth.log | tail -n 2` 列出最新的 2 条登录失败记录。"
  ]
 },
 "c8-reach": {
  "es": [
   "En marcha, escuchando, accesible",
   "Comprueba los tres niveles del servidor web con `systemctl status nginx`, `ss -tuln` y `nc -zv 192.168.1.50 80`."
  ],
  "de": [
   "Läuft, lauscht, erreichbar",
   "Prüfe alle drei Ebenen des Webservers mit `systemctl status nginx`, `ss -tuln` und `nc -zv 192.168.1.50 80`."
  ],
  "la": [
   "Currit, auscultat, attingi potest",
   "Proba omnes tres gradus servitoris interretialis cum `systemctl status nginx`, `ss -tuln` et `nc -zv 192.168.1.50 80`."
  ],
  "th": [
   "ทำงานอยู่ ฟังอยู่ เข้าถึงได้",
   "ตรวจทั้งสามระดับของเว็บเซิร์ฟเวอร์ด้วย `systemctl status nginx` `ss -tuln` และ `nc -zv 192.168.1.50 80`"
  ],
  "ja": [
   "動いている、待ち受けている、届く",
   "`systemctl status nginx`、`ss -tuln`、`nc -zv 192.168.1.50 80` で、ウェブサーバーの 3 つのレベルをすべて確認してください。"
  ],
  "zh": [
   "在运行、在监听、能访问",
   "用 `systemctl status nginx`、`ss -tuln` 和 `nc -zv 192.168.1.50 80` 检查网页服务器的全部三个层次。"
  ]
 },
 "c8-slow": {
  "es": [
   "Cuando todo va lento",
   "Mira los tres recursos y la lista de procesos: ejecuta `uptime`, `free`, `df -h` y `ps aux`."
  ],
  "de": [
   "Wenn alles langsam ist",
   "Sieh dir alle drei Ressourcen und die Prozessliste an: Führe `uptime`, `free`, `df -h` und `ps aux` aus."
  ],
  "la": [
   "Cum omnia lenta sunt",
   "Inspice tres opes et indicem processuum: age `uptime`, `free`, `df -h` et `ps aux`."
  ],
  "th": [
   "เมื่อทุกอย่างช้า",
   "ดูทั้งสามทรัพยากรและรายการโพรเซส: รัน `uptime` `free` `df -h` และ `ps aux`"
  ],
  "ja": [
   "すべてが遅いとき",
   "3 つのリソースとプロセス一覧を確認してください：`uptime`、`free`、`df -h`、`ps aux` を実行します。"
  ],
  "zh": [
   "当一切都很慢时",
   "查看三种资源和进程列表：运行 `uptime`、`free`、`df -h` 和 `ps aux`。"
  ]
 },
 "c8-denied": {
  "es": [
   "Permiso denegado",
   "Prueba `cat /etc/shadow` (será rechazado), averigua por qué con `ls -l /etc/shadow` y compara el resultado con tu identidad de `id`."
  ],
  "de": [
   "Zugriff verweigert",
   "Versuche `cat /etc/shadow` (es wird abgelehnt), finde mit `ls -l /etc/shadow` den Grund heraus und vergleiche das Ergebnis mit deiner Identität aus `id`."
  ],
  "la": [
   "Permissio negata",
   "Tempta `cat /etc/shadow` (recusabitur), inveni cur cum `ls -l /etc/shadow`, et eventum cum identitate tua ex `id` compara."
  ],
  "th": [
   "ปฏิเสธการเข้าถึง",
   "ลอง `cat /etc/shadow` (จะถูกปฏิเสธ) หาสาเหตุด้วย `ls -l /etc/shadow` และเปรียบเทียบผลกับตัวตนของคุณจาก `id`"
  ],
  "ja": [
   "権限がありません",
   "`cat /etc/shadow` を試し（拒否されます）、`ls -l /etc/shadow` で理由を調べ、その結果を `id` で分かる自分の身元と比べてください。"
  ],
  "zh": [
   "权限被拒绝",
   "试一下 `cat /etc/shadow`（会被拒绝），用 `ls -l /etc/shadow` 找出原因，并把结果与 `id` 显示的你的身份进行比较。"
  ]
 },
 "c8-safe": {
  "es": [
   "Cambiar con seguridad",
   "Haz una copia de `/etc/nginx/nginx.conf` en `~/nginx.conf.bak`, cambia el puerto con el comando `sed -i` de la explicación y luego restaura el original desde tu copia."
  ],
  "de": [
   "Sicher ändern",
   "Sichere `/etc/nginx/nginx.conf` nach `~/nginx.conf.bak`, ändere den Port mit dem `sed -i`-Befehl aus der Erklärung und stelle dann das Original aus deiner Sicherung wieder her."
  ],
  "la": [
   "Tuto muta",
   "Fac copiam tutelae `/etc/nginx/nginx.conf` in `~/nginx.conf.bak`, muta portam cum imperio `sed -i` ex explicatione, et deinde originale ex copia tua restitue."
  ],
  "th": [
   "เปลี่ยนแปลงอย่างปลอดภัย",
   "สำรอง `/etc/nginx/nginx.conf` ไปที่ `~/nginx.conf.bak` เปลี่ยนพอร์ตด้วยคำสั่ง `sed -i` จากคำอธิบาย แล้วกู้ต้นฉบับกลับจากไฟล์สำรองของคุณ"
  ],
  "ja": [
   "安全に変更する",
   "`/etc/nginx/nginx.conf` を `~/nginx.conf.bak` にバックアップし、説明にある `sed -i` コマンドでポートを変え、そのあとバックアップから元の状態に戻してください。"
  ],
  "zh": [
   "安全地修改",
   "把 `/etc/nginx/nginx.conf` 备份到 `~/nginx.conf.bak`，用说明中的 `sed -i` 命令修改端口，然后从备份中恢复原文件。"
  ]
 },
 "c8-diag": {
  "es": [
   "Automatiza tu diagnóstico",
   "Crea el script ejecutable `~/diag.sh` que ejecute `hostname`, `uptime` y `df -h`, ejecútalo y guarda su salida en `~/diag.txt`."
  ],
  "de": [
   "Die Diagnose automatisieren",
   "Erstelle das ausführbare Skript `~/diag.sh`, das `hostname`, `uptime` und `df -h` ausführt, starte es und speichere seine Ausgabe in `~/diag.txt`."
  ],
  "la": [
   "Diagnosin automatice fac",
   "Crea scriptum exsecutabile `~/diag.sh` quod `hostname`, `uptime` et `df -h` agat, age id, et exitum eius in `~/diag.txt` serva."
  ],
  "th": [
   "ทำการวินิจฉัยให้อัตโนมัติ",
   "สร้างสคริปต์ที่รันได้ `~/diag.sh` ซึ่งรัน `hostname` `uptime` และ `df -h` รันมัน แล้วบันทึกเอาต์พุตลงใน `~/diag.txt`"
  ],
  "ja": [
   "診断を自動化する",
   "`hostname`、`uptime`、`df -h` を実行する実行可能なスクリプト `~/diag.sh` を作り、実行して、その出力を `~/diag.txt` に保存してください。"
  ],
  "zh": [
   "让诊断自动化",
   "创建可执行脚本 `~/diag.sh`，它运行 `hostname`、`uptime` 和 `df -h`，运行它，并把输出保存到 `~/diag.txt`。"
  ]
 },
 "c8-report": {
  "es": [
   "Déjalo por escrito",
   "Escribe `~/incident.txt` con tres líneas que empiecen por `Symptom:`, `Cause:` y `Fix:`, usando `echo` y redirecciones."
  ],
  "de": [
   "Schriftlich festhalten",
   "Schreibe `~/incident.txt` mit drei Zeilen, die mit `Symptom:`, `Cause:` und `Fix:` beginnen, mit `echo` und Umleitungen."
  ],
  "la": [
   "Scribe id",
   "Scribe `~/incident.txt` cum tribus lineis quae a `Symptom:`, `Cause:` et `Fix:` incipiunt, utens `echo` et redirectionibus."
  ],
  "th": [
   "จดบันทึกไว้",
   "เขียน `~/incident.txt` ที่มีสามบรรทัดขึ้นต้นด้วย `Symptom:` `Cause:` และ `Fix:` โดยใช้ `echo` และการเปลี่ยนเส้นทาง"
  ],
  "ja": [
   "書き留める",
   "`echo` とリダイレクトを使って、`Symptom:`、`Cause:`、`Fix:` で始まる 3 行を持つ `~/incident.txt` を書いてください。"
  ],
  "zh": [
   "把它写下来",
   "用 `echo` 和重定向写出 `~/incident.txt`，包含三行，分别以 `Symptom:`、`Cause:` 和 `Fix:` 开头。"
  ]
 },
 "c8-sc-web": {
  "es": [
   "Escenario 1: El sitio web desapareció tras el reinicio",
   "Recupera el sitio web de forma permanente: inicia nginx, haz que arranque con el sistema y abre el puerto 80 para TCP. Compruébalo con `nc -zv 192.168.1.50 80`."
  ],
  "de": [
   "Szenario 1: Die Website ist nach dem Neustart weg",
   "Bringe die Website dauerhaft zurück: Starte nginx, sorge dafür, dass es beim Systemstart startet, und öffne Port 80 für TCP. Beweise es mit `nc -zv 192.168.1.50 80`."
  ],
  "la": [
   "Scaena 1: Situs interretialis post renovationem abest",
   "Situm interretialem perpetuo restitue: incipe nginx, fac ut in initio systematis incipiat, et portam 80 pro TCP aperi. Id proba cum `nc -zv 192.168.1.50 80`."
  ],
  "th": [
   "สถานการณ์ที่ 1: เว็บไซต์หายไปหลังรีบูต",
   "นำเว็บไซต์กลับมาอย่างถาวร: เริ่ม nginx ให้เริ่มตอนบูต และเปิดพอร์ต 80 สำหรับ TCP พิสูจน์ด้วย `nc -zv 192.168.1.50 80`"
  ],
  "ja": [
   "シナリオ 1: 再起動後にウェブサイトが消えた",
   "ウェブサイトを恒久的に復旧させてください。nginx を起動し、ブート時に起動するようにし、TCP のポート 80 を開けます。`nc -zv 192.168.1.50 80` で確かめます。"
  ],
  "zh": [
   "场景 1：重启后网站不见了",
   "让网站永久恢复：启动 nginx，让它开机自动启动，并为 TCP 开放端口 80。用 `nc -zv 192.168.1.50 80` 来证明。"
  ]
 },
 "c8-sc-slow": {
  "es": [
   "Escenario 2: Lento y lleno",
   "Detén el programa descontrolado, deja el disco por debajo del 70 % de uso y guarda el nombre del programa y el del enorme archivo de registro en `~/cause.txt`. Conserva `/var/log/auth.log`."
  ],
  "de": [
   "Szenario 2: Langsam und voll",
   "Stoppe das außer Kontrolle geratene Programm, bringe die Festplatte unter 70 % Füllstand und speichere den Namen des Programms und den Namen der riesigen Protokolldatei in `~/cause.txt`. Behalte `/var/log/auth.log`."
  ],
  "la": [
   "Scaena 2: Lentum et plenum",
   "Programma effrenatum siste, discum infra 70 % plenitudinis redige, et nomen programmatis et nomen ingentis tabulae actorum in `~/cause.txt` serva. Serva `/var/log/auth.log`."
  ],
  "th": [
   "สถานการณ์ที่ 2: ช้าและเต็ม",
   "หยุดโปรแกรมที่ทำงานเกินควบคุม ทำให้ดิสก์เต็มไม่ถึง 70% และบันทึกชื่อโปรแกรมกับชื่อไฟล์บันทึกขนาดมหึมาไว้ใน `~/cause.txt` เก็บ `/var/log/auth.log` ไว้"
  ],
  "ja": [
   "シナリオ 2: 遅くて満杯",
   "暴走しているプログラムを止め、ディスク使用率を 70% 未満にし、プログラムの名前と巨大なログファイルの名前を `~/cause.txt` に保存してください。`/var/log/auth.log` は残します。"
  ],
  "zh": [
   "场景 2：又慢又满",
   "停止失控的程序，让磁盘使用率低于 70%，并把程序的名称和那个巨大日志文件的名称保存到 `~/cause.txt`。保留 `/var/log/auth.log`。"
  ]
 },
 "c8-sc-deploy": {
  "es": [
   "Escenario 3: El despliegue que nunca llega",
   "Haz que `~/scripts/deploy.sh` entregue `~/projects/report.txt` en `/home/deploy/` de web01. Arregla los permisos y los accesos, y luego ejecuta el script."
  ],
  "de": [
   "Szenario 3: Das Deployment, das nie ankommt",
   "Sorge dafür, dass `~/scripts/deploy.sh` die Datei `~/projects/report.txt` nach `/home/deploy/` auf web01 liefert. Behebe Rechte und Anmeldungen und starte dann das Skript."
  ],
  "la": [
   "Scaena 3: Emissio quae numquam advenit",
   "Fac ut `~/scripts/deploy.sh` tabulam `~/projects/report.txt` ad `/home/deploy/` in web01 tradat. Corrige permissiones et ingressus, deinde scriptum age."
  ],
  "th": [
   "สถานการณ์ที่ 3: การดีพลอยที่ไม่เคยไปถึง",
   "ทำให้ `~/scripts/deploy.sh` ส่ง `~/projects/report.txt` ไปที่ `/home/deploy/` บน web01 แก้สิทธิ์และการล็อกอิน แล้วรันสคริปต์"
  ],
  "ja": [
   "シナリオ 3: 届かないデプロイ",
   "`~/scripts/deploy.sh` が `~/projects/report.txt` を web01 の `/home/deploy/` に届けるようにしてください。権限とログインを直し、そのあとスクリプトを実行します。"
  ],
  "zh": [
   "场景 3：永远到不了的部署",
   "让 `~/scripts/deploy.sh` 把 `~/projects/report.txt` 送到 web01 上的 `/home/deploy/`。修复权限和登录问题，然后运行脚本。"
  ]
 },
 "exam-8": {
  "es": [
   "Cuestionario integrador: Rescata el servidor",
   ""
  ],
  "de": [
   "Abschluss-Quiz: Rette den Server",
   ""
  ],
  "la": [
   "Quaestiuncula summa: Servitorem serva",
   ""
  ],
  "th": [
   "แบบทดสอบสรุป: กู้เซิร์ฟเวอร์",
   ""
  ],
  "ja": [
   "総合クイズ：サーバーを救え",
   ""
  ],
  "zh": [
   "综合测验：拯救服务器",
   ""
  ]
 }
};
export const B8 = {
 "c8-method": {
  "es": "Resolver problemas es la habilidad que separa a un administrador de alguien que solo conoce comandos, y sigue un método en lugar de adivinar. Primero defines el síntoma con precisión, por ejemplo que el sitio web no carga, en vez de decir que algo está roto. Después pruebas capa por capa de abajo hacia arriba: primero tu dirección con `ip a`, luego la ruta con `ip route`, luego internet con `ping 8.8.8.8` y por último los nombres con `nslookup example.com`. La primera prueba que falla te dice dónde está el problema, y todo lo que hay por encima es solo una consecuencia. Cambia una sola cosa a la vez y vuelve a probar después de cada cambio, porque si no nunca sabrás qué cambio arregló el problema. Anota lo que pruebas, porque después de una hora nadie recuerda el orden de los pasos. Un método tranquilo es más rápido que los comandos al azar, incluso cuando hay mucha presión.",
  "de": "Fehlersuche ist die Fähigkeit, die einen Administrator von jemandem unterscheidet, der nur Befehle kennt, und sie folgt einer Methode statt dem Raten. Zuerst legst du das Symptom genau fest, zum Beispiel dass die Website nicht lädt, statt zu sagen, dass etwas kaputt ist. Dann testest du Schicht für Schicht von unten nach oben: zuerst deine Adresse mit `ip a`, dann die Route mit `ip route`, dann das Internet mit `ping 8.8.8.8` und zuletzt die Namen mit `nslookup example.com`. Der erste Test, der fehlschlägt, zeigt dir, wo das Problem liegt, und alles darüber ist nur eine Folge. Ändere immer nur eine Sache und teste nach jeder Änderung erneut, sonst erfährst du nie, welche Änderung das Problem behoben hat. Schreibe auf, was du versuchst, denn nach einer Stunde erinnert sich niemand mehr an die Reihenfolge der Schritte. Eine ruhige Methode ist schneller als zufällige Befehle, selbst wenn der Druck hoch ist.",
  "la": "Inquisitio errorum est peritia quae administratorem ab eo separat qui imperia tantum novit, et methodum sequitur, non coniecturam. Primum symptoma accurate definis, exempli gratia situm interretialem non onerari, non dicens aliquid fractum esse. Deinde per gradus ab imo ad summum probas: primum inscriptionem tuam cum `ip a`, deinde viam cum `ip route`, deinde interrete cum `ping 8.8.8.8`, et postremo nomina cum `nslookup example.com`. Prima probatio quae deficit tibi ostendit ubi problema habitet, et omnia supra eam sunt tantum consequentia. Unam rem simul muta et post quamque mutationem iterum proba, aliter numquam scies quae mutatio problema solverit. Scribe quid temptes, quia post horam nemo ordinem gradum meminit. Methodus quieta celerior est quam imperia fortuita, etiam cum urgentia magna est.",
  "th": "การแก้ไขปัญหาคือทักษะที่แยกผู้ดูแลระบบออกจากคนที่รู้แค่คำสั่ง และมันทำตามวิธีการแทนการเดา ก่อนอื่นคุณกำหนดอาการให้ชัดเจน เช่น เว็บไซต์โหลดไม่ขึ้น แทนที่จะบอกว่ามีบางอย่างพัง จากนั้นทดสอบทีละชั้นจากล่างขึ้นบน คือที่อยู่ของคุณด้วย `ip a` จากนั้นเส้นทางด้วย `ip route` จากนั้นอินเทอร์เน็ตด้วย `ping 8.8.8.8` และสุดท้ายชื่อด้วย `nslookup example.com` การทดสอบแรกที่ล้มเหลวบอกคุณว่าปัญหาอยู่ที่ไหน และทุกอย่างที่อยู่เหนือขึ้นไปเป็นเพียงผลที่ตามมา เปลี่ยนทีละอย่างและทดสอบใหม่หลังการเปลี่ยนทุกครั้ง มิฉะนั้นคุณจะไม่มีทางรู้ว่าการเปลี่ยนแปลงใดแก้ปัญหาได้ จดสิ่งที่คุณลองไว้ เพราะผ่านไปหนึ่งชั่วโมงก็ไม่มีใครจำลำดับขั้นตอนได้ วิธีการที่นิ่งสงบเร็วกว่าการสุ่มคำสั่ง แม้ในยามที่กดดันสูง",
  "ja": "トラブルシューティングは、管理者とコマンドを知っているだけの人を分ける技術であり、当てずっぽうではなく手順に従って進めます。まず、何かが壊れていると言うのではなく、たとえばウェブサイトが表示されないというように症状を正確に定めます。次に下から上へ階層ごとにテストし、最初に `ip a` で自分のアドレス、次に `ip route` で経路、次に `ping 8.8.8.8` でインターネット、最後に `nslookup example.com` で名前を確かめます。最初に失敗したテストが問題のある場所を教えてくれ、それより上のものは結果にすぎません。変更は一度に 1 つだけにして、変更のたびにテストし直さないと、どの変更が問題を直したのかが分からなくなります。試したことは書き留めておきましょう。1 時間もたてば、誰も手順の順番を覚えていないからです。落ち着いた手順は、プレッシャーが強いときでも、手当たり次第のコマンドより速いのです。",
  "zh": "故障排查是区分管理员和只会敲命令的人的技能，它遵循一套方法，而不是靠猜。首先要精确地定义症状，比如网站打不开，而不是笼统地说有东西坏了。然后从下往上逐层测试：先用 `ip a` 查看你的地址，再用 `ip route` 查看路由，再用 `ping 8.8.8.8` 测试互联网，最后用 `nslookup example.com` 测试域名。第一个失败的测试会告诉你问题出在哪里，它上面的一切都只是后果。一次只改一件事，每次修改后都重新测试，否则你永远不知道是哪次修改解决了问题。把你尝试过的事情记下来，因为过了一个小时，没有人记得步骤的顺序。沉着的方法比乱敲命令更快，即使压力很大也是如此。"
 },
 "c8-logs": {
  "es": "Los registros son la memoria del servidor, y normalmente te dicen qué salió mal antes de que tengas que adivinar. El comando `journalctl -u NAME` muestra los mensajes de un servicio, y `-n 5` limita la salida a las últimas cinco líneas. Los registros de aplicaciones y del sistema también viven en `/var/log`, por ejemplo `/var/log/auth.log` para los inicios de sesión. Combina las herramientas de capítulos anteriores, como `grep` para filtrar las líneas que te importan y `tail -n 3` para quedarte solo con las más nuevas. Fíjate en la hora de cada mensaje, porque la causa suele ser el primer error y no el último. Un error que se repite muchas veces es un solo problema, así que cuéntalo con `grep -c` antes de perseguir cada línea. Cuando encuentres el primer error, recuerda su redacción exacta, porque es la mejor pista para la solución.",
  "de": "Protokolle sind das Gedächtnis des Servers, und sie verraten dir meist, was schiefgelaufen ist, bevor du raten musst. Der Befehl `journalctl -u NAME` zeigt die Meldungen eines Dienstes, und `-n 5` begrenzt die Ausgabe auf die letzten fünf Zeilen. Anwendungs- und Systemprotokolle liegen außerdem in `/var/log`, zum Beispiel `/var/log/auth.log` für Anmeldungen. Kombiniere die Werkzeuge aus früheren Kapiteln, etwa `grep`, um die interessanten Zeilen zu filtern, und `tail -n 3`, um nur die neuesten zu behalten. Achte auf die Uhrzeit jeder Meldung, denn die Ursache ist meist der erste Fehler und nicht der letzte. Ein Fehler, der sich oft wiederholt, ist ein einziges Problem, also zähle ihn mit `grep -c`, bevor du jeder Zeile nachjagst. Wenn du den ersten Fehler findest, merke dir seinen genauen Wortlaut, denn er ist der beste Hinweis für die Lösung.",
  "la": "Acta sunt memoria servitoris, et plerumque tibi dicunt quid erraverit antequam coniectare debeas. Imperium `journalctl -u NAME` nuntia unius servitii ostendit, et `-n 5` exitum ad quinque ultimas lineas limitat. Acta applicationum et systematis etiam in `/var/log` habitant, exempli gratia `/var/log/auth.log` pro ingressibus. Instrumenta ex capitibus prioribus coniunge, ut `grep` ad lineas quas curas filtrandas et `tail -n 3` ad recentissimas tantum servandas. Respice horam cuiusque nuntii, quia causa plerumque est primus error, non ultimus. Error qui saepe repetitur unum problema est, itaque eum numera cum `grep -c` antequam omnem lineam sequeris. Cum primum errorem invenis, verba eius accurata memento, quia optimum indicium pro solutione sunt.",
  "th": "บันทึกคือความทรงจำของเซิร์ฟเวอร์ และมักบอกคุณว่าอะไรผิดพลาดก่อนที่คุณจะต้องเดา คำสั่ง `journalctl -u NAME` แสดงข้อความของบริการหนึ่ง และ `-n 5` จำกัดเอาต์พุตไว้ที่ห้าบรรทัดสุดท้าย บันทึกของแอปพลิเคชันและระบบอยู่ใน `/var/log` เช่น `/var/log/auth.log` สำหรับการล็อกอิน รวมเครื่องมือจากบทก่อนๆ เช่น `grep` เพื่อกรองบรรทัดที่สนใจ และ `tail -n 3` เพื่อเก็บเฉพาะบรรทัดใหม่ที่สุด ดูเวลาของแต่ละข้อความ เพราะสาเหตุมักเป็นข้อผิดพลาดแรก ไม่ใช่ข้อสุดท้าย ข้อผิดพลาดที่เกิดซ้ำหลายครั้งคือปัญหาเดียว จึงให้นับด้วย `grep -c` ก่อนจะไล่ตามทุกบรรทัด เมื่อพบข้อผิดพลาดแรก ให้จำถ้อยคำที่แน่นอนของมันไว้ เพราะเป็นเบาะแสที่ดีที่สุดสำหรับการแก้",
  "ja": "ログはサーバーの記憶であり、当てずっぽうをする前に、たいてい何が起きたかを教えてくれます。コマンド `journalctl -u NAME` は 1 つのサービスのメッセージを表示し、`-n 5` は出力を最後の 5 行に制限します。アプリケーションやシステムのログは `/var/log` にもあり、たとえばログインについては `/var/log/auth.log` です。これまでの章の道具を組み合わせ、気になる行を絞る `grep` と、最新の行だけを残す `tail -n 3` を使いましょう。各メッセージの時刻を見てください、原因はたいてい最後のエラーではなく最初のエラーだからです。何度も繰り返すエラーは 1 つの問題なので、すべての行を追いかける前に `grep -c` で数えましょう。最初のエラーを見つけたら、その正確な文言を覚えておいてください、解決策を探す最良の手がかりになるからです。",
  "zh": "日志是服务器的记忆，通常在你不得不猜测之前就告诉你哪里出了问题。命令 `journalctl -u NAME` 显示某个服务的消息，`-n 5` 把输出限制为最后五行。应用程序和系统的日志也放在 `/var/log` 里，例如登录日志是 `/var/log/auth.log`。把前面章节的工具组合起来，比如用 `grep` 过滤你关心的行，用 `tail -n 3` 只保留最新的几行。留意每条消息的时间，因为原因通常是第一个错误，而不是最后一个。反复出现很多次的错误只是一个问题，所以在追查每一行之前先用 `grep -c` 数一数。找到第一个错误后，记住它的确切措辞，因为这是找到解决办法的最佳线索。"
 },
 "c8-reach": {
  "es": "Un servicio puede fallar de tres maneras distintas, y cada una necesita una prueba diferente. Primero, si está en marcha, algo que responde `systemctl status nginx`. Segundo, si está escuchando en el puerto que esperas, algo que muestra `ss -tuln`. Tercero, si un visitante puede llegar a él, lo que pruebas con `nc -zv 192.168.1.50 80` o con `curl -I http://localhost`. Si el servicio no está en marcha, lee su diario, y si está en marcha pero no escucha, revisa su configuración. Si escucha pero los visitantes siguen fallando, piensa en el cortafuegos. Este orden ahorra tiempo porque cada respuesta descarta un grupo entero de causas.",
  "de": "Ein Dienst kann auf drei verschiedene Arten ausfallen, und jede Art braucht einen anderen Test. Erstens, läuft er, was `systemctl status nginx` beantwortet. Zweitens, lauscht er auf dem erwarteten Port, was `ss -tuln` zeigt. Drittens, kann ein Besucher ihn erreichen, was du mit `nc -zv 192.168.1.50 80` oder mit `curl -I http://localhost` testest. Läuft der Dienst nicht, lies sein Journal, und läuft er, lauscht aber nicht, prüfe seine Konfiguration. Lauscht er, aber Besucher scheitern trotzdem, denke an die Firewall. Diese Reihenfolge spart Zeit, weil jede Antwort eine ganze Gruppe von Ursachen ausschließt.",
  "la": "Servitium tribus modis diversis deficere potest, et quisque modus aliam probationem requirit. Primum, currit necne, quod `systemctl status nginx` respondet. Secundum, auscultat in porta quam exspectas necne, quod `ss -tuln` ostendit. Tertium, potestne visitator eum attingere, quod probas cum `nc -zv 192.168.1.50 80` vel cum `curl -I http://localhost`. Si servitium non currit, diarium eius lege, et si currit sed non auscultat, configurationem eius inspice. Si auscultat sed visitatores tamen deficiunt, de muro igneo cogita. Hic ordo tempus servat quia omne responsum totum genus causarum excludit.",
  "th": "บริการอาจล้มเหลวได้สามแบบ และแต่ละแบบต้องใช้การทดสอบต่างกัน อย่างแรก มันทำงานอยู่หรือไม่ ซึ่ง `systemctl status nginx` ตอบได้ อย่างที่สอง มันฟังอยู่ที่พอร์ตที่คุณคาดหรือไม่ ซึ่ง `ss -tuln` แสดงให้เห็น อย่างที่สาม ผู้เข้าชมเข้าถึงมันได้หรือไม่ ซึ่งคุณทดสอบด้วย `nc -zv 192.168.1.50 80` หรือด้วย `curl -I http://localhost` ถ้าบริการไม่ทำงาน ให้อ่านเจอร์นัลของมัน และถ้าทำงานแต่ไม่ฟัง ให้ตรวจการตั้งค่า ถ้าฟังอยู่แต่ผู้เข้าชมยังล้มเหลว ให้นึกถึงไฟร์วอลล์ ลำดับนี้ประหยัดเวลา เพราะทุกคำตอบตัดกลุ่มสาเหตุทั้งกลุ่มออกไป",
  "ja": "サービスは 3 通りの方法で失敗しうるので、それぞれに別のテストが必要です。第 1 に、動いているかどうかで、これは `systemctl status nginx` が答えます。第 2 に、期待するポートで待ち受けているかどうかで、これは `ss -tuln` が示します。第 3 に、訪問者が届くかどうかで、`nc -zv 192.168.1.50 80` や `curl -I http://localhost` で試します。サービスが動いていなければそのジャーナルを読み、動いているのに待ち受けていなければ設定を確認します。待ち受けているのに訪問者が失敗するなら、ファイアウォールを疑います。この順序は、答えが出るたびに原因のグループ全体を除外できるので、時間の節約になります。",
  "zh": "一个服务可能以三种不同的方式失败，每一种都需要不同的测试。第一，它是否在运行，这由 `systemctl status nginx` 回答。第二，它是否在你预期的端口上监听，这由 `ss -tuln` 显示。第三，访问者能否连到它，你可以用 `nc -zv 192.168.1.50 80` 或 `curl -I http://localhost` 来测试。如果服务没有运行，就读它的日志，如果它在运行却没有监听，就检查它的配置。如果它在监听但访问者仍然失败，就要想到防火墙。这个顺序能节省时间，因为每个答案都会排除一大类原因。"
 },
 "c8-slow": {
  "es": "Un servidor lento tiene uno de tres cuellos de botella, que son el procesador, la memoria o el disco, y cada uno tiene su propio comando. El comando `uptime` muestra la carga media, y un número superior a la cantidad de núcleos del procesador significa que hay trabajo esperando. El comando `free` muestra cuánta memoria se usa y cuánta está disponible. El comando `df -h` muestra si un sistema de archivos está casi lleno, y `du -sh FOLDER` encuentra lo que ocupa el espacio. El comando `ps aux` lista todos los procesos con su parte de procesador y memoria, así que el más voraz destaca. Antes de detener un proceso, asegúrate de entender qué hace, porque matar el programa equivocado puede causar más daño que la lentitud. Si un `kill` normal se ignora, `kill -9` fuerza el final, pero úsalo como último paso.",
  "de": "Ein langsamer Server hat einen von drei Engpässen, nämlich Prozessor, Speicher oder Festplatte, und jeder hat seinen eigenen Befehl. Der Befehl `uptime` zeigt die durchschnittliche Last, und eine Zahl über der Anzahl der Prozessorkerne bedeutet, dass Arbeit wartet. Der Befehl `free` zeigt, wie viel Speicher belegt und wie viel verfügbar ist. Der Befehl `df -h` zeigt, ob ein Dateisystem fast voll ist, und `du -sh FOLDER` findet, was den Platz belegt. Der Befehl `ps aux` listet alle Prozesse mit ihrem Anteil an Prozessor und Speicher auf, sodass ein gieriger auffällt. Bevor du einen Prozess beendest, vergewissere dich, dass du verstehst, was er tut, denn das Beenden des falschen Programms kann mehr Schaden anrichten als die Langsamkeit. Wird ein normales `kill` ignoriert, erzwingt `kill -9` das Ende, aber nutze es als letzten Schritt.",
  "la": "Servitor lentus unum ex tribus angustiis habet, quae sunt processor, memoria vel discus, et quaeque suum imperium habet. Imperium `uptime` onus medium ostendit, et numerus maior quam numerus nucleorum processoris significat opus exspectare. Imperium `free` ostendit quantum memoriae adhibeatur et quantum praesto sit. Imperium `df -h` ostendit num systema tabularum paene plenum sit, et `du -sh FOLDER` invenit quid spatium occupet. Imperium `ps aux` omnes processus cum parte processoris et memoriae enumerat, itaque avidus eminet. Antequam processum sistis, cura ut intellegas quid faciat, quia programma falsum necare plus damni facere potest quam lentitudo. Si `kill` normale neglegitur, `kill -9` finem cogit, sed eo utere ut ultimo gradu.",
  "th": "เซิร์ฟเวอร์ที่ช้ามีคอขวดหนึ่งในสามอย่าง คือโปรเซสเซอร์ หน่วยความจำ หรือดิสก์ และแต่ละอย่างมีคำสั่งของตัวเอง คำสั่ง `uptime` แสดงค่าเฉลี่ยของโหลด และตัวเลขที่สูงกว่าจำนวนคอร์ของโปรเซสเซอร์หมายความว่ามีงานรออยู่ คำสั่ง `free` แสดงว่าใช้หน่วยความจำไปเท่าไรและเหลือเท่าไร คำสั่ง `df -h` แสดงว่าระบบไฟล์เกือบเต็มหรือไม่ และ `du -sh FOLDER` หาว่าอะไรกินพื้นที่ คำสั่ง `ps aux` แสดงโพรเซสทั้งหมดพร้อมสัดส่วนของโปรเซสเซอร์และหน่วยความจำ ตัวที่ตะกละจึงเด่นขึ้นมา ก่อนหยุดโพรเซส ให้แน่ใจว่าคุณเข้าใจว่ามันทำอะไร เพราะการฆ่าโปรแกรมผิดตัวอาจสร้างความเสียหายมากกว่าความช้า ถ้า `kill` ปกติถูกเมิน `kill -9` จะบังคับให้จบ แต่ให้ใช้เป็นขั้นสุดท้าย",
  "ja": "遅いサーバーには、プロセッサー、メモリ、ディスクのいずれかのボトルネックがあり、それぞれに専用のコマンドがあります。コマンド `uptime` はロードアベレージを表示し、プロセッサーのコア数を超える数字は、処理が待たされていることを意味します。コマンド `free` は、メモリがどれだけ使われ、どれだけ使えるかを表示します。コマンド `df -h` はファイルシステムがほぼ満杯かどうかを表示し、`du -sh FOLDER` は何が容量を使っているかを見つけます。コマンド `ps aux` はすべてのプロセスをプロセッサーとメモリの使用割合とともに一覧にするので、大食いのものが目立ちます。プロセスを止める前に、それが何をするのかを必ず理解してください。間違ったプログラムを終了させると、遅さ以上の被害が出ることがあるからです。通常の `kill` が無視されたら `kill -9` で強制的に終了できますが、最後の手段にしましょう。",
  "zh": "慢的服务器有三种瓶颈之一，分别是处理器、内存或磁盘，每一种都有自己的命令。命令 `uptime` 显示平均负载，数字超过处理器核心数就意味着有工作在排队等待。命令 `free` 显示内存用了多少、还有多少可用。命令 `df -h` 显示文件系统是否快满了，`du -sh FOLDER` 找出是什么占用了空间。命令 `ps aux` 列出所有进程及其占用的处理器和内存比例，所以贪婪的进程会很显眼。在停止一个进程之前，先确保你明白它是做什么的，因为杀掉错误的程序造成的损害可能比缓慢更大。如果普通的 `kill` 被忽略，`kill -9` 会强制结束它，但要把它当作最后一步。"
 },
 "c8-denied": {
  "es": "El mensaje Permission denied es uno de los más comunes que verás, y siempre tiene un motivo concreto. Empieza por saber quién eres, usando `id`, que muestra tu nombre de usuario y tus grupos. Después mira el archivo con `ls -l`, que muestra el propietario, el grupo y las letras de los permisos. Compara ambos: el propietario usa el primer conjunto de letras, los miembros del grupo usan el segundo y todos los demás usan el tercero. Para entrar en una carpeta necesitas el permiso de ejecución sobre ella, y para leer un archivo necesitas el permiso de lectura. Arregla lo más pequeño posible, por ejemplo `chmod u+x script.sh` para el propietario, en lugar de `chmod 777` para todos. Si un archivo pertenece a root y solo necesitas leerlo, usa `sudo` para ese único comando.",
  "de": "Die Meldung Permission denied gehört zu den häufigsten, die du sehen wirst, und sie hat immer einen konkreten Grund. Beginne damit, wer du bist, mit `id`, das deinen Benutzernamen und deine Gruppen zeigt. Sieh dir dann die Datei mit `ls -l` an, das den Besitzer, die Gruppe und die Rechtebuchstaben zeigt. Vergleiche beides: Der Besitzer nutzt den ersten Satz Buchstaben, Mitglieder der Gruppe den zweiten und alle anderen den dritten. Um einen Ordner zu betreten, brauchst du das Ausführungsrecht darauf, und um eine Datei zu lesen, brauchst du das Leserecht. Behebe das kleinste mögliche Problem, zum Beispiel `chmod u+x script.sh` für den Besitzer, statt `chmod 777` für alle. Gehört eine Datei root und du musst sie nur lesen, nutze `sudo` für diesen einen Befehl.",
  "la": "Nuntius Permission denied unus ex frequentissimis est quos videbis, et semper causam certam habet. Incipe a quis sis, cum `id`, quod nomen usoris et greges tuos ostendit. Deinde tabulam inspice cum `ls -l`, quod dominum, gregem et litteras permissionum ostendit. Utraque compara: dominus primam seriem litterarum adhibet, membra gregis secundam, et omnes alii tertiam. Ut plicam intres, permissione exsequendi in ea eges, et ut tabulam legas, permissione legendi eges. Corrige minimum quod potes, exempli gratia `chmod u+x script.sh` pro domino, non `chmod 777` pro omnibus. Si tabula ad radicem pertinet et legere tantum debes, `sudo` adhibe pro illo uno imperio.",
  "th": "ข้อความ Permission denied เป็นข้อความที่คุณจะพบบ่อยที่สุดอย่างหนึ่ง และมันมีเหตุผลที่เป็นรูปธรรมเสมอ เริ่มจากการรู้ว่าคุณคือใคร ด้วย `id` ซึ่งแสดงชื่อผู้ใช้และกลุ่มของคุณ จากนั้นดูไฟล์ด้วย `ls -l` ซึ่งแสดงเจ้าของ กลุ่ม และตัวอักษรสิทธิ์ เปรียบเทียบสองอย่างนี้ เจ้าของใช้ชุดตัวอักษรชุดแรก สมาชิกกลุ่มใช้ชุดที่สอง และคนอื่นทั้งหมดใช้ชุดที่สาม การเข้าโฟลเดอร์ต้องมีสิทธิ์รันบนโฟลเดอร์นั้น และการอ่านไฟล์ต้องมีสิทธิ์อ่าน แก้สิ่งที่เล็กที่สุดเท่าที่ทำได้ เช่น `chmod u+x script.sh` สำหรับเจ้าของ แทนที่จะใช้ `chmod 777` กับทุกคน ถ้าไฟล์เป็นของ root และคุณแค่ต้องอ่าน ให้ใช้ `sudo` กับคำสั่งเดียวนั้น",
  "ja": "Permission denied というメッセージは最もよく目にするものの 1 つで、必ず具体的な理由があります。まず、ユーザー名とグループを表示する `id` で、自分が誰なのかを確かめます。次に、所有者、グループ、権限の文字を表示する `ls -l` でファイルを見ます。両者を比べると、所有者は最初の文字の組、グループのメンバーは 2 番目、それ以外の全員は 3 番目を使います。フォルダーに入るにはその実行権限が必要で、ファイルを読むには読み取り権限が必要です。直すのはできるだけ小さな部分にしましょう。全員向けの `chmod 777` ではなく、たとえば所有者向けの `chmod u+x script.sh` です。ファイルが root のもので読むだけでよいなら、その 1 つのコマンドにだけ `sudo` を使います。",
  "zh": "Permission denied 这条消息是你最常看到的消息之一，而且它总有具体的原因。先用 `id` 弄清你是谁，它会显示你的用户名和所属的组。然后用 `ls -l` 查看文件，它会显示所有者、组和权限字母。把两者对照：所有者使用第一组字母，组成员使用第二组，其他所有人使用第三组。进入一个文件夹需要对它有执行权限，读取一个文件需要有读权限。尽量只修复最小的地方，比如给所有者加 `chmod u+x script.sh`，而不是给所有人 `chmod 777`。如果文件属于 root 而你只需要读取它，就只对那一条命令使用 `sudo`。"
 },
 "c8-safe": {
  "es": "Toda solución es también un riesgo, así que debes cambiar las cosas de una manera que puedas deshacer. Antes de editar un archivo de configuración, cópialo como copia de seguridad, por ejemplo con `sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`. Después haz una pequeña edición, como `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf`, y prueba. Si el resultado es peor, restaura la copia con `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf`, y vuelves al punto de partida. Tras restaurar, lee el archivo con `cat` para confirmar que es el original. La misma idea vale para las reglas del cortafuegos, donde anotas cada regla que añades para poder borrarla de nuevo. Un cambio que no puedes deshacer debe probarse primero en otro lugar.",
  "de": "Jede Korrektur ist auch ein Risiko, deshalb solltest du Dinge so ändern, dass du sie rückgängig machen kannst. Bevor du eine Konfigurationsdatei bearbeitest, kopiere sie als Sicherung, zum Beispiel mit `sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`. Mache dann eine kleine Änderung, etwa `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf`, und teste. Ist das Ergebnis schlechter, stelle die Sicherung mit `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf` wieder her, und du bist wieder am Anfang. Lies die Datei nach dem Wiederherstellen mit `cat`, um zu bestätigen, dass es das Original ist. Dieselbe Idee gilt für Firewall-Regeln, bei denen du jede hinzugefügte Regel notierst, damit du sie wieder löschen kannst. Eine Änderung, die du nicht rückgängig machen kannst, sollte zuerst woanders getestet werden.",
  "la": "Omnis correctio etiam periculum est, itaque res ita mutare debes ut eas rescindere possis. Antequam tabulam configurationis edis, eam in copiam tutelae describe, exempli gratia cum `sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`. Deinde unam parvam mutationem fac, ut `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf`, et proba. Si eventus peior est, copiam restitue cum `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf`, et ad initium redisti. Post restitutionem tabulam lege cum `cat` ut confirmes eam esse originalem. Eadem ratio valet pro regulis muri ignei, ubi omnem regulam additam notas ut eam iterum delere possis. Mutatio quam rescindere non potes prius alibi probanda est.",
  "th": "ทุกการแก้ไขก็คือความเสี่ยงด้วย คุณจึงควรเปลี่ยนสิ่งต่างๆ ในแบบที่ย้อนกลับได้ ก่อนแก้ไฟล์การตั้งค่า ให้คัดลอกเป็นไฟล์สำรอง เช่นด้วย `sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak` จากนั้นแก้เล็กน้อยครั้งเดียว เช่น `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf` แล้วทดสอบ ถ้าผลแย่ลง ให้กู้ไฟล์สำรองด้วย `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf` และคุณก็กลับมาที่จุดเริ่มต้น หลังกู้คืน ให้อ่านไฟล์ด้วย `cat` เพื่อยืนยันว่าเป็นต้นฉบับ แนวคิดเดียวกันใช้กับกฎไฟร์วอลล์ ซึ่งคุณจดทุกกฎที่เพิ่มไว้เพื่อให้ลบออกได้อีก การเปลี่ยนแปลงที่ย้อนกลับไม่ได้ควรทดสอบที่อื่นก่อน",
  "ja": "修正にはすべてリスクが伴うので、元に戻せるやり方で変更するべきです。設定ファイルを編集する前に、たとえば `sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak` でバックアップにコピーします。次に `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf` のような小さな編集を 1 つ行い、テストします。結果が悪くなったら `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf` でバックアップを復元すれば、出発点に戻れます。復元したら `cat` でファイルを読み、元のものになっていることを確かめます。同じ考え方はファイアウォールのルールにも当てはまり、追加したルールをすべて書き留めておけば、もう一度削除できます。元に戻せない変更は、まず別の場所でテストするべきです。",
  "zh": "每一次修复同时也是一次风险，所以你应该用可以撤销的方式进行修改。编辑配置文件之前，先把它复制成备份，例如用 `sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`。然后做一处小的修改，比如 `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf`，再进行测试。如果结果更糟，就用 `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf` 恢复备份，你就回到了起点。恢复之后，用 `cat` 读一下文件，确认它就是原来的内容。同样的思路也适用于防火墙规则，把你添加的每条规则记下来，就可以再把它删掉。无法撤销的修改应该先在别处测试。"
 },
 "c8-diag": {
  "es": "Cuando compruebas las mismas cosas en cada incidente, un script lo hace más rápido y nunca olvida un paso. Un script de diagnóstico son simplemente los comandos que ejecutarías a mano, uno por línea o unidos con puntos y coma. Para una primera comprobación son útiles tres datos: `hostname` dice en qué máquina estás, `uptime` muestra la carga y `df -h` muestra el disco. El script escribe en la pantalla, y guardas el resultado con una redirección, como en `./diag.sh > ~/diag.txt`. Un informe guardado se puede adjuntar a una incidencia o comparar con otro día, lo que hace visibles los problemas lentos. Más adelante puedes ampliar el script con más comprobaciones, como `free` y `ss -tuln`. Mantén el script pequeño y la salida legible, porque la leerás bajo presión.",
  "de": "Wenn du bei jedem Vorfall dieselben Dinge prüfst, erledigt ein Skript das schneller und vergisst nie einen Schritt. Ein Diagnoseskript besteht einfach aus den Befehlen, die du von Hand ausführen würdest, einer pro Zeile oder mit Semikolons verbunden. Für eine erste Prüfung sind drei Fakten nützlich: `hostname` sagt, auf welcher Maschine du bist, `uptime` zeigt die Last und `df -h` zeigt die Festplatte. Das Skript gibt auf dem Bildschirm aus, und das Ergebnis speicherst du mit einer Umleitung wie in `./diag.sh > ~/diag.txt`. Ein gespeicherter Bericht lässt sich an ein Ticket anhängen oder mit einem anderen Tag vergleichen, wodurch langsame Probleme sichtbar werden. Später kannst du das Skript um weitere Prüfungen erweitern, etwa `free` und `ss -tuln`. Halte das Skript klein und die Ausgabe lesbar, denn du wirst sie unter Druck lesen.",
  "la": "Cum in quovis casu eadem probas, scriptum id celerius facit et numquam gradum obliviscitur. Scriptum diagnosticum simpliciter sunt imperia quae manu ageres, unum per lineam aut punctis et commatis coniuncta. Ad primam probationem tria facta utilia sunt: `hostname` dicit in qua machina sis, `uptime` onus ostendit, et `df -h` discum ostendit. Scriptum in tabula ostendit, et eventum servas cum redirectione, ut in `./diag.sh > ~/diag.txt`. Relatio servata tesserae addi vel cum alio die comparari potest, quo problemata lenta conspicua fiunt. Postea scriptum cum pluribus probationibus augere potes, ut `free` et `ss -tuln`. Scriptum parvum et exitum legibilem serva, quia eum sub pressura leges.",
  "th": "เมื่อคุณตรวจสิ่งเดิมๆ ในทุกเหตุการณ์ สคริปต์ทำได้เร็วกว่าและไม่เคยลืมขั้นตอน สคริปต์วินิจฉัยก็คือคำสั่งที่คุณจะรันด้วยมือ บรรทัดละหนึ่งคำสั่งหรือเชื่อมด้วยเซมิโคลอน สำหรับการตรวจครั้งแรก ข้อเท็จจริงสามอย่างมีประโยชน์ คือ `hostname` บอกว่าคุณอยู่เครื่องไหน `uptime` แสดงโหลด และ `df -h` แสดงดิสก์ สคริปต์พิมพ์ลงหน้าจอ และคุณบันทึกผลด้วยการเปลี่ยนเส้นทาง เช่นใน `./diag.sh > ~/diag.txt` รายงานที่บันทึกไว้แนบกับตั๋วหรือเทียบกับอีกวันได้ ทำให้เห็นปัญหาที่ค่อยๆ เกิดขึ้น ภายหลังคุณขยายสคริปต์ด้วยการตรวจเพิ่ม เช่น `free` และ `ss -tuln` ทำสคริปต์ให้เล็กและเอาต์พุตอ่านง่าย เพราะคุณจะอ่านมันภายใต้ความกดดัน",
  "ja": "障害のたびに同じことを確認するなら、スクリプトのほうが速く、手順を忘れることもありません。診断スクリプトは、手で実行するコマンドを 1 行に 1 つずつ、またはセミコロンでつないで並べただけのものです。最初の確認には 3 つの情報が役立ち、`hostname` はどのマシンにいるかを、`uptime` は負荷を、`df -h` はディスクを示します。スクリプトは画面に出力し、結果は `./diag.sh > ~/diag.txt` のようにリダイレクトで保存します。保存したレポートはチケットに添付したり別の日と比べたりでき、ゆっくり進む問題も見えるようになります。のちに `free` や `ss -tuln` のような確認を加えて、スクリプトを拡張できます。プレッシャーのもとで読むことになるので、スクリプトは小さく、出力は読みやすく保ちましょう。",
  "zh": "如果每次故障你都要检查同样的东西，脚本做起来更快，而且从不会漏掉某一步。诊断脚本就是你手工会运行的那些命令，每行一条，或者用分号连接。做第一次检查时，三项信息很有用：`hostname` 说明你在哪台机器上，`uptime` 显示负载，`df -h` 显示磁盘。脚本把结果输出到屏幕，你用重定向保存它，比如 `./diag.sh > ~/diag.txt`。保存下来的报告可以附在工单里，也可以和另一天的对比，这样缓慢出现的问题就变得可见了。以后你可以给脚本增加更多检查，比如 `free` 和 `ss -tuln`。让脚本保持精简、输出易读，因为你要在压力之下阅读它。"
 },
 "c8-report": {
  "es": "El último paso de todo incidente es un informe escrito breve, porque la siguiente persona, o tú dentro de tres meses, lo necesitará. Un buen informe responde a tres preguntas: cuál fue el síntoma, cuál fue la causa y qué hiciste para arreglarlo. Puedes escribirlo con `echo` y añadir cada línea con `>>`, de modo que el archivo crece línea a línea. Usa etiquetas sencillas al principio de cada línea, como `Symptom:`, `Cause:` y `Fix:`. Limita cada respuesta a una frase clara con los nombres de los archivos, servicios y direcciones implicados. Añade lo que harías para evitar el problema, porque eso convierte una reparación en una mejora. Los empleadores valoran a los administradores que documentan su trabajo, así que este hábito forma parte del oficio.",
  "de": "Der letzte Schritt jedes Vorfalls ist ein kurzer schriftlicher Bericht, denn die nächste Person, oder du in drei Monaten, wird ihn brauchen. Ein guter Bericht beantwortet drei Fragen, nämlich was das Symptom war, was die Ursache war und was du zur Behebung getan hast. Du kannst ihn mit `echo` schreiben und jede Zeile mit `>>` anhängen, sodass die Datei Zeile für Zeile wächst. Verwende am Anfang jeder Zeile schlichte Bezeichner wie `Symptom:`, `Cause:` und `Fix:`. Halte jede Antwort auf einen klaren Satz mit den Namen der beteiligten Dateien, Dienste und Adressen. Ergänze, was du tun würdest, um das Problem zu verhindern, denn das macht aus einer Reparatur eine Verbesserung. Arbeitgeber schätzen Administratoren, die ihre Arbeit dokumentieren, deshalb gehört diese Gewohnheit zum Beruf.",
  "la": "Ultimus gradus cuiusque casus est relatio scripta brevis, quia proxima persona, vel tu post tres menses, ea egebit. Bona relatio tribus quaestionibus respondet, quae sunt quod symptoma fuerit, quae causa fuerit, et quid ad solvendum feceris. Eam scribere potes cum `echo` et quamque lineam addere cum `>>`, ita ut tabula linea per lineam crescat. Utere signis simplicibus in principio cuiusque lineae, ut `Symptom:`, `Cause:` et `Fix:`. Quodque responsum ad unam sententiam claram cum nominibus tabularum, servitiorum et inscriptionum implicatarum redige. Adde quid faceres ad problema prohibendum, quia hoc reparationem in emendationem vertit. Conductores administratores aestimant qui opus suum documentant, itaque haec consuetudo pars muneris est.",
  "th": "ขั้นสุดท้ายของทุกเหตุการณ์คือรายงานสั้นๆ เป็นลายลักษณ์อักษร เพราะคนต่อไป หรือตัวคุณเองในอีกสามเดือนจะต้องใช้ รายงานที่ดีตอบสามคำถาม คืออาการคืออะไร สาเหตุคืออะไร และคุณทำอะไรเพื่อแก้ คุณเขียนด้วย `echo` และต่อแต่ละบรรทัดด้วย `>>` ไฟล์จึงเติบโตทีละบรรทัด ใช้ป้ายกำกับเรียบง่ายที่ต้นแต่ละบรรทัด เช่น `Symptom:` `Cause:` และ `Fix:` เขียนแต่ละคำตอบเป็นประโยคชัดเจนหนึ่งประโยค พร้อมชื่อไฟล์ บริการ และที่อยู่ที่เกี่ยวข้อง เพิ่มสิ่งที่คุณจะทำเพื่อป้องกันปัญหา เพราะนั่นเปลี่ยนการซ่อมให้เป็นการปรับปรุง นายจ้างให้ค่ากับผู้ดูแลระบบที่บันทึกงานของตน ดังนั้นนิสัยนี้จึงเป็นส่วนหนึ่งของงาน",
  "ja": "あらゆる障害の最後の手順は短い報告書です。次の担当者、あるいは 3 か月後のあなた自身が必要とするからです。よい報告書は、症状は何だったか、原因は何だったか、直すために何をしたかという 3 つの問いに答えます。`echo` で書き、各行を `>>` で追加すれば、ファイルが 1 行ずつ育ちます。各行の頭には、`Symptom:`、`Cause:`、`Fix:` のような分かりやすいラベルを付けます。各回答は、関係するファイル、サービス、アドレスの名前を入れた、明確な 1 文にまとめます。問題を防ぐために何をするかも加えると、修理が改善に変わります。雇用主は仕事を文書化する管理者を高く評価するので、この習慣は仕事の一部です。",
  "zh": "每次故障的最后一步都是一份简短的书面报告，因为下一个人，或者三个月后的你自己，会需要它。好的报告回答三个问题，也就是症状是什么、原因是什么、你做了什么来修复。你可以用 `echo` 写它，并用 `>>` 追加每一行，这样文件就一行一行地增长。在每一行开头使用简单的标签，比如 `Symptom:`、`Cause:` 和 `Fix:`。每个回答都写成一句清晰的话，包含所涉及的文件、服务和地址的名称。再加上你为防止问题再次发生会做什么，因为这会把一次修理变成一次改进。雇主看重记录自己工作的管理员，所以这个习惯是工作的一部分。"
 },
 "c8-sc-web": {
  "es": "Tras un reinicio planificado el sitio web ya no carga, y los clientes ya están escribiendo correos. Recorre las capas: si el servicio web está en marcha, si está escuchando y si un visitante puede llegar a él. Descubrirás que el reinicio sacó a la luz dos errores antiguos, porque el servicio nunca se configuró para arrancar con el sistema y el cortafuegos no conoce el puerto web. Arréglalo todo para siempre, de modo que el próximo reinicio no cause el mismo problema.",
  "de": "Nach einem geplanten Neustart lädt die Website nicht mehr, und die Kunden schreiben bereits E-Mails. Gehe die Schichten durch: Läuft der Webdienst, lauscht er, und kann ein Besucher ihn erreichen. Du wirst feststellen, dass der Neustart zwei alte Fehler aufgedeckt hat, denn der Dienst war nie für den Start beim Hochfahren eingerichtet und die Firewall kennt den Webport nicht. Behebe alles dauerhaft, damit der nächste Neustart nicht dieselben Probleme verursacht.",
  "la": "Post renovationem destinatam situs interretialis non iam oneratur, et clientes iam epistulas scribunt. Percurre gradus: currit servitium interretiale, auscultatne, et potestne visitator id attingere. Invenies renovationem duos errores antiquos revelavisse, quia servitium numquam ad initium systematis constitutum erat et murus igneus portam interretialem non novit. Omnia perpetuo corrige, ut proxima renovatio idem malum non faciat.",
  "th": "หลังรีบูตตามแผน เว็บไซต์ไม่โหลดอีกต่อไป และลูกค้าก็เริ่มเขียนอีเมลมาแล้ว ไล่ดูทีละชั้น คือบริการเว็บทำงานอยู่ไหม มันฟังอยู่ไหม และผู้เข้าชมเข้าถึงได้ไหม คุณจะพบว่าการรีบูตเผยข้อผิดพลาดเก่าสองอย่าง เพราะบริการไม่เคยถูกตั้งให้เริ่มตอนบูต และไฟร์วอลล์ไม่รู้จักพอร์ตเว็บ แก้ทุกอย่างให้ถาวร เพื่อให้การรีบูตครั้งหน้าไม่เกิดปัญหาเดิม",
  "ja": "予定されていた再起動のあと、ウェブサイトが表示されなくなり、顧客はすでにメールを書き始めています。階層をたどり、ウェブサービスが動いているか、待ち受けているか、訪問者が届くかを確認してください。再起動によって古い間違いが 2 つ明らかになります。サービスがブート時に起動する設定になったことはなく、ファイアウォールもウェブのポートを知らないのです。次回の再起動で同じ問題が起きないよう、すべてを恒久的に直してください。",
  "zh": "一次计划内的重启之后，网站再也打不开了，客户已经在写邮件了。逐层排查：网页服务是否在运行，是否在监听，访问者能否连到它。你会发现这次重启暴露了两个旧错误，因为这个服务从未被设置为开机启动，而且防火墙不知道网页端口。把一切都永久修好，这样下次重启就不会再出同样的问题。"
 },
 "c8-sc-slow": {
  "es": "Los usuarios se quejan de que todo en el servidor va lento, y la monitorización muestra que el disco está casi lleno. Hay dos culpables, un programa que devora el procesador y un archivo enorme que devora el disco. Encuentra a ambos con las herramientas para procesos y espacio en disco, luego detén el programa y elimina solo el archivo que sea seguro eliminar. Termina como un profesional anotando lo que encontraste, para que el siguiente administrador no tenga que buscar de nuevo.",
  "de": "Die Benutzer beklagen, dass auf dem Server alles langsam ist, und die Überwachung zeigt, dass die Festplatte fast voll ist. Es gibt zwei Schuldige, ein Programm, das den Prozessor auffrisst, und eine riesige Datei, die die Festplatte füllt. Finde beide mit den Werkzeugen für Prozesse und Speicherplatz, stoppe dann das Programm und entferne nur die Datei, die sich gefahrlos entfernen lässt. Schließe wie ein Profi ab und schreibe auf, was du gefunden hast, damit der nächste Administrator nicht erneut suchen muss.",
  "la": "Usores queruntur omnia in servitore lenta esse, et custodia ostendit discum paene plenum esse. Duo rei sunt, unum programma quod processorem vorat et una ingens tabula quae discum occupat. Utrumque inveni cum instrumentis pro processibus et spatio disci, deinde programma siste et solam tabulam tolle quae tuto tolli potest. Ut peritus finem fac scribendo quid inveneris, ut proximus administrator iterum quaerere non debeat.",
  "th": "ผู้ใช้บ่นว่าทุกอย่างบนเซิร์ฟเวอร์ช้า และระบบเฝ้าระวังแสดงว่าดิสก์เกือบเต็ม มีตัวการสองอย่าง คือโปรแกรมหนึ่งที่กินโปรเซสเซอร์ และไฟล์ขนาดมหึมาหนึ่งไฟล์ที่กินดิสก์ หาทั้งสองด้วยเครื่องมือสำหรับโพรเซสและพื้นที่ดิสก์ จากนั้นหยุดโปรแกรมและลบเฉพาะไฟล์ที่ลบได้อย่างปลอดภัย จบอย่างมืออาชีพด้วยการจดสิ่งที่พบ เพื่อให้ผู้ดูแลระบบคนต่อไปไม่ต้องค้นหาอีก",
  "ja": "ユーザーはサーバーのすべてが遅いと訴えており、監視ではディスクがほぼ満杯だと表示されています。原因は 2 つで、プロセッサーを食いつぶすプログラムと、ディスクを食いつぶす巨大なファイルです。プロセスとディスク容量の道具で両方を見つけ、プログラムを止め、安全に削除できるファイルだけを削除してください。最後に、見つけたことを書き留めてプロらしく締めくくり、次の管理者が探し直さなくて済むようにします。",
  "zh": "用户抱怨服务器上的一切都很慢，监控显示磁盘快满了。罪魁祸首有两个，一个是吃光处理器的程序，一个是占满磁盘的巨大文件。用进程和磁盘空间的工具找出这两者，然后停止这个程序，并且只删除可以安全删除的文件。最后像专业人员那样，把你的发现记录下来，这样下一位管理员就不必再去查找。"
 },
 "c8-sc-deploy": {
  "es": "El script de despliegue `~/scripts/deploy.sh` debería copiar el informe al servidor web01, pero nunca llega nada allí. El script ni siquiera es ejecutable, y cuando se ejecuta, la copia es rechazada porque el servidor todavía no te conoce. Usa lo que aprendiste sobre permisos, scripts e inicios de sesión seguros para reparar toda la cadena. La prueba es sencilla: el archivo debe existir en web01 con el mismo contenido que tu copia local.",
  "de": "Das Deployment-Skript `~/scripts/deploy.sh` soll den Bericht auf den Server web01 kopieren, aber dort kommt nie etwas an. Das Skript ist nicht einmal ausführbar, und wenn es läuft, wird das Kopieren abgelehnt, weil der Server dich noch nicht kennt. Nutze, was du über Rechte, Skripte und sichere Anmeldungen gelernt hast, um die ganze Kette zu reparieren. Der Beweis ist einfach: Die Datei muss auf web01 mit demselben Inhalt wie deine lokale Kopie existieren.",
  "la": "Scriptum emissionis `~/scripts/deploy.sh` relationem ad servitorem web01 describere debet, sed nihil umquam illuc advenit. Scriptum ne exsecutabile quidem est, et cum curritur, copia recusatur quia servitor te nondum novit. Utere eis quae de permissionibus, scriptis et ingressibus tutis didicisti ad totam catenam reparandam. Probatio simplex est: tabula in web01 exstare debet cum eodem contentu quo copia tua locali.",
  "th": "สคริปต์ดีพลอย `~/scripts/deploy.sh` ควรคัดลอกรายงานไปยังเซิร์ฟเวอร์ web01 แต่ไม่เคยมีอะไรไปถึงที่นั่น สคริปต์ไม่ได้ตั้งให้รันได้ด้วยซ้ำ และเมื่อรัน การคัดลอกถูกปฏิเสธเพราะเซิร์ฟเวอร์ยังไม่รู้จักคุณ ใช้สิ่งที่คุณเรียนรู้เรื่องสิทธิ์ สคริปต์ และการล็อกอินที่ปลอดภัยเพื่อซ่อมทั้งสายโซ่ หลักฐานง่ายมาก คือไฟล์ต้องมีอยู่บน web01 พร้อมเนื้อหาเดียวกับสำเนาในเครื่องของคุณ",
  "ja": "デプロイスクリプト `~/scripts/deploy.sh` はレポートをサーバー web01 にコピーするはずですが、向こうには何も届きません。スクリプトは実行可能ですらなく、実行しても、サーバーがまだあなたを知らないためコピーが拒否されます。権限、スクリプト、安全なログインについて学んだことを使って、連鎖全体を修復してください。証明は簡単で、ローカルのコピーと同じ内容のファイルが web01 に存在することです。",
  "zh": "部署脚本 `~/scripts/deploy.sh` 本应把报告复制到服务器 web01，但那里从来没有收到任何东西。这个脚本甚至不是可执行的，而且运行时，复制会被拒绝，因为服务器还不认识你。运用你学到的关于权限、脚本和安全登录的知识，修复整条链路。证明很简单：web01 上必须存在这个文件，并且内容与你本地的副本相同。"
 },
 "exam-8": {
  "es": "Este cuestionario integrador combina todo lo de los ocho capítulos. El servidor está roto de varias maneras a la vez, y no hay pistas. Cada tarea de abajo recibe una marca en cuanto el terminal coincide con ella, y algunas tareas dependen de otras, así que busca un orden sensato. Completa las seis tareas para terminar el capítulo.",
  "de": "Dieses Abschluss-Quiz kombiniert alles aus allen acht Kapiteln. Der Server ist gleichzeitig auf mehrere Arten kaputt, und es gibt keine Hinweise. Jede Aufgabe unten bekommt einen Haken, sobald das Terminal zu ihr passt, und manche Aufgaben hängen von anderen ab, finde also eine sinnvolle Reihenfolge. Erledige alle sechs Aufgaben, um das Kapitel abzuschließen.",
  "la": "Haec quaestiuncula summa omnia ex octo capitibus coniungit. Servitor pluribus modis simul fractus est, et indicia non sunt. Quodque munus infra signum accipit simul ac terminale cum eo congruit, et quaedam munera ab aliis pendent, itaque ordinem prudentem inveni. Perfice omnia sex munera ut caput finias.",
  "th": "แบบทดสอบสรุปนี้รวมทุกอย่างจากทั้งแปดบท เซิร์ฟเวอร์พังพร้อมกันหลายทาง และไม่มีคำใบ้ แต่ละงานด้านล่างจะได้เครื่องหมายถูกทันทีที่เทอร์มินัลตรงกับเงื่อนไข และบางงานขึ้นอยู่กับงานอื่น จึงต้องหาลำดับที่เหมาะสม ทำให้ครบทั้งหกงานเพื่อจบบทนี้",
  "ja": "この総合クイズは 8 つの章すべての内容を組み合わせたものです。サーバーは同時にいくつもの点で壊れており、ヒントはありません。下の各課題は、ターミナルの状態が条件に合った時点でチェックマークが付き、課題の中には他の課題に依存するものもあるので、順序を考えてください。6つの課題をすべて完了するとこの章の修了です。",
  "zh": "这个综合测验汇集了全部八章的内容。服务器同时在多个方面出了故障，而且没有提示。当终端状态满足条件时，下面的每项任务会打上勾，有些任务依赖于其他任务，所以要想出合理的顺序。完成全部 6 项任务即可完成本章。"
 }
};
export const H8 = {
 "c8-method": {
  "es": "`ip a`, luego `ip route`, luego `ping -c 1 8.8.8.8`, luego `nslookup example.com`",
  "de": "`ip a`, dann `ip route`, dann `ping -c 1 8.8.8.8`, dann `nslookup example.com`",
  "la": "`ip a`, deinde `ip route`, deinde `ping -c 1 8.8.8.8`, deinde `nslookup example.com`",
  "th": "`ip a` จากนั้น `ip route` จากนั้น `ping -c 1 8.8.8.8` จากนั้น `nslookup example.com`",
  "ja": "`ip a`、次に `ip route`、次に `ping -c 1 8.8.8.8`、次に `nslookup example.com`",
  "zh": "`ip a`，然后 `ip route`，然后 `ping -c 1 8.8.8.8`，然后 `nslookup example.com`"
 },
 "c8-logs": {
  "es": "`journalctl -u ssh -n 3`, luego `grep Failed /var/log/auth.log | tail -n 2`",
  "de": "`journalctl -u ssh -n 3`, dann `grep Failed /var/log/auth.log | tail -n 2`",
  "la": "`journalctl -u ssh -n 3`, deinde `grep Failed /var/log/auth.log | tail -n 2`",
  "th": "`journalctl -u ssh -n 3` จากนั้น `grep Failed /var/log/auth.log | tail -n 2`",
  "ja": "`journalctl -u ssh -n 3`、次に `grep Failed /var/log/auth.log | tail -n 2`",
  "zh": "`journalctl -u ssh -n 3`，然后 `grep Failed /var/log/auth.log | tail -n 2`"
 },
 "c8-reach": {
  "es": "`systemctl status nginx`, luego `ss -tuln`, luego `nc -zv 192.168.1.50 80`",
  "de": "`systemctl status nginx`, dann `ss -tuln`, dann `nc -zv 192.168.1.50 80`",
  "la": "`systemctl status nginx`, deinde `ss -tuln`, deinde `nc -zv 192.168.1.50 80`",
  "th": "`systemctl status nginx` จากนั้น `ss -tuln` จากนั้น `nc -zv 192.168.1.50 80`",
  "ja": "`systemctl status nginx`、次に `ss -tuln`、次に `nc -zv 192.168.1.50 80`",
  "zh": "`systemctl status nginx`，然后 `ss -tuln`，然后 `nc -zv 192.168.1.50 80`"
 },
 "c8-slow": {
  "es": "`uptime`, luego `free`, luego `df -h`, luego `ps aux`",
  "de": "`uptime`, dann `free`, dann `df -h`, dann `ps aux`",
  "la": "`uptime`, deinde `free`, deinde `df -h`, deinde `ps aux`",
  "th": "`uptime` จากนั้น `free` จากนั้น `df -h` จากนั้น `ps aux`",
  "ja": "`uptime`、次に `free`、次に `df -h`、次に `ps aux`",
  "zh": "`uptime`，然后 `free`，然后 `df -h`，然后 `ps aux`"
 },
 "c8-denied": {
  "es": "`cat /etc/shadow`, luego `ls -l /etc/shadow`, luego `id`",
  "de": "`cat /etc/shadow`, dann `ls -l /etc/shadow`, dann `id`",
  "la": "`cat /etc/shadow`, deinde `ls -l /etc/shadow`, deinde `id`",
  "th": "`cat /etc/shadow` จากนั้น `ls -l /etc/shadow` จากนั้น `id`",
  "ja": "`cat /etc/shadow`、次に `ls -l /etc/shadow`、次に `id`",
  "zh": "`cat /etc/shadow`，然后 `ls -l /etc/shadow`，然后 `id`"
 },
 "c8-safe": {
  "es": "`sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`, luego `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf`, luego `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf`, luego `cat /etc/nginx/nginx.conf`",
  "de": "`sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`, dann `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf`, dann `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf`, dann `cat /etc/nginx/nginx.conf`",
  "la": "`sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`, deinde `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf`, deinde `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf`, deinde `cat /etc/nginx/nginx.conf`",
  "th": "`sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak` จากนั้น `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf` จากนั้น `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf` จากนั้น `cat /etc/nginx/nginx.conf`",
  "ja": "`sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`、次に `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf`、次に `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf`、次に `cat /etc/nginx/nginx.conf`",
  "zh": "`sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`，然后 `sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf`，然后 `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf`，然后 `cat /etc/nginx/nginx.conf`"
 },
 "c8-diag": {
  "es": "`echo 'hostname; uptime; df -h' > diag.sh`, luego `chmod +x diag.sh`, luego `./diag.sh > ~/diag.txt`, luego `cat ~/diag.txt`",
  "de": "`echo 'hostname; uptime; df -h' > diag.sh`, dann `chmod +x diag.sh`, dann `./diag.sh > ~/diag.txt`, dann `cat ~/diag.txt`",
  "la": "`echo 'hostname; uptime; df -h' > diag.sh`, deinde `chmod +x diag.sh`, deinde `./diag.sh > ~/diag.txt`, deinde `cat ~/diag.txt`",
  "th": "`echo 'hostname; uptime; df -h' > diag.sh` จากนั้น `chmod +x diag.sh` จากนั้น `./diag.sh > ~/diag.txt` จากนั้น `cat ~/diag.txt`",
  "ja": "`echo 'hostname; uptime; df -h' > diag.sh`、次に `chmod +x diag.sh`、次に `./diag.sh > ~/diag.txt`、次に `cat ~/diag.txt`",
  "zh": "`echo 'hostname; uptime; df -h' > diag.sh`，然后 `chmod +x diag.sh`，然后 `./diag.sh > ~/diag.txt`，然后 `cat ~/diag.txt`"
 },
 "c8-report": {
  "es": "`echo 'Symptom: website down' > incident.txt`, luego `echo 'Cause: nginx was stopped' >> incident.txt`, luego `echo 'Fix: started nginx' >> incident.txt`, luego `cat incident.txt`",
  "de": "`echo 'Symptom: website down' > incident.txt`, dann `echo 'Cause: nginx was stopped' >> incident.txt`, dann `echo 'Fix: started nginx' >> incident.txt`, dann `cat incident.txt`",
  "la": "`echo 'Symptom: website down' > incident.txt`, deinde `echo 'Cause: nginx was stopped' >> incident.txt`, deinde `echo 'Fix: started nginx' >> incident.txt`, deinde `cat incident.txt`",
  "th": "`echo 'Symptom: website down' > incident.txt` จากนั้น `echo 'Cause: nginx was stopped' >> incident.txt` จากนั้น `echo 'Fix: started nginx' >> incident.txt` จากนั้น `cat incident.txt`",
  "ja": "`echo 'Symptom: website down' > incident.txt`、次に `echo 'Cause: nginx was stopped' >> incident.txt`、次に `echo 'Fix: started nginx' >> incident.txt`、次に `cat incident.txt`",
  "zh": "`echo 'Symptom: website down' > incident.txt`，然后 `echo 'Cause: nginx was stopped' >> incident.txt`，然后 `echo 'Fix: started nginx' >> incident.txt`，然后 `cat incident.txt`"
 },
 "c8-sc-web": {
  "es": "systemctl status nginx, sudo systemctl start nginx, sudo systemctl enable nginx, sudo ufw allow 80/tcp, luego `nc -zv 192.168.1.50 80`",
  "de": "systemctl status nginx, sudo systemctl start nginx, sudo systemctl enable nginx, sudo ufw allow 80/tcp, dann `nc -zv 192.168.1.50 80`",
  "la": "systemctl status nginx, sudo systemctl start nginx, sudo systemctl enable nginx, sudo ufw allow 80/tcp, deinde `nc -zv 192.168.1.50 80`",
  "th": "systemctl status nginx, sudo systemctl start nginx, sudo systemctl enable nginx, sudo ufw allow 80/tcp จากนั้น `nc -zv 192.168.1.50 80`",
  "ja": "systemctl status nginx、sudo systemctl start nginx、sudo systemctl enable nginx、sudo ufw allow 80/tcp、そのあと `nc -zv 192.168.1.50 80`",
  "zh": "systemctl status nginx，sudo systemctl start nginx，sudo systemctl enable nginx，sudo ufw allow 80/tcp，然后 `nc -zv 192.168.1.50 80`"
 },
 "c8-sc-slow": {
  "es": "uptime, ps aux, df -h, du -sh /var/log/*, find /var/log -name \"*.log\", kill (puede hacer falta kill -9 PID), borra el registro enorme y luego `echo \"report-gen and debug.log\" > ~/cause.txt`",
  "de": "uptime, ps aux, df -h, du -sh /var/log/*, find /var/log -name \"*.log\", kill (eventuell ist kill -9 PID nötig), lösche das riesige Protokoll und dann `echo \"report-gen and debug.log\" > ~/cause.txt`",
  "la": "uptime, ps aux, df -h, du -sh /var/log/*, find /var/log -name \"*.log\", kill (fortasse kill -9 PID necessarium est), ingentem tabulam dele, deinde `echo \"report-gen and debug.log\" > ~/cause.txt`",
  "th": "uptime, ps aux, df -h, du -sh /var/log/*, find /var/log -name \"*.log\", kill (อาจต้องใช้ kill -9 PID) ลบบันทึกขนาดมหึมา จากนั้น `echo \"report-gen and debug.log\" > ~/cause.txt`",
  "ja": "uptime、ps aux、df -h、du -sh /var/log/*、find /var/log -name \"*.log\"、kill（kill -9 PID が必要かもしれません）、巨大なログを削除し、そのあと `echo \"report-gen and debug.log\" > ~/cause.txt`",
  "zh": "uptime，ps aux，df -h，du -sh /var/log/*，find /var/log -name \"*.log\"，kill（可能需要 kill -9 PID），删除那个巨大的日志，然后 `echo \"report-gen and debug.log\" > ~/cause.txt`"
 },
 "c8-sc-deploy": {
  "es": "cd ~/scripts, ./deploy.sh (rechazado), chmod +x deploy.sh, ./deploy.sh (la copia falla), ssh-keygen -t ed25519, ssh-copy-id deploy@web01, luego otra vez ./deploy.sh",
  "de": "cd ~/scripts, ./deploy.sh (abgelehnt), chmod +x deploy.sh, ./deploy.sh (das Kopieren scheitert), ssh-keygen -t ed25519, ssh-copy-id deploy@web01, dann noch einmal ./deploy.sh",
  "la": "cd ~/scripts, ./deploy.sh (recusatum), chmod +x deploy.sh, ./deploy.sh (copia deficit), ssh-keygen -t ed25519, ssh-copy-id deploy@web01, deinde iterum ./deploy.sh",
  "th": "cd ~/scripts, ./deploy.sh (ถูกปฏิเสธ), chmod +x deploy.sh, ./deploy.sh (การคัดลอกล้มเหลว), ssh-keygen -t ed25519, ssh-copy-id deploy@web01 จากนั้น ./deploy.sh อีกครั้ง",
  "ja": "cd ~/scripts、./deploy.sh（拒否される）、chmod +x deploy.sh、./deploy.sh（コピーが失敗する）、ssh-keygen -t ed25519、ssh-copy-id deploy@web01、そのあともう一度 ./deploy.sh",
  "zh": "cd ~/scripts，./deploy.sh（被拒绝），chmod +x deploy.sh，./deploy.sh（复制失败），ssh-keygen -t ed25519，ssh-copy-id deploy@web01，然后再次 ./deploy.sh"
 }
};
export const X8 = {
 "exam-8": {
  "es": [
   "Detén el programa desconocido que ocupa el puerto 80.",
   "Bloquea en el cortafuegos al extraño `198.51.100.99`, pero no bloquees `192.168.1.20`.",
   "Pon en marcha el sitio web: inicia nginx, haz que arranque con el sistema y abre el puerto 80 para TCP.",
   "Libera espacio en disco para que esté por debajo del 70 % de uso, pero conserva `/var/log/auth.log`.",
   "Haz ejecutable `~/scripts/backup.sh` y ejecútalo.",
   "Crea el script ejecutable `~/status.sh` que escriba `web: up` cuando nginx esté activo y `web: down` en caso contrario."
  ],
  "de": [
   "Stoppe das unbekannte Programm, das Port 80 belegt.",
   "Sperre den Fremden `198.51.100.99` in der Firewall, aber sperre nicht `192.168.1.20`.",
   "Bringe die Website zum Laufen: Starte nginx, sorge für den Start beim Hochfahren und öffne Port 80 für TCP.",
   "Schaffe Speicherplatz, sodass die Festplatte unter 70 % voll ist, aber behalte `/var/log/auth.log`.",
   "Mache `~/scripts/backup.sh` ausführbar und starte es.",
   "Erstelle das ausführbare Skript `~/status.sh`, das `web: up` ausgibt, wenn nginx aktiv ist, und sonst `web: down`."
  ],
  "la": [
   "Siste programma ignotum quod portam 80 tenet.",
   "Obstrue in muro igneo alienum `198.51.100.99`, sed noli obstruere `192.168.1.20`.",
   "Fac ut situs interretialis currat: incipe nginx, fac ut in initio systematis incipiat, et portam 80 pro TCP aperi.",
   "Spatium disci libera ut discus infra 70 % plenus sit, sed serva `/var/log/auth.log`.",
   "Fac `~/scripts/backup.sh` exsecutabile et age id.",
   "Crea scriptum exsecutabile `~/status.sh` quod `web: up` scribat cum nginx activum est et alioqui `web: down`."
  ],
  "th": [
   "หยุดโปรแกรมที่ไม่รู้จักซึ่งยึดพอร์ต 80 อยู่",
   "บล็อกคนแปลกหน้า `198.51.100.99` ในไฟร์วอลล์ แต่ห้ามบล็อก `192.168.1.20`",
   "ทำให้เว็บไซต์ทำงาน: เริ่ม nginx ให้เริ่มตอนบูต และเปิดพอร์ต 80 สำหรับ TCP",
   "เพิ่มพื้นที่ดิสก์ให้เต็มไม่ถึง 70% แต่เก็บ `/var/log/auth.log` ไว้",
   "ทำให้ `~/scripts/backup.sh` รันได้แล้วรันมัน",
   "สร้างสคริปต์ที่รันได้ `~/status.sh` ที่พิมพ์ `web: up` เมื่อ nginx ทำงานอยู่ และพิมพ์ `web: down` ในกรณีอื่น"
  ],
  "ja": [
   "ポート 80 を占有している正体不明のプログラムを止めてください。",
   "不審者 `198.51.100.99` をファイアウォールでブロックし、`192.168.1.20` はブロックしないでください。",
   "ウェブサイトを動かしてください。nginx を起動し、ブート時に起動するようにし、TCP のポート 80 を開けます。",
   "ディスクの使用率が 70% 未満になるよう空き容量を作り、`/var/log/auth.log` は残してください。",
   "`~/scripts/backup.sh` を実行可能にして実行してください。",
   "nginx が動いているときは `web: up`、そうでないときは `web: down` を表示する実行可能なスクリプト `~/status.sh` を作ってください。"
  ],
  "zh": [
   "停止占用端口 80 的未知程序。",
   "在防火墙中封锁陌生人 `198.51.100.99`，但不要封锁 `192.168.1.20`。",
   "让网站运行起来：启动 nginx，让它开机自动启动，并为 TCP 开放端口 80。",
   "腾出磁盘空间，使磁盘使用率低于 70%，但要保留 `/var/log/auth.log`。",
   "让 `~/scripts/backup.sh` 可执行并运行它。",
   "创建可执行脚本 `~/status.sh`，当 nginx 处于运行状态时输出 `web: up`，否则输出 `web: down`。"
  ]
 }
};
