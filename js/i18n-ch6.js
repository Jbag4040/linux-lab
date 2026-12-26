/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 6 and exam translations (es, de, la, th, ja, zh). Merged by i18n.js and i18n-body.js.
export const T6 = {
 "c6-nc": {
  "es": [
   "¿Está abierto el puerto?",
   "Prueba el puerto web de tu propia máquina con `nc -zv localhost 80`, luego como visitante con `nc -zv 192.168.1.50 80` y por último un puerto cerrado con `nc -zv localhost 3306`."
  ],
  "de": [
   "Ist der Port offen?",
   "Teste den Web-Port deines eigenen Rechners mit `nc -zv localhost 80`, dann als Besucher mit `nc -zv 192.168.1.50 80` und schließlich einen geschlossenen Port mit `nc -zv localhost 3306`."
  ],
  "la": [
   "Estne porta aperta?",
   "Proba portam interretialem machinae tuae per `nc -zv localhost 80`, deinde ut hospes per `nc -zv 192.168.1.50 80`, et denique portam clausam per `nc -zv localhost 3306`."
  ],
  "th": [
   "พอร์ตเปิดอยู่หรือไม่",
   "ทดสอบพอร์ตเว็บของเครื่องคุณเองด้วย `nc -zv localhost 80` แล้วทดสอบในฐานะผู้เข้าชมด้วย `nc -zv 192.168.1.50 80` และสุดท้ายทดสอบพอร์ตที่ปิดด้วย `nc -zv localhost 3306`"
  ],
  "ja": [
   "ポートは開いているか",
   "`nc -zv localhost 80` で自分のマシンのウェブポートを試し、次に `nc -zv 192.168.1.50 80` で訪問者として試し、最後に `nc -zv localhost 3306` で閉じたポートを試してください。"
  ],
  "zh": [
   "端口开着吗",
   "用 `nc -zv localhost 80` 测试本机的网页端口，再用 `nc -zv 192.168.1.50 80` 以访问者的身份测试，最后用 `nc -zv localhost 3306` 测试一个关闭的端口。"
  ]
 },
 "c6-traceroute": {
  "es": [
   "Seguir el camino",
   "Traza la ruta hacia internet con `traceroute 8.8.8.8`, luego hacia un servidor de la empresa con `traceroute web01` y mira tu puerta de enlace con `ip route`."
  ],
  "de": [
   "Dem Weg folgen",
   "Verfolge den Weg ins Internet mit `traceroute 8.8.8.8`, dann zu einem Server in der Firma mit `traceroute web01` und sieh dir dein Gateway mit `ip route` an."
  ],
  "la": [
   "Viam sequi",
   "Vestiga viam ad interrete per `traceroute 8.8.8.8`, deinde ad servatorem intra societatem per `traceroute web01`, et portam tuam inspice per `ip route`."
  ],
  "th": [
   "ตามรอยเส้นทาง",
   "ติดตามเส้นทางไปยังอินเทอร์เน็ตด้วย `traceroute 8.8.8.8` แล้วไปยังเซิร์ฟเวอร์ภายในบริษัทด้วย `traceroute web01` และดูเกตเวย์ของคุณด้วย `ip route`"
  ],
  "ja": [
   "経路をたどる",
   "`traceroute 8.8.8.8` でインターネットへの経路を調べ、次に `traceroute web01` で社内サーバーへの経路を調べ、`ip route` でゲートウェイを確認してください。"
  ],
  "zh": [
   "追踪路径",
   "用 `traceroute 8.8.8.8` 追踪到互联网的路径，用 `traceroute web01` 追踪到内部服务器的路径，再用 `ip route` 查看网关。"
  ]
 },
 "c6-dig": {
  "es": [
   "Preguntar bien al DNS",
   "Consulta la dirección de example.com con `dig example.com`, encuentra sus servidores de correo con `dig MX example.com` e imprime solo la dirección con `dig +short example.com`."
  ],
  "de": [
   "DNS richtig befragen",
   "Schlage die Adresse von example.com mit `dig example.com` nach, finde seine Mailserver mit `dig MX example.com` und gib nur die Adresse mit `dig +short example.com` aus."
  ],
  "la": [
   "DNS recte interrogare",
   "Quaere inscriptionem example.com per `dig example.com`, inveni servatores epistularum per `dig MX example.com`, et imprime solam inscriptionem per `dig +short example.com`."
  ],
  "th": [
   "ถาม DNS ให้ถูกวิธี",
   "ค้นหาที่อยู่ของ example.com ด้วย `dig example.com` หาเมลเซิร์ฟเวอร์ของมันด้วย `dig MX example.com` และพิมพ์เฉพาะที่อยู่ด้วย `dig +short example.com`"
  ],
  "ja": [
   "DNS に正しく問い合わせる",
   "`dig example.com` で example.com のアドレスを調べ、`dig MX example.com` でそのメールサーバーを探し、`dig +short example.com` でアドレスだけを表示してください。"
  ],
  "zh": [
   "正确地查询 DNS",
   "用 `dig example.com` 查找 example.com 的地址，用 `dig MX example.com` 查找它的邮件服务器，再用 `dig +short example.com` 只显示地址。"
  ]
 },
 "c6-curl": {
  "es": [
   "Hablar con servidores web",
   "Descarga la portada con `curl http://web01`, mira las cabeceras con `curl -I http://web01`, pide una página inexistente con `curl -I http://web01/missing.html` y descarga la página con `wget http://web01/index.html`."
  ],
  "de": [
   "Mit Webservern sprechen",
   "Hole die Startseite mit `curl http://web01`, prüfe die Header mit `curl -I http://web01`, fordere eine fehlende Seite mit `curl -I http://web01/missing.html` an und lade die Seite mit `wget http://web01/index.html` herunter."
  ],
  "la": [
   "Cum servatoribus interretialibus loqui",
   "Pete paginam primam per `curl http://web01`, inspice capita per `curl -I http://web01`, pete paginam absentem per `curl -I http://web01/missing.html`, et depone paginam per `wget http://web01/index.html`."
  ],
  "th": [
   "คุยกับเว็บเซิร์ฟเวอร์",
   "ดึงหน้าแรกด้วย `curl http://web01` ตรวจเฮดเดอร์ด้วย `curl -I http://web01` ขอหน้าที่ไม่มีด้วย `curl -I http://web01/missing.html` และดาวน์โหลดหน้าด้วย `wget http://web01/index.html`"
  ],
  "ja": [
   "ウェブサーバーと話す",
   "`curl http://web01` でトップページを取得し、`curl -I http://web01` でヘッダーを確認し、`curl -I http://web01/missing.html` で存在しないページを要求し、`wget http://web01/index.html` でページをダウンロードしてください。"
  ],
  "zh": [
   "与网页服务器对话",
   "用 `curl http://web01` 获取首页，用 `curl -I http://web01` 查看响应头，用 `curl -I http://web01/missing.html` 请求一个不存在的页面，再用 `wget http://web01/index.html` 下载页面。"
  ]
 },
 "c6-ufw": {
  "es": [
   "Reglas del cortafuegos en detalle",
   "Abre el puerto web seguro con `sudo ufw allow 443/tcp`, bloquea Telnet con `sudo ufw deny 23` y muestra el resultado con `ufw status numbered`."
  ],
  "de": [
   "Firewall-Regeln im Detail",
   "Öffne den sicheren Web-Port mit `sudo ufw allow 443/tcp`, blockiere Telnet mit `sudo ufw deny 23` und zeige das Ergebnis mit `ufw status numbered`."
  ],
  "la": [
   "Regulae muri ignis in particulis",
   "Aperi portam interretialem tutam per `sudo ufw allow 443/tcp`, impedi Telnet per `sudo ufw deny 23`, et ostende eventum per `ufw status numbered`."
  ],
  "th": [
   "กฎไฟร์วอลล์โดยละเอียด",
   "เปิดพอร์ตเว็บที่ปลอดภัยด้วย `sudo ufw allow 443/tcp` บล็อก Telnet ด้วย `sudo ufw deny 23` และแสดงผลด้วย `ufw status numbered`"
  ],
  "ja": [
   "ファイアウォールのルールを詳しく",
   "`sudo ufw allow 443/tcp` で安全なウェブポートを開け、`sudo ufw deny 23` で Telnet をブロックし、`ufw status numbered` で結果を表示してください。"
  ],
  "zh": [
   "更深入的防火墙规则",
   "用 `sudo ufw allow 443/tcp` 打开安全网页端口，用 `sudo ufw deny 23` 封锁 Telnet，再用 `ufw status numbered` 显示结果。"
  ]
 },
 "c6-ufw-from": {
  "es": [
   "Permitir solo algunas máquinas",
   "Permite que la red 10.0.0.0/24 llegue al puerto 5432 con `sudo ufw allow from 10.0.0.0/24 to any port 5432`, muestra la lista con `ufw status numbered` y luego elimina la regla con `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`."
  ],
  "de": [
   "Nur bestimmte Rechner zulassen",
   "Erlaube dem Netz 10.0.0.0/24 den Zugriff auf Port 5432 mit `sudo ufw allow from 10.0.0.0/24 to any port 5432`, zeige die Liste mit `ufw status numbered` und entferne die Regel danach mit `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`."
  ],
  "la": [
   "Solas quasdam machinas permittere",
   "Permitte retem 10.0.0.0/24 ad portam 5432 per `sudo ufw allow from 10.0.0.0/24 to any port 5432`, ostende indicem per `ufw status numbered`, et deinde regulam tolle per `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`."
  ],
  "th": [
   "อนุญาตเฉพาะบางเครื่อง",
   "อนุญาตให้เครือข่าย 10.0.0.0/24 เข้าถึงพอร์ต 5432 ด้วย `sudo ufw allow from 10.0.0.0/24 to any port 5432` แสดงรายการด้วย `ufw status numbered` แล้วลบกฎด้วย `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`"
  ],
  "ja": [
   "一部のマシンだけを許可する",
   "`sudo ufw allow from 10.0.0.0/24 to any port 5432` でネットワーク 10.0.0.0/24 がポート 5432 に届くようにし、`ufw status numbered` で一覧を表示し、そのあと `sudo ufw delete allow from 10.0.0.0/24 to any port 5432` でルールを削除してください。"
  ],
  "zh": [
   "只允许部分机器",
   "用 `sudo ufw allow from 10.0.0.0/24 to any port 5432` 让网络 10.0.0.0/24 能访问端口 5432，用 `ufw status numbered` 显示列表，然后用 `sudo ufw delete allow from 10.0.0.0/24 to any port 5432` 删除这条规则。"
  ]
 },
 "c6-ss": {
  "es": [
   "¿Quién está conectado?",
   "Lista las conexiones con `ss -tn` y luego mira qué programas ocupan los puertos en escucha con `sudo ss -tulpn`."
  ],
  "de": [
   "Wer ist verbunden?",
   "Liste die Verbindungen mit `ss -tn` auf und sieh dann mit `sudo ss -tulpn`, welche Programme die lauschenden Ports belegen."
  ],
  "la": [
   "Quis nexus est?",
   "Enumera nexus per `ss -tn`, deinde vide quae programmata portas auscultantes teneant per `sudo ss -tulpn`."
  ],
  "th": [
   "ใครเชื่อมต่ออยู่",
   "แสดงรายการการเชื่อมต่อด้วย `ss -tn` แล้วดูว่าโปรแกรมใดถือพอร์ตที่กำลังรอรับด้วย `sudo ss -tulpn`"
  ],
  "ja": [
   "誰が接続しているか",
   "`ss -tn` で接続を一覧し、次に `sudo ss -tulpn` で待ち受けポートを保持しているプログラムを確認してください。"
  ],
  "zh": [
   "谁在连接",
   "用 `ss -tn` 列出连接，然后用 `sudo ss -tulpn` 查看是哪些程序占用了监听端口。"
  ]
 },
 "c6-netplan": {
  "es": [
   "Ajustes de red que sobreviven al reinicio",
   "Lee el archivo con `cat /etc/netplan/01-net.yaml`, cambia el servidor DNS a 1.1.1.1 con `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`, aplícalo con `sudo netplan apply` y confirma con `cat /etc/resolv.conf`."
  ],
  "de": [
   "Netzwerkeinstellungen, die einen Neustart überleben",
   "Lies die Datei mit `cat /etc/netplan/01-net.yaml`, ändere den DNS-Server mit `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml` auf 1.1.1.1, wende sie mit `sudo netplan apply` an und bestätige mit `cat /etc/resolv.conf`."
  ],
  "la": [
   "Optiones retis quae recommissionem superant",
   "Lege fasciculum per `cat /etc/netplan/01-net.yaml`, muta servatorem DNS ad 1.1.1.1 per `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`, applica per `sudo netplan apply`, et confirma per `cat /etc/resolv.conf`."
  ],
  "th": [
   "การตั้งค่าเครือข่ายที่อยู่รอดหลังรีบูต",
   "อ่านไฟล์ด้วย `cat /etc/netplan/01-net.yaml` เปลี่ยนเซิร์ฟเวอร์ DNS เป็น 1.1.1.1 ด้วย `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml` ใช้ผลด้วย `sudo netplan apply` และยืนยันด้วย `cat /etc/resolv.conf`"
  ],
  "ja": [
   "再起動後も残るネットワーク設定",
   "`cat /etc/netplan/01-net.yaml` でファイルを読み、`sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml` で DNS サーバーを 1.1.1.1 に変え、`sudo netplan apply` で適用し、`cat /etc/resolv.conf` で確認してください。"
  ],
  "zh": [
   "重启后依然有效的网络设置",
   "用 `cat /etc/netplan/01-net.yaml` 读取文件，用 `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml` 把 DNS 服务器改成 1.1.1.1，用 `sudo netplan apply` 应用，再用 `cat /etc/resolv.conf` 检查。"
  ]
 },
 "c6-sc-blocked": {
  "es": [
   "Escenario 1: Abiertos al público",
   "Haz que `nc -zv 192.168.1.50 8080` tenga éxito: inicia nginx y abre el puerto en el cortafuegos, pero no abras ningún otro puerto."
  ],
  "de": [
   "Szenario 1: Geöffnet fürs Geschäft",
   "Sorge dafür, dass `nc -zv 192.168.1.50 8080` gelingt: Starte nginx und öffne den Port in der Firewall, aber öffne keinen anderen Port."
  ],
  "la": [
   "Casus 1: Apertum negotio",
   "Effice ut `nc -zv 192.168.1.50 8080` succedat: incipe nginx et aperi portam in muro ignis, sed nullam aliam portam aperi."
  ],
  "th": [
   "สถานการณ์ที่ 1: เปิดให้บริการ",
   "ทำให้ `nc -zv 192.168.1.50 8080` สำเร็จ: เริ่ม nginx และเปิดพอร์ตในไฟร์วอลล์ แต่อย่าเปิดพอร์ตอื่น"
  ],
  "ja": [
   "シナリオ 1: 開店準備",
   "`nc -zv 192.168.1.50 8080` が成功するようにしてください。nginx を起動してファイアウォールでそのポートを開けますが、他のポートは開けないでください。"
  ],
  "zh": [
   "场景 1：开门营业",
   "让 `nc -zv 192.168.1.50 8080` 成功。启动 nginx 并在防火墙中开放该端口，但不要开放其他端口。"
  ]
 },
 "c6-sc-netplan": {
  "es": [
   "Escenario 2: Perdido tras el reinicio",
   "Restaura la conexión de forma permanente: corrige los ajustes de `/etc/netplan/01-net.yaml`, aplícalos y compruébalo con `ping 8.8.8.8` y `nslookup example.com`."
  ],
  "de": [
   "Szenario 2: Nach dem Neustart verloren",
   "Stelle die Verbindung dauerhaft wieder her: Korrigiere die Einstellungen in `/etc/netplan/01-net.yaml`, wende sie an und beweise es mit `ping 8.8.8.8` und `nslookup example.com`."
  ],
  "la": [
   "Casus 2: Post recommissionem amissum",
   "Restitue nexum perpetuo: corrige optiones in `/etc/netplan/01-net.yaml`, applica eas, et proba per `ping 8.8.8.8` et `nslookup example.com`."
  ],
  "th": [
   "สถานการณ์ที่ 2: หายไปหลังรีบูต",
   "กู้การเชื่อมต่อแบบถาวร: แก้การตั้งค่าใน `/etc/netplan/01-net.yaml` ใช้ผล และพิสูจน์ด้วย `ping 8.8.8.8` และ `nslookup example.com`"
  ],
  "ja": [
   "シナリオ 2: 再起動で消えた接続",
   "接続を恒久的に復旧させてください。`/etc/netplan/01-net.yaml` の設定を直して適用し、`ping 8.8.8.8` と `nslookup example.com` で確かめます。"
  ],
  "zh": [
   "场景 2：重启后消失的连接",
   "永久恢复连接。修正 `/etc/netplan/01-net.yaml` 中的设置并应用，然后用 `ping 8.8.8.8` 和 `nslookup example.com` 验证。"
  ]
 },
 "c6-sc-backdoor": {
  "es": [
   "Escenario 3: El oyente desconocido",
   "Termina el oyente desconocido, elimina su apertura en el cortafuegos y bloquea la dirección conectada a él. Mantén ssh y nginx en marcha y no bloquees `192.168.1.20`."
  ],
  "de": [
   "Szenario 3: Der unbekannte Lauscher",
   "Beende den unbekannten Lauscher, entferne seine Öffnung in der Firewall und blockiere die Adresse, die mit ihm verbunden ist. Lass ssh und nginx weiterlaufen und blockiere nicht `192.168.1.20`."
  ],
  "la": [
   "Casus 3: Auscultator ignotus",
   "Fini auscultatorem ignotum, tolle aperturam eius in muro ignis, et impedi inscriptionem quae cum eo nexa est. Serva ssh et nginx currentes et noli impedire `192.168.1.20`."
  ],
  "th": [
   "สถานการณ์ที่ 3: ผู้รอรับที่ไม่รู้จัก",
   "ยุติผู้รอรับที่ไม่รู้จัก เอาช่องเปิดในไฟร์วอลล์ของมันออก และบล็อกที่อยู่ที่เชื่อมต่ออยู่กับมัน ให้ ssh และ nginx ทำงานต่อ และอย่าบล็อก `192.168.1.20`"
  ],
  "ja": [
   "シナリオ 3: 正体不明のリスナー",
   "正体不明のリスナーを終了し、ファイアウォールにあるその開口部を削除し、それに接続しているアドレスをブロックしてください。ssh と nginx は動かし続け、`192.168.1.20` はブロックしないでください。"
  ],
  "zh": [
   "场景 3：不明监听程序",
   "终止那个不明监听程序，删除防火墙中为它开的口子，并封锁连接到它的地址。保持 ssh 和 nginx 运行，不要封锁 `192.168.1.20`。"
  ]
 },
 "exam-6": {
  "es": [
   "Cuestionario: Redes avanzadas",
   ""
  ],
  "de": [
   "Quiz: Fortgeschrittene Netzwerke",
   ""
  ],
  "la": [
   "Quaestiuncula: Retia provectiora",
   ""
  ],
  "th": [
   "แบบทดสอบ: เครือข่ายขั้นสูง",
   ""
  ],
  "ja": [
   "クイズ：高度なネットワーク",
   ""
  ],
  "zh": [
   "测验：高级网络",
   ""
  ]
 }
};
export const B6 = {
 "c6-nc": {
  "es": "Antes de culpar a una aplicación, comprueba si se puede llegar a su puerto, porque un puerto cerrado se ve igual que un programa roto desde fuera. El comando `nc -zv HOST PORT` llama a un puerto e informa del resultado, donde `-z` significa solo probar y `-v` significa mostrar detalles. Por ejemplo, `nc -zv localhost 80` pregunta a tu propia máquina si algo escucha en el puerto 80. El resultado tiene tres respuestas posibles: exitoso significa que un programa escucha, rechazado significa que la máquina respondió pero nada escucha, y tiempo agotado significa que un cortafuegos o la red se tragó la petición. Esa diferencia es la pista más útil al diagnosticar redes, porque rechazado apunta al servicio y tiempo agotado apunta al cortafuegos o a la ruta. Probar con tu propia dirección, como en `nc -zv 192.168.1.50 80`, se comporta como un visitante de la red, así que se aplican las reglas del cortafuegos, mientras que `localhost` las salta. También puedes probar otras máquinas, por ejemplo `nc -zv db01 5432` para el puerto de base de datos del servidor db01.",
  "de": "Bevor du einer Anwendung die Schuld gibst, prüfe, ob ihr Port überhaupt erreichbar ist, denn ein geschlossener Port sieht von außen genauso aus wie ein defektes Programm. Der Befehl `nc -zv HOST PORT` klopft an einen Port und meldet das Ergebnis, wobei `-z` nur testen und `-v` ausführlich bedeutet. Zum Beispiel fragt `nc -zv localhost 80` deinen eigenen Rechner, ob auf Port 80 etwas lauscht. Das Ergebnis hat drei mögliche Antworten: erfolgreich heißt, ein Programm lauscht, abgelehnt heißt, der Rechner antwortete, aber nichts lauscht, und Zeitüberschreitung heißt, eine Firewall oder das Netz hat die Anfrage verschluckt. Dieser Unterschied ist der nützlichste Hinweis bei der Netzwerk-Fehlersuche, denn abgelehnt weist auf den Dienst und Zeitüberschreitung auf die Firewall oder die Route. Ein Test über deine eigene Adresse, wie in `nc -zv 192.168.1.50 80`, verhält sich wie ein Besucher aus dem Netz, sodass die Firewall-Regeln gelten, während `localhost` sie umgeht. Du kannst auch andere Rechner testen, zum Beispiel `nc -zv db01 5432` für den Datenbank-Port des Servers db01.",
  "la": "Antequam applicationem culpas, inspice an porta eius omnino attingi possit, quia porta clausa extrinsecus similis est programmati fracto. Imperium `nc -zv HOST PORT` portam pulsat et eventum refert, ubi `-z` solum temptare et `-v` copiose loqui significat. Exempli gratia, `nc -zv localhost 80` machinam tuam interrogat num aliquid in porta 80 auscultet. Eventus tres responsiones habere potest: successum significat programma auscultare, repudiatum significat machinam respondisse sed nihil auscultare, et tempus exactum significat murum ignis aut rete petitionem absorpsisse. Haec differentia est indicium utilissimum in difficultatibus retis solvendis, quia repudiatum ad ministerium et tempus exactum ad murum ignis aut iter spectat. Probatio per inscriptionem tuam, ut in `nc -zv 192.168.1.50 80`, ut hospes ex rete se gerit, itaque regulae muri ignis valent, dum `localhost` eas praeterit. Alias quoque machinas probare potes, exempli gratia `nc -zv db01 5432` pro porta basis datorum servatoris db01.",
  "th": "ก่อนจะโทษแอปพลิเคชัน ให้ตรวจก่อนว่าเข้าถึงพอร์ตของมันได้หรือไม่ เพราะพอร์ตที่ปิดดูจากภายนอกเหมือนโปรแกรมที่เสีย คำสั่ง `nc -zv HOST PORT` เคาะที่พอร์ตและรายงานผล โดย `-z` หมายถึงทดสอบเท่านั้น และ `-v` หมายถึงแสดงรายละเอียด ตัวอย่างเช่น `nc -zv localhost 80` ถามเครื่องของคุณเองว่ามีอะไรรอรับการเชื่อมต่อที่พอร์ต 80 หรือไม่ ผลมีสามแบบ คือสำเร็จหมายถึงมีโปรแกรมรออยู่ ปฏิเสธหมายถึงเครื่องตอบแต่ไม่มีอะไรรออยู่ และหมดเวลาหมายถึงไฟร์วอลล์หรือเครือข่ายกลืนคำขอไป ความแตกต่างนี้เป็นเบาะแสที่มีประโยชน์ที่สุดในการแก้ปัญหาเครือข่าย เพราะปฏิเสธชี้ไปที่บริการ และหมดเวลาชี้ไปที่ไฟร์วอลล์หรือเส้นทาง การทดสอบผ่านที่อยู่ของคุณเอง เช่น `nc -zv 192.168.1.50 80` ทำตัวเหมือนผู้เข้าชมจากเครือข่าย กฎไฟร์วอลล์จึงมีผล ส่วน `localhost` ข้ามกฎเหล่านั้น คุณยังทดสอบเครื่องอื่นได้ เช่น `nc -zv db01 5432` สำหรับพอร์ตฐานข้อมูลของเซิร์ฟเวอร์ db01",
  "ja": "アプリケーションのせいにする前に、そのポートに到達できるかを確認しましょう。外から見ると、閉じたポートは壊れたプログラムと同じに見えるからです。`nc -zv HOST PORT` コマンドはポートをノックして結果を報告し、`-z` はテストだけ、`-v` は詳細表示を意味します。たとえば `nc -zv localhost 80` は、ポート 80 で何かが待ち受けているかを自分のマシンに尋ねます。結果には 3 種類あり、成功はプログラムが待ち受けていること、拒否はマシンが応答したが何も待ち受けていないこと、タイムアウトはファイアウォールやネットワークが要求を飲み込んだことを意味します。この違いはネットワークのトラブルシューティングで最も有用な手がかりで、拒否はサービスを、タイムアウトはファイアウォールか経路を指します。`nc -zv 192.168.1.50 80` のように自分のアドレス経由でテストするとネットワークからの訪問者と同じ扱いになりファイアウォールのルールが適用され、`localhost` ではそれが省かれます。他のマシンもテストでき、たとえば `nc -zv db01 5432` でサーバー db01 のデータベースポートを調べられます。",
  "zh": "在怪罪应用程序之前，先确认能否连到那个端口，因为从外面看，关闭的端口和坏掉的程序是一样的。`nc -zv HOST PORT` 命令会敲一下端口并报告结果，`-z` 表示只测试，`-v` 表示显示详细信息。例如 `nc -zv localhost 80` 会询问本机端口 80 上是否有程序在监听。结果有三种：成功表示有程序在监听，拒绝表示机器作出了回应但没有程序在监听，超时表示防火墙或网络吞掉了请求。这个区别是网络排错中最有用的线索，拒绝指向服务，超时指向防火墙或路由。通过自己的地址测试，例如 `nc -zv 192.168.1.50 80`，会像网络访问者一样被对待，防火墙规则会生效，而 `localhost` 会绕过它们。也可以测试其他机器，例如 `nc -zv db01 5432` 检查服务器 db01 的数据库端口。"
 },
 "c6-traceroute": {
  "es": "Cuando una conexión es lenta o falla, quieres saber en qué punto del camino está el problema, y `traceroute` muestra la ruta que siguen tus paquetes. Cada línea es un salto, es decir, un router que reenvía tu tráfico, junto con el tiempo que tardó en responder. Ejecutar `traceroute 8.8.8.8` lista primero tu puerta de enlace, luego los routers de tu proveedor y por último el destino. Si la traza muestra líneas con asteriscos como `* * *`, ese salto no respondió, y una traza que muere en el primer salto suele significar que tu propia ruta está rota. El tiempo en cada salto crece a medida que el camino se alarga, y un salto brusco señala un enlace lento en ese punto. También puedes trazar una máquina dentro de tu empresa, como `traceroute web01`, que pasa por menos routers. Compara el camino con `ip route` cuando algo parezca mal, porque el primer salto debe ser tu puerta de enlace predeterminada.",
  "de": "Wenn eine Verbindung langsam ist oder ausfällt, willst du wissen, wo auf dem Weg das Problem liegt, und `traceroute` zeigt den Weg, den deine Pakete nehmen. Jede Zeile ist ein Hop, also ein Router, der deinen Verkehr weiterreicht, zusammen mit der Zeit, die er zum Antworten brauchte. Der Aufruf `traceroute 8.8.8.8` listet zuerst dein Gateway, dann Router deines Anbieters und schließlich das Ziel. Zeigt die Ablaufverfolgung Zeilen mit Sternen wie `* * *`, hat dieser Hop nicht geantwortet, und eine Verfolgung, die schon am ersten Hop endet, bedeutet meist, dass deine eigene Route defekt ist. Die Zeit pro Hop wächst, je länger der Weg wird, und ein plötzlicher Sprung deutet auf eine langsame Verbindung an dieser Stelle hin. Du kannst auch einen Rechner in deiner Firma verfolgen, etwa `traceroute web01`, der weniger Router passiert. Vergleiche den Weg mit `ip route`, wenn etwas falsch aussieht, denn der erste Hop muss dein Standard-Gateway sein.",
  "la": "Cum nexus tardus est aut deficit, scire vis ubi in via difficultas sit, et `traceroute` viam ostendit quam fasciculi tui sequuntur. Quaeque linea est saltus, id est unum iter-instrumentum quod commercium tuum transmittit, cum tempore quo respondit. Agere `traceroute 8.8.8.8` primum portam tuam, deinde itineratores praebitoris tui, et denique destinationem enumerat. Si vestigium lineas cum stellis ut `* * *` ostendit, ille saltus non respondit, et vestigium quod in primo saltu moritur plerumque significat iter tuum fractum esse. Tempus in quoque saltu crescit dum via longior fit, et subitus saltus tardum nexum in illo loco indicat. Machinam intra societatem quoque vestigare potes, ut `traceroute web01`, quae pauciores itineratores transit. Compara viam cum `ip route` cum aliquid male videtur, quia primus saltus porta tua praefinita esse debet.",
  "th": "เมื่อการเชื่อมต่อช้าหรือล้มเหลว คุณอยากรู้ว่าปัญหาอยู่ตรงจุดไหนของเส้นทาง และ `traceroute` แสดงเส้นทางที่แพ็กเก็ตของคุณผ่าน แต่ละบรรทัดคือหนึ่งฮอป ซึ่งคือเราเตอร์หนึ่งตัวที่ส่งต่อทราฟฟิกของคุณ พร้อมเวลาที่มันใช้ตอบ การรัน `traceroute 8.8.8.8` จะแสดงเกตเวย์ของคุณก่อน แล้วตามด้วยเราเตอร์ของผู้ให้บริการ และสุดท้ายคือปลายทาง หากผลติดตามมีบรรทัดที่เป็นดอกจันอย่าง `* * *` แปลว่าฮอปนั้นไม่ตอบ และการติดตามที่ตายตั้งแต่ฮอปแรกมักหมายความว่าเส้นทางของคุณเองเสีย เวลาที่แต่ละฮอปเพิ่มขึ้นเมื่อเส้นทางยาวขึ้น และการกระโดดขึ้นอย่างฉับพลันชี้ไปที่ลิงก์ช้าตรงจุดนั้น คุณติดตามเครื่องภายในบริษัทได้ด้วย เช่น `traceroute web01` ซึ่งผ่านเราเตอร์น้อยกว่า เปรียบเทียบเส้นทางกับ `ip route` เมื่อมีอะไรดูผิดปกติ เพราะฮอปแรกต้องเป็นเกตเวย์เริ่มต้นของคุณ",
  "ja": "接続が遅い、あるいは失敗するとき、経路のどこに問題があるかを知りたくなりますが、`traceroute` はパケットがたどる経路を表示します。各行は 1 つのホップで、トラフィックを中継するルーター 1 台と、その応答にかかった時間を表します。`traceroute 8.8.8.8` を実行すると、まず自分のゲートウェイ、次にプロバイダーのルーター、最後に宛先が並びます。トレースに `* * *` のような星の行が出たら、そのホップは応答しておらず、最初のホップで途切れるトレースは、たいてい自分の経路が壊れていることを意味します。ホップごとの時間は経路が長くなるにつれて増え、急に跳ね上がる場所はそこに遅いリンクがあることを示します。`traceroute web01` のように社内のマシンもたどれ、その場合は通るルーターが少なくなります。何かおかしいときは経路を `ip route` と比べましょう。最初のホップは既定のゲートウェイでなければならないからです。",
  "zh": "当连接变慢或失败时，你想知道问题出在路径的哪一段，而 `traceroute` 会显示数据包走过的路径。每一行是一跳，代表转发流量的一台路由器以及它响应所用的时间。运行 `traceroute 8.8.8.8` 时，先是你自己的网关，然后是运营商的路由器，最后是目的地。如果追踪结果里出现 `* * *` 这样的星号行，说明那一跳没有响应，而在第一跳就中断的追踪通常意味着你自己的路由坏了。每一跳的时间会随路径变长而增加，突然大幅跳高的地方说明那里有一条慢链路。内部机器也可以追踪，例如 `traceroute web01`，这时经过的路由器更少。出现异常时，把路径和 `ip route` 对比一下，因为第一跳必须是默认网关。"
 },
 "c6-dig": {
  "es": "Conociste `nslookup` en el primer capítulo, pero los administradores usan más a menudo `dig`, que muestra la respuesta completa del servidor de nombres. Por defecto `dig example.com` pide el registro A, que asigna un nombre a una dirección IPv4. Otros tipos de registro responden otras preguntas: `MX` lista los servidores de correo, `NS` lista los servidores de nombres y `TXT` guarda texto libre como las políticas de correo. Eliges el tipo añadiéndolo al comando, como en `dig MX example.com`. La opción `+short` elimina todo salvo la respuesta, así que `dig +short example.com` imprime solo la dirección, perfecto para scripts. Si la sección de respuesta está vacía o el estado dice NXDOMAIN, el nombre no existe, y si el comando agota el tiempo, el problema es tu resolvedor. Como los problemas de DNS parecen problemas de red, prueba siempre por separado el nombre y la dirección directa.",
  "de": "`nslookup` hast du im ersten Kapitel kennengelernt, doch Administratoren benutzen öfter `dig`, das die vollständige Antwort des Namensservers zeigt. Standardmäßig fragt `dig example.com` nach dem A-Eintrag, der einen Namen einer IPv4-Adresse zuordnet. Andere Eintragstypen beantworten andere Fragen: `MX` listet die Mailserver, `NS` listet die Namensserver und `TXT` enthält freien Text wie E-Mail-Richtlinien. Den Typ wählst du, indem du ihn an den Befehl hängst, wie in `dig MX example.com`. Die Option `+short` entfernt alles außer der Antwort, sodass `dig +short example.com` nur die Adresse ausgibt, was für Skripte ideal ist. Ist der Antwortabschnitt leer oder lautet der Status NXDOMAIN, existiert der Name nicht, und läuft der Befehl in eine Zeitüberschreitung, liegt das Problem bei deinem Resolver. Weil DNS-Probleme wie Netzwerkprobleme aussehen, teste Namen und rohe Adresse immer getrennt.",
  "la": "`nslookup` in primo capite novisti, sed administratores saepius `dig` utuntur, quod responsionem plenam servatoris nominum ostendit. Ex instituto `dig example.com` tabulam A petit, quae nomen ad inscriptionem IPv4 refert. Alia genera tabularum alias quaestiones solvunt: `MX` servatores epistularum enumerat, `NS` servatores nominum enumerat, et `TXT` textum liberum ut normas epistularum tenet. Genus eligis addendo id ad imperium, ut in `dig MX example.com`. Optio `+short` omnia praeter responsionem tollit, itaque `dig +short example.com` solam inscriptionem imprimit, quod scriptis optimum est. Si pars responsionis vacua est aut status NXDOMAIN dicit, nomen non exstat, et si imperium tempus exigit, difficultas est in solutore tuo. Quia difficultates DNS similes sunt difficultatibus retis, nomen et inscriptionem nudam semper seorsum proba.",
  "th": "คุณรู้จัก `nslookup` ในบทแรกแล้ว แต่ผู้ดูแลระบบมักใช้ `dig` มากกว่า ซึ่งแสดงคำตอบเต็มจากเนมเซิร์ฟเวอร์ โดยค่าเริ่มต้น `dig example.com` ขอเรคอร์ด A ซึ่งแมปชื่อไปยังที่อยู่ IPv4 เรคอร์ดชนิดอื่นตอบคำถามอื่น คือ `MX` แสดงเมลเซิร์ฟเวอร์ `NS` แสดงเนมเซิร์ฟเวอร์ และ `TXT` เก็บข้อความอิสระ เช่น นโยบายอีเมล คุณเลือกชนิดโดยเติมต่อท้ายคำสั่ง เช่น `dig MX example.com` ตัวเลือก `+short` ตัดทุกอย่างออกเหลือแต่คำตอบ ดังนั้น `dig +short example.com` พิมพ์เพียงที่อยู่ ซึ่งเหมาะกับสคริปต์ หากส่วนคำตอบว่างหรือสถานะเป็น NXDOMAIN แปลว่าไม่มีชื่อนั้น และหากคำสั่งหมดเวลา ปัญหาอยู่ที่ตัวแก้ชื่อของคุณ เพราะปัญหา DNS ดูเหมือนปัญหาเครือข่าย จึงควรทดสอบชื่อและที่อยู่ดิบแยกกันเสมอ",
  "ja": "最初の章で `nslookup` を学びましたが、管理者はネームサーバーの完全な回答を表示する `dig` をよく使います。既定では `dig example.com` は A レコードを問い合わせ、名前を IPv4 アドレスに対応づけます。他のレコードタイプは別の問いに答えます。`MX` はメールサーバー、`NS` はネームサーバーを一覧し、`TXT` はメールポリシーのような自由なテキストを保持します。タイプはコマンドに加えて選び、たとえば `dig MX example.com` とします。`+short` オプションは回答以外をすべて取り除くので、`dig +short example.com` はアドレスだけを表示し、スクリプトに最適です。回答セクションが空か、ステータスが NXDOMAIN なら、その名前は存在せず、コマンドがタイムアウトするなら、問題はリゾルバーにあります。DNS の問題はネットワークの問題に見えるので、名前と生のアドレスは必ず別々にテストしましょう。",
  "zh": "在第一章你学过 `nslookup`，但管理员更常用 `dig`，它会显示域名服务器的完整回答。默认情况下，`dig example.com` 查询 A 记录，把名称对应到 IPv4 地址。其他记录类型回答不同的问题：`MX` 列出邮件服务器，`NS` 列出域名服务器，`TXT` 保存自由文本，比如邮件策略。类型写在命令里，例如 `dig MX example.com`。`+short` 选项会去掉回答以外的一切内容，所以 `dig +short example.com` 只显示地址，非常适合脚本。如果回答部分为空，或状态是 NXDOMAIN，说明这个名称不存在，如果命令超时，问题出在解析器上。DNS 问题看起来像网络问题，所以一定要把名称和原始地址分开测试。"
 },
 "c6-curl": {
  "es": "Un servidor web habla HTTP, y `curl` te permite hablarlo a mano y ver exactamente lo que responde el servidor. El comando `curl http://web01` descarga la página del servidor web01 y muestra su contenido. Con `curl -I http://web01` solo obtienes las cabeceras, cuya primera línea contiene el código de estado. Los códigos más importantes son 200 para éxito, 404 para una página que no existe y 500 para un error dentro del servidor. Prueba `curl -I http://web01/missing.html` para ver un 404, lo que demuestra que el servidor funciona y solo falta esa página. El comando `wget http://web01/index.html` descarga la página y la guarda como archivo en tu carpeta actual. Un código de estado te dice más que un navegador, por eso los administradores revisan los sitios primero con curl.",
  "de": "Ein Webserver spricht HTTP, und mit `curl` sprichst du es von Hand und siehst genau, was der Server antwortet. Der Befehl `curl http://web01` holt die Seite des Servers web01 und gibt ihren Inhalt aus. Mit `curl -I http://web01` bekommst du nur die Header, deren erste Zeile den Statuscode enthält. Die wichtigsten Codes sind 200 für Erfolg, 404 für eine Seite, die nicht existiert, und 500 für einen Fehler im Server. Probiere `curl -I http://web01/missing.html`, um eine 404 zu sehen, was beweist, dass der Server funktioniert und nur diese Seite fehlt. Der Befehl `wget http://web01/index.html` lädt die Seite herunter und speichert sie als Datei in deinem aktuellen Ordner. Ein Statuscode sagt dir mehr als ein Browser, weshalb Administratoren Seiten zuerst mit curl prüfen.",
  "la": "Servator interretialis HTTP loquitur, et `curl` tibi sinit id manu loqui et videre quid servator respondeat. Imperium `curl http://web01` paginam servatoris web01 petit et contentum eius imprimit. Cum `curl -I http://web01` capita tantum accipis, quorum prima linea codicem status continet. Codices potissimi sunt 200 pro successu, 404 pro pagina quae non exstat, et 500 pro errore intra servatorem. Experire `curl -I http://web01/missing.html` ut 404 videas, quod probat servatorem operari et solam illam paginam deesse. Imperium `wget http://web01/index.html` paginam deponit et ut fasciculum in plica tua praesenti servat. Codex status plus tibi dicit quam navigatrum, quapropter administratores loca primum cum curl inspiciunt.",
  "th": "เว็บเซิร์ฟเวอร์พูดภาษา HTTP และ `curl` ให้คุณพูดมันด้วยมือและเห็นว่าเซิร์ฟเวอร์ตอบอะไรอย่างแน่ชัด คำสั่ง `curl http://web01` ดึงหน้าของเซิร์ฟเวอร์ web01 และพิมพ์เนื้อหา ด้วย `curl -I http://web01` คุณได้เฉพาะเฮดเดอร์ ซึ่งบรรทัดแรกมีรหัสสถานะ รหัสที่สำคัญที่สุดคือ 200 สำหรับสำเร็จ 404 สำหรับหน้าที่ไม่มีอยู่ และ 500 สำหรับข้อผิดพลาดภายในเซิร์ฟเวอร์ ลอง `curl -I http://web01/missing.html` เพื่อดู 404 ซึ่งพิสูจน์ว่าเซิร์ฟเวอร์ทำงานและขาดเพียงหน้านั้น คำสั่ง `wget http://web01/index.html` ดาวน์โหลดหน้าและบันทึกเป็นไฟล์ในโฟลเดอร์ปัจจุบันของคุณ รหัสสถานะบอกคุณได้มากกว่าเบราว์เซอร์ ผู้ดูแลระบบจึงตรวจเว็บไซต์ด้วย curl ก่อน",
  "ja": "ウェブサーバーは HTTP を話し、`curl` を使うと自分の手でそれを話し、サーバーが何を答えるかを正確に見られます。`curl http://web01` コマンドはサーバー web01 のページを取得して内容を表示します。`curl -I http://web01` ではヘッダーだけが得られ、その最初の行にステータスコードが入っています。最も重要なコードは、成功の 200、存在しないページの 404、サーバー内部のエラーの 500 です。`curl -I http://web01/missing.html` を試すと 404 が見え、サーバーは動いていてそのページだけがないことがわかります。`wget http://web01/index.html` コマンドはページをダウンロードして、現在のフォルダにファイルとして保存します。ステータスコードはブラウザよりも多くを教えてくれるので、管理者はまず curl でサイトを確認します。",
  "zh": "网页服务器说的是 HTTP，而 `curl` 让你亲自去说，并准确看到服务器如何回答。`curl http://web01` 命令从服务器 web01 获取页面并显示内容。`curl -I http://web01` 只返回响应头，其中第一行包含状态码。最重要的状态码是：200 表示成功，404 表示页面不存在，500 表示服务器内部出错。试一下 `curl -I http://web01/missing.html`，你会看到 404，说明服务器在运行，只是没有那个页面。`wget http://web01/index.html` 命令会下载页面，并把它保存为当前文件夹里的文件。状态码比浏览器告诉你的更多，所以管理员总是先用 curl 检查网站。"
 },
 "c6-ufw": {
  "es": "En el primer capítulo abriste un solo puerto, pero un cortafuegos real necesita reglas que permitan y que denieguen tráfico. El comando `sudo ufw allow 443/tcp` abre el puerto web seguro, y `/tcp` indica para qué protocolo es la regla. El comando `sudo ufw deny 23` bloquea el puerto 23, que pertenece a Telnet, un protocolo antiguo que envía las contraseñas en texto claro. El comando `ufw status numbered` lista todas las reglas con un número delante de cada una, para que veas el panorama completo. Las reglas actúan sobre el tráfico entrante, y un servicio solo es accesible desde fuera cuando está en marcha y además permitido por el cortafuegos. Poner una regla a un puerto que ya tiene la regla contraria la sustituye, así que gana la decisión más reciente. Abre solo lo que de verdad necesites, porque cada puerto abierto es una posible vía de entrada para un atacante.",
  "de": "Im ersten Kapitel hast du einen einzelnen Port geöffnet, doch eine echte Firewall braucht Regeln, die Verkehr sowohl erlauben als auch verbieten. Der Befehl `sudo ufw allow 443/tcp` öffnet den sicheren Web-Port, und `/tcp` sagt, für welches Protokoll die Regel gilt. Der Befehl `sudo ufw deny 23` blockiert Port 23, der zu Telnet gehört, einem alten Protokoll, das Passwörter im Klartext sendet. Der Befehl `ufw status numbered` listet alle Regeln mit einer Nummer davor auf, sodass du das Gesamtbild siehst. Regeln wirken auf eingehenden Verkehr, und ein Dienst ist von außen nur erreichbar, wenn er läuft und die Firewall ihn durchlässt. Eine Regel für einen Port, der schon die gegenteilige Regel hat, ersetzt diese, sodass die neueste Entscheidung gewinnt. Öffne nur, was du wirklich brauchst, denn jeder offene Port ist ein möglicher Zugang für Angreifer.",
  "la": "In primo capite unam portam aperuisti, sed murus ignis verus regulas requirit quae commercium et permittunt et vetant. Imperium `sudo ufw allow 443/tcp` portam interretialem tutam aperit, et `/tcp` dicit pro quo protocollo regula sit. Imperium `sudo ufw deny 23` portam 23 impedit, quae ad Telnet pertinet, protocollum vetus quod signa arcana in textu aperto mittit. Imperium `ufw status numbered` omnes regulas cum numero ante quamque enumerat, ut totam imaginem videas. Regulae in commercium ingrediens agunt, et ministerium extrinsecus tantum attingi potest cum et currit et per murum ignis permittitur. Regula pro porta quae iam contrariam habet eam substituit, itaque recentissima sententia vincit. Aperi solum quod vere necesse est, quia omnis porta aperta via ingressus oppugnatori esse potest.",
  "th": "ในบทแรกคุณเปิดพอร์ตเดียว แต่ไฟร์วอลล์จริงต้องมีกฎที่ทั้งอนุญาตและปฏิเสธทราฟฟิก คำสั่ง `sudo ufw allow 443/tcp` เปิดพอร์ตเว็บที่ปลอดภัย และ `/tcp` บอกว่ากฎนี้ใช้กับโพรโทคอลใด คำสั่ง `sudo ufw deny 23` บล็อกพอร์ต 23 ซึ่งเป็นของ Telnet โพรโทคอลเก่าที่ส่งรหัสผ่านเป็นข้อความธรรมดา คำสั่ง `ufw status numbered` แสดงกฎทั้งหมดพร้อมหมายเลขนำหน้าแต่ละข้อ คุณจึงเห็นภาพรวมทั้งหมด กฎใช้กับทราฟฟิกขาเข้า และบริการจะเข้าถึงจากภายนอกได้ก็ต่อเมื่อทั้งทำงานอยู่และไฟร์วอลล์อนุญาต การตั้งกฎให้พอร์ตที่มีกฎตรงข้ามอยู่แล้วจะแทนที่กฎนั้น ดังนั้นการตัดสินใจล่าสุดเป็นฝ่ายชนะ เปิดเฉพาะสิ่งที่จำเป็นจริง ๆ เพราะทุกพอร์ตที่เปิดคือทางเข้าที่เป็นไปได้ของผู้โจมตี",
  "ja": "最初の章では 1 つのポートを開けましたが、実際のファイアウォールには、通信を許可するルールと拒否するルールの両方が必要です。`sudo ufw allow 443/tcp` コマンドは安全なウェブポートを開け、`/tcp` はそのルールがどのプロトコル向けかを示します。`sudo ufw deny 23` コマンドはポート 23 をブロックします。これはパスワードを平文で送る古いプロトコルである Telnet のポートです、そして `ufw status numbered` コマンドはすべてのルールを、各行の前に番号を付けて一覧するので、全体像が見えます。ルールは着信トラフィックに働き、サービスが外から到達できるのは、動いていてかつファイアウォールを通過できるときだけです。すでに反対のルールがあるポートに新しいルールを設定すると置き換えられるので最新の決定が勝ち、本当に必要なものだけを開けましょう。開いているポートはどれも攻撃者の侵入口になりえるからです。",
  "zh": "在第一章你打开过一个端口，但真正的防火墙既需要允许流量的规则，也需要拒绝流量的规则。`sudo ufw allow 443/tcp` 命令会打开安全网页端口，`/tcp` 指明规则针对哪种协议。`sudo ufw deny 23` 命令封锁端口 23，这是 Telnet 的端口，一种以明文发送密码的老旧协议。`ufw status numbered` 命令会列出所有规则，并在每行前加上编号，让你看清全貌。规则作用于入站流量，只有当服务正在运行并且能通过防火墙时，外界才能访问它。如果给已经有相反规则的端口设置新规则，旧规则会被替换，所以最新的决定生效。只开放真正需要的端口，因为每个开放的端口都可能成为攻击者的入口。"
 },
 "c6-ufw-from": {
  "es": "Algunos servicios no deben estar abiertos a todo el mundo, por ejemplo una base de datos que solo necesitan tus propios servidores. Una regla del cortafuegos puede nombrar la red de origen, como en `sudo ufw allow from 10.0.0.0/24 to any port 5432`. La parte `10.0.0.0/24` es una red completa escrita en notación CIDR, donde el número después de la barra indica cuántos bits son fijos. Una red /24 abarca 256 direcciones, justo el rango de 10.0.0.0 a 10.0.0.255. Reglas así te dan el punto medio entre cerrado para todos y abierto para todos. Para quitar una regla, repítela tras la palabra delete, como en `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`. Revisa siempre `ufw status numbered` después de un cambio, porque una regla equivocada puede dejar fuera a usuarios o dejar una puerta abierta.",
  "de": "Manche Dienste sollten nicht für die ganze Welt offen sein, zum Beispiel eine Datenbank, die nur deine eigenen Server brauchen. Eine Firewall-Regel kann das Quellnetz nennen, wie in `sudo ufw allow from 10.0.0.0/24 to any port 5432`. Der Teil `10.0.0.0/24` ist ein ganzes Netz in CIDR-Schreibweise, wobei die Zahl nach dem Schrägstrich angibt, wie viele Bits fest sind. Ein /24-Netz umfasst 256 Adressen, genau den Bereich von 10.0.0.0 bis 10.0.0.255. Solche Regeln geben dir den Mittelweg zwischen für alle geschlossen und für alle offen. Um eine Regel wieder zu entfernen, wiederhole sie nach dem Wort delete, wie in `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`. Prüfe nach jeder Änderung `ufw status numbered`, denn eine falsche Regel kann Benutzer aussperren oder eine Tür offen lassen.",
  "la": "Quaedam ministeria toti mundo aperta esse non debent, exempli gratia basis datorum quam solum tui servatores requirunt. Regula muri ignis retem originis nominare potest, ut in `sudo ufw allow from 10.0.0.0/24 to any port 5432`. Pars `10.0.0.0/24` est tota rete in notatione CIDR scripta, ubi numerus post obliquam lineam quot bita fixa sint dicit. Rete /24 ducentas quinquaginta sex inscriptiones complectitur, praecise ambitum a 10.0.0.0 ad 10.0.0.255. Tales regulae tibi viam mediam dant inter clausum omnibus et apertum omnibus. Ad regulam iterum tollendam, eam repete post verbum delete, ut in `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`. Semper inspice `ufw status numbered` post mutationem, quia regula erronea usores excludere aut ostium apertum relinquere potest.",
  "th": "บางบริการไม่ควรเปิดให้ทั้งโลก เช่น ฐานข้อมูลที่ต้องใช้เฉพาะเซิร์ฟเวอร์ของคุณเอง กฎไฟร์วอลล์ระบุเครือข่ายต้นทางได้ เช่น `sudo ufw allow from 10.0.0.0/24 to any port 5432` ส่วน `10.0.0.0/24` คือทั้งเครือข่ายที่เขียนด้วยสัญกรณ์ CIDR โดยตัวเลขหลังเครื่องหมายทับบอกว่ากี่บิตคงที่ เครือข่าย /24 ครอบคลุม 256 ที่อยู่ ซึ่งก็คือช่วงตั้งแต่ 10.0.0.0 ถึง 10.0.0.255 พอดี กฎแบบนี้ให้ทางสายกลางระหว่างปิดสำหรับทุกคนกับเปิดสำหรับทุกคน หากต้องการลบกฎ ให้พิมพ์กฎซ้ำหลังคำว่า delete เช่น `sudo ufw delete allow from 10.0.0.0/24 to any port 5432` ตรวจ `ufw status numbered` เสมอหลังเปลี่ยนแปลง เพราะกฎที่ผิดอาจล็อกผู้ใช้ออกหรือปล่อยประตูเปิดไว้",
  "ja": "サービスによっては、全世界に開放すべきでないものがあり、たとえば自社のサーバーだけが使うデータベースがそうです。ファイアウォールのルールは、`sudo ufw allow from 10.0.0.0/24 to any port 5432` のように送信元のネットワークを指定できます。`10.0.0.0/24` の部分は CIDR 表記で書かれたネットワーク全体で、スラッシュの後の数字は固定されるビット数を表します。/24 のネットワークは 256 個のアドレスを含み、ちょうど 10.0.0.0 から 10.0.0.255 の範囲です。こうしたルールは、誰にも閉じているのと誰にも開いているのとの中間の道を与えます。ルールを再び削除するには、`sudo ufw delete allow from 10.0.0.0/24 to any port 5432` のように、delete の後に同じルールを繰り返します。変更のあとは必ず `ufw status numbered` を確認しましょう。間違ったルールはユーザーを締め出したり、扉を開けたままにしたりするからです。",
  "zh": "有些服务不应该对全世界开放，比如只有公司自己的服务器使用的数据库。防火墙规则可以指定来源网络，例如 `sudo ufw allow from 10.0.0.0/24 to any port 5432`。`10.0.0.0/24` 这一部分是用 CIDR 表示法写成的整个网络，斜杠后面的数字表示固定的位数。一个 /24 网络包含 256 个地址，范围正好是 10.0.0.0 到 10.0.0.255。这样的规则提供了介于对所有人关闭和对所有人开放之间的中间道路。要再次删除规则，在 delete 后面重复同一条规则即可，例如 `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`。每次修改之后都要检查 `ufw status numbered`，因为错误的规则会把用户挡在门外，或者让大门敞开。"
 },
 "c6-ss": {
  "es": "Los puertos en escucha muestran lo que ofrece un servidor, pero también necesitas saber quién está conectado ahora mismo. El comando `ss -tn` lista las conexiones TCP establecidas, con tu lado en la primera columna de direcciones y el interlocutor remoto en la segunda. Cada línea tiene la forma dirección:puerto, así que `192.168.1.20:50211` significa que la máquina 192.168.1.20 usa su puerto 50211 para hablar contigo. Junto con el registro del Capítulo 1, esto muestra qué direcciones llegan a tu servidor SSH en este momento. El comando `sudo ss -tulpn` combina la lista de escucha con los nombres de los programas que ocupan cada puerto. Un programa en escucha que no reconoces, o una conexión desde una dirección desconocida, es motivo para investigar de inmediato. Cuando tengas el ID de proceso, puedes detener el programa con `kill` y bloquear la dirección con `ufw`.",
  "de": "Lauschende Ports zeigen, was ein Server anbietet, doch du musst auch wissen, wer gerade verbunden ist. Der Befehl `ss -tn` listet die aufgebauten TCP-Verbindungen auf, mit deiner Seite in der ersten Adressspalte und der Gegenstelle in der zweiten. Jede Zeile hat die Form Adresse:Port, also bedeutet `192.168.1.20:50211`, dass der Rechner 192.168.1.20 seinen Port 50211 nutzt, um mit dir zu sprechen. Zusammen mit dem Protokoll aus Kapitel 1 zeigt das, welche Adressen deinen SSH-Server gerade erreichen. Der Befehl `sudo ss -tulpn` verbindet die Liste der lauschenden Ports mit den Namen der Programme, die jeden Port belegen. Ein lauschendes Programm, das du nicht kennst, oder eine Verbindung von einer unbekannten Adresse ist ein Grund, sofort nachzuforschen. Hast du die Prozess-ID, kannst du das Programm mit `kill` stoppen und die Adresse mit `ufw` blockieren.",
  "la": "Portae auscultantes ostendunt quid servator offerat, sed scire etiam debes quis nunc nexus sit. Imperium `ss -tn` nexus TCP constitutos enumerat, cum latere tuo in prima columna inscriptionum et comite remoto in secunda. Quaeque linea formam inscriptio:porta habet, itaque `192.168.1.20:50211` significat machinam 192.168.1.20 porta sua 50211 tecum loqui. Una cum actis ex Capite 1, hoc ostendit quae inscriptiones servatorem tuum SSH hoc momento attingant. Imperium `sudo ss -tulpn` indicem auscultantium cum nominibus programmatum quae quamque portam tenent coniungit. Programma auscultans quod non agnoscis, aut nexus ex inscriptione ignota, causa est statim inquirendi. Cum identificatorem processus habes, programma sistere potes per `kill` et inscriptionem impedire per `ufw`.",
  "th": "พอร์ตที่รอรับการเชื่อมต่อแสดงสิ่งที่เซิร์ฟเวอร์เสนอ แต่คุณยังต้องรู้ด้วยว่าตอนนี้ใครเชื่อมต่ออยู่ คำสั่ง `ss -tn` แสดงการเชื่อมต่อ TCP ที่สร้างแล้ว โดยฝั่งของคุณอยู่คอลัมน์ที่อยู่แรก และปลายทางระยะไกลอยู่คอลัมน์ที่สอง แต่ละบรรทัดมีรูปแบบ ที่อยู่:พอร์ต ดังนั้น `192.168.1.20:50211` หมายถึงเครื่อง 192.168.1.20 ใช้พอร์ต 50211 ของมันคุยกับคุณ เมื่อใช้ร่วมกับบันทึกจากบทที่ 1 สิ่งนี้แสดงว่าที่อยู่ใดเข้าถึงเซิร์ฟเวอร์ SSH ของคุณในขณะนี้ คำสั่ง `sudo ss -tulpn` รวมรายการพอร์ตที่รอรับเข้ากับชื่อโปรแกรมที่ถือแต่ละพอร์ต โปรแกรมที่รอรับซึ่งคุณไม่รู้จัก หรือการเชื่อมต่อจากที่อยู่ที่ไม่รู้จัก เป็นเหตุผลให้ตรวจสอบทันที เมื่อได้รหัสโพรเซสแล้ว คุณหยุดโปรแกรมด้วย `kill` และบล็อกที่อยู่ด้วย `ufw` ได้",
  "ja": "待ち受けポートはサーバーが何を提供しているかを示しますが、今まさに誰が接続しているかも知る必要があります。`ss -tn` コマンドは確立済みの TCP 接続を一覧し、最初のアドレス列に自分側、2 番目に相手側が表示されます。各行は アドレス:ポート の形をしているので、`192.168.1.20:50211` は、マシン 192.168.1.20 が自分のポート 50211 を使ってあなたと通信していることを意味します。第 1 章のログと合わせると、今この瞬間にどのアドレスが SSH サーバーに届いているかがわかります。`sudo ss -tulpn` コマンドは、待ち受け一覧と、各ポートを保持するプログラムの名前を組み合わせます。見覚えのない待ち受けプログラムや、知らないアドレスからの接続は、すぐに調べる理由になります。プロセス ID がわかれば、`kill` でプログラムを止め、`ufw` でアドレスをブロックできます。",
  "zh": "监听端口告诉你服务器提供什么服务，但你还需要知道此刻是谁在连接。`ss -tn` 命令列出已建立的 TCP 连接，第一个地址列显示你这一端，第二个显示对方。每一行的格式都是 地址:端口，所以 `192.168.1.20:50211` 表示机器 192.168.1.20 正通过它的端口 50211 与你通信。结合第一章的日志，你就能知道此刻哪些地址连到了 SSH 服务器。`sudo ss -tulpn` 命令把监听列表和占用每个端口的程序名称结合起来。不认识的监听程序，或来自陌生地址的连接，都值得立刻调查。一旦知道进程 ID，就可以用 `kill` 停止该程序，并用 `ufw` 封锁该地址。"
 },
 "c6-netplan": {
  "es": "Comandos como `ip route add` cambian la red solo hasta el próximo reinicio, así que los ajustes permanentes viven en un archivo de configuración. En los servidores Ubuntu modernos ese archivo es `/etc/netplan/01-net.yaml`, escrito en formato YAML, que usa la sangría para mostrar la estructura. Indica la dirección de la máquina, la puerta de enlace predeterminada y los servidores DNS que debe consultar. Se edita como root, por ejemplo con `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`, que cambia el servidor DNS. Nada cambia hasta que ejecutas `sudo netplan apply`, que lee el archivo y configura la red en consecuencia. Un error en este archivo puede dejar la máquina sin red, así que vuelve a leerlo antes de aplicarlo. Después verifica el resultado, por ejemplo con `cat /etc/resolv.conf` y una prueba con `ping`.",
  "de": "Befehle wie `ip route add` ändern das Netz nur bis zum nächsten Neustart, deshalb stehen dauerhafte Einstellungen in einer Konfigurationsdatei. Auf modernen Ubuntu-Servern ist das die Datei `/etc/netplan/01-net.yaml`, geschrieben im YAML-Format, das Einrückungen nutzt, um die Struktur zu zeigen. Sie nennt die Adresse des Rechners, das Standard-Gateway und die DNS-Server, die er fragen soll. Du bearbeitest sie als root, zum Beispiel mit `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`, was den DNS-Server austauscht. Nichts ändert sich, bis du `sudo netplan apply` ausführst, das die Datei liest und das Netz entsprechend einrichtet. Ein Fehler in dieser Datei kann den Rechner vom Netz trennen, also lies sie vor dem Anwenden noch einmal. Prüfe danach das Ergebnis, zum Beispiel mit `cat /etc/resolv.conf` und einem Test mit `ping`.",
  "la": "Imperia ut `ip route add` rete tantum usque ad proximam recommissionem mutant, itaque optiones perpetuae in fasciculo configurationis vivunt. In servatoribus Ubuntu recentibus ille fasciculus est `/etc/netplan/01-net.yaml`, forma YAML scriptus, quae indentationem ad structuram ostendendam utitur. Nominat inscriptionem machinae, portam praefinitam, et servatores DNS quos interrogare debet. Eum ut root recenses, exempli gratia per `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`, quod servatorem DNS commutat. Nihil mutatur donec `sudo netplan apply` agis, quod fasciculum legit et rete secundum eum configurat. Error in hoc fasciculo machinam a rete abscindere potest, itaque eum iterum lege antequam applicas. Postea eventum proba, exempli gratia per `cat /etc/resolv.conf` et probationem cum `ping`.",
  "th": "คำสั่งอย่าง `ip route add` เปลี่ยนเครือข่ายเพียงจนกว่าจะรีบูตครั้งถัดไป การตั้งค่าถาวรจึงอยู่ในไฟล์ตั้งค่า บนเซิร์ฟเวอร์ Ubuntu รุ่นใหม่ ไฟล์นั้นคือ `/etc/netplan/01-net.yaml` เขียนด้วยรูปแบบ YAML ซึ่งใช้การย่อหน้าแสดงโครงสร้าง ไฟล์ระบุที่อยู่ของเครื่อง เกตเวย์เริ่มต้น และเซิร์ฟเวอร์ DNS ที่ควรถาม คุณแก้ไขในฐานะ root เช่นด้วย `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml` ซึ่งสลับเซิร์ฟเวอร์ DNS ไม่มีอะไรเปลี่ยนจนกว่าคุณจะรัน `sudo netplan apply` ซึ่งอ่านไฟล์และตั้งค่าเครือข่ายตามนั้น ความผิดพลาดในไฟล์นี้อาจตัดเครื่องออกจากเครือข่าย จึงควรอ่านไฟล์อีกครั้งก่อนใช้ผล หลังจากนั้นตรวจสอบผล เช่นด้วย `cat /etc/resolv.conf` และทดสอบด้วย `ping`",
  "ja": "`ip route add` のようなコマンドは次の再起動までしかネットワークを変えないので、恒久的な設定は設定ファイルに置かれます。最近の Ubuntu サーバーではそのファイルは `/etc/netplan/01-net.yaml` で、インデントで構造を表す YAML 形式で書かれます。ここにはマシンのアドレス、既定のゲートウェイ、問い合わせる DNS サーバーが書かれています。編集は root で行い、たとえば `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml` で DNS サーバーを入れ替えます。`sudo netplan apply` を実行するまで何も変わらず、このコマンドがファイルを読んでネットワークを設定します。このファイルの間違いはマシンをネットワークから切り離すことがあるので、適用する前にもう一度読み直しましょう。そのあと、たとえば `cat /etc/resolv.conf` と `ping` でのテストで結果を確かめます。",
  "zh": "像 `ip route add` 这样的命令只在下次重启之前改变网络，所以永久设置放在配置文件里。在较新的 Ubuntu 服务器上，这个文件是 `/etc/netplan/01-net.yaml`，用 YAML 格式写成，靠缩进表示结构。里面写着机器的地址、默认网关以及要查询的 DNS 服务器。编辑需要 root 权限，例如用 `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml` 替换 DNS 服务器。在运行 `sudo netplan apply` 之前什么都不会改变，这条命令会读取文件并配置网络。这个文件里的错误可能让机器与网络断开，所以应用之前要再读一遍。然后检查结果，例如用 `cat /etc/resolv.conf` 以及用 `ping` 测试。"
 },
 "c6-sc-blocked": {
  "es": "Un compañero movió la aplicación web al puerto 8080, pero los visitantes de la red siguen sin poder llegar a ella. En el servidor el servicio web no está en marcha, y el cortafuegos solo conoce los puertos antiguos. Prueba primero desde la vista exterior para distinguir cuál de los dos problemas tienes delante. Arregla ambos problemas, pero mantén cerrado cualquier otro puerto.",
  "de": "Ein Kollege hat die Webanwendung auf Port 8080 verschoben, doch Besucher aus dem Netz erreichen sie weiterhin nicht. Auf dem Server läuft der Webdienst nicht, und die Firewall kennt nur die alten Ports. Teste zuerst aus der Außensicht, damit du erkennst, welches der beiden Probleme vorliegt. Behebe beide Probleme, halte aber jeden anderen Port geschlossen.",
  "la": "Collega applicationem interretialem ad portam 8080 transtulit, sed hospites ex rete adhuc eam attingere non possunt. In servatore ministerium interretiale non currit, et murus ignis solas portas veteres novit. Primum ex visu externo proba ut discernas utra difficultas coram te sit. Utramque difficultatem repara, sed omnem aliam portam clausam serva.",
  "th": "เพื่อนร่วมงานย้ายเว็บแอปพลิเคชันไปที่พอร์ต 8080 แต่ผู้เข้าชมจากเครือข่ายยังเข้าถึงไม่ได้ บนเซิร์ฟเวอร์ บริการเว็บไม่ได้ทำงาน และไฟร์วอลล์รู้จักเฉพาะพอร์ตเก่า ทดสอบจากมุมมองภายนอกก่อน เพื่อแยกให้ออกว่าคุณกำลังเจอปัญหาใดในสองข้อ แก้ทั้งสองปัญหา แต่ให้พอร์ตอื่นทุกพอร์ตยังปิดอยู่",
  "ja": "同僚がウェブアプリケーションをポート 8080 に移しましたが、ネットワークからの訪問者はまだ到達できません。サーバーではウェブサービスが動いておらず、ファイアウォールは古いポートしか知りません。外から見た視点でまずテストして、2 つの問題のどちらに直面しているかを見分けましょう。両方の問題を直しますが、他のポートはすべて閉じたままにしてください。",
  "zh": "一位同事把网页应用移到了端口 8080，但网络访问者仍然连不上。服务器上的网页服务没有运行，防火墙也只认识旧端口。先从外部视角测试，判断你面对的是这两个问题中的哪一个。两个问题都要修复，但其他所有端口要保持关闭。"
 },
 "c6-sc-netplan": {
  "es": "Tras un reinicio el servidor ha perdido su conexión a internet, y nadie cambió nada a propósito. Los ajustes de red permanentes provienen del archivo de netplan, y contiene dos errores. Uno de ellos rompe la ruta hacia el exterior y el otro rompe la resolución de nombres. Encuentra ambos, repara el archivo, aplícalo y demuestra con pruebas que internet y el DNS vuelven a funcionar.",
  "de": "Nach einem Neustart hat der Server seine Internetverbindung verloren, und niemand hat absichtlich etwas geändert. Die dauerhaften Netzwerkeinstellungen stammen aus der netplan-Datei, und sie enthält zwei Fehler. Einer davon zerstört die Route nach außen, der andere die Namensauflösung. Finde beide, repariere die Datei, wende sie an und beweise mit Tests, dass Internet und DNS wieder funktionieren.",
  "la": "Post recommissionem servator nexum suum ad interrete amisit, et nemo de industria quicquam mutavit. Optiones retis perpetuae ex fasciculo netplan veniunt, et duos errores continet. Alter iter ad mundum externum frangit, alter solutionem nominum. Utrumque inveni, fasciculum repara, applica, et probationibus ostende interrete et DNS iterum operari.",
  "th": "หลังรีบูต เซิร์ฟเวอร์สูญเสียการเชื่อมต่ออินเทอร์เน็ต และไม่มีใครเปลี่ยนอะไรโดยเจตนา การตั้งค่าเครือข่ายถาวรมาจากไฟล์ netplan และไฟล์นั้นมีข้อผิดพลาดสองจุด จุดหนึ่งทำให้เส้นทางออกสู่โลกภายนอกเสีย และอีกจุดทำให้การแปลงชื่อเสีย หาให้เจอทั้งสองจุด ซ่อมไฟล์ ใช้ผล และพิสูจน์ด้วยการทดสอบว่าอินเทอร์เน็ตและ DNS กลับมาทำงาน",
  "ja": "再起動のあと、サーバーはインターネット接続を失い、誰も意図的には何も変えていません。恒久的なネットワーク設定は netplan ファイルから来ており、そこには 2 つの間違いがあります。1 つは外の世界への経路を壊し、もう 1 つは名前解決を壊します。両方を見つけてファイルを直し、適用して、インターネットと DNS が再び動くことをテストで証明してください。",
  "zh": "重启之后，服务器失去了互联网连接，而且没有人有意改过任何东西。永久的网络设置来自 netplan 文件，里面有两处错误。一处破坏了通往外部世界的路由，另一处破坏了名称解析。找出两处错误，修正文件并应用，然后用测试证明互联网和 DNS 再次可用。"
 },
 "c6-sc-backdoor": {
  "es": "El equipo de seguridad recibió un aviso de que tu servidor habla con un desconocido. Alguien abrió una puerta extra en un puerto alto, y ahora mismo hay una conexión activa a través de ella. Averigua qué programa ocupa el puerto y quién está conectado a él. Elimina el programa, cierra su puerto y bloquea al desconocido, pero sin molestar al compañero que trabaja por SSH y manteniendo el sitio web en marcha.",
  "de": "Das Sicherheitsteam hat eine Warnung erhalten, dass dein Server mit einem Fremden spricht. Jemand hat auf einem hohen Port eine zusätzliche Tür geöffnet, und eine Verbindung darüber ist gerade aktiv. Finde heraus, welches Programm den Port belegt und wer damit verbunden ist. Entferne das Programm, schließe seinen Port und blockiere den Fremden, doch störe nicht den Kollegen, der über SSH arbeitet, und halte die Website am Laufen.",
  "la": "Grex securitatis monitionem accepit servatorem tuum cum ignoto loqui. Aliquis ostium additum in porta alta aperuit, et nexus per id nunc activus est. Inveni quod programma portam teneat et quis cum ea nexus sit. Tolle programma, claude portam eius, et impedi ignotum, sed collegam qui per SSH operatur ne perturbes et situm interretialem currere serva.",
  "th": "ทีมความปลอดภัยได้รับคำเตือนว่าเซิร์ฟเวอร์ของคุณกำลังคุยกับคนแปลกหน้า มีคนเปิดประตูพิเศษที่พอร์ตสูง และขณะนี้มีการเชื่อมต่อผ่านประตูนั้นอยู่ หาให้ได้ว่าโปรแกรมใดถือพอร์ตนั้นและใครเชื่อมต่ออยู่ ลบโปรแกรม ปิดพอร์ต และบล็อกคนแปลกหน้า แต่อย่ารบกวนเพื่อนร่วมงานที่ทำงานผ่าน SSH และให้เว็บไซต์ทำงานต่อไป",
  "ja": "セキュリティチームに、サーバーが見知らぬ相手と通信しているという警告が届きました。誰かが高いポートに余分な扉を開け、今まさにそこを通る接続が有効です。どのプログラムがそのポートを保持しているか、誰が接続しているかを突き止めてください。プログラムを削除してポートを閉じ、見知らぬ相手をブロックしますが、SSH で作業中の同僚の邪魔をせず、ウェブサイトも動かし続けてください。",
  "zh": "安全团队收到警报，称服务器正在与陌生方通信。有人在一个高端口上多开了一扇门，此刻正有一个连接穿过它。找出是哪个程序占用了该端口，以及是谁在连接。删除该程序并关闭端口，封锁这个陌生方，但不要打扰通过 SSH 工作的同事，也要让网站继续运行。"
 },
 "exam-6": {
  "es": "Este cuestionario cubre todo el capítulo de Redes avanzadas. No hay pistas y tú decides qué herramientas usar. Cada tarea de abajo recibe una marca en cuanto el terminal coincide con ella. Completa las seis tareas para aprobar.",
  "de": "Dieses Quiz deckt alles aus dem Kapitel Fortgeschrittene Netzwerke ab. Es gibt keine Hinweise, und du entscheidest, welche Werkzeuge du benutzt. Jede Aufgabe unten bekommt ein Häkchen, sobald das Terminal ihr entspricht. Erledige alle sechs Aufgaben, um zu bestehen.",
  "la": "Haec quaestiuncula omnia ex capite Retia provectiora complectitur. Indicia non sunt et tu eligis quibus instrumentis utaris. Quodque opus infra notam accipit simulac terminus ei congruit. Perfice omnia sex opera ut transeas.",
  "th": "แบบทดสอบนี้ครอบคลุมทุกอย่างจากบทเครือข่ายขั้นสูง ไม่มีคำใบ้ และคุณเป็นผู้เลือกเองว่าจะใช้เครื่องมือใด แต่ละงานด้านล่างจะได้เครื่องหมายถูกทันทีที่เทอร์มินัลตรงตามเงื่อนไข ทำทั้งหกงานให้เสร็จเพื่อผ่าน",
  "ja": "このクイズは「高度なネットワーク」の章のすべてを扱います。ヒントはなく、どのツールを使うかは自分で決めます。下の各課題は、ターミナルの状態が条件に合った時点でチェックマークが付きます。6つの課題をすべて完了すると合格です。",
  "zh": "这个测验涵盖「高级网络」一章的全部内容。没有提示，由你自己决定使用哪些工具。当终端状态满足条件时，下面的每项任务会打上勾。完成全部 6 项任务即为通过。"
 }
};
export const H6 = {
 "c6-nc": {
  "es": "`nc -zv localhost 80`, luego `nc -zv 192.168.1.50 80`, luego `nc -zv localhost 3306`",
  "de": "`nc -zv localhost 80`, dann `nc -zv 192.168.1.50 80`, dann `nc -zv localhost 3306`",
  "la": "`nc -zv localhost 80`, deinde `nc -zv 192.168.1.50 80`, deinde `nc -zv localhost 3306`",
  "th": "`nc -zv localhost 80` แล้ว `nc -zv 192.168.1.50 80` แล้ว `nc -zv localhost 3306`",
  "ja": "`nc -zv localhost 80`、次に `nc -zv 192.168.1.50 80`、次に `nc -zv localhost 3306`",
  "zh": "`nc -zv localhost 80`，然后 `nc -zv 192.168.1.50 80`，然后 `nc -zv localhost 3306`"
 },
 "c6-traceroute": {
  "es": "`traceroute 8.8.8.8`, luego `traceroute web01`, luego `ip route`",
  "de": "`traceroute 8.8.8.8`, dann `traceroute web01`, dann `ip route`",
  "la": "`traceroute 8.8.8.8`, deinde `traceroute web01`, deinde `ip route`",
  "th": "`traceroute 8.8.8.8` แล้ว `traceroute web01` แล้ว `ip route`",
  "ja": "`traceroute 8.8.8.8`、次に `traceroute web01`、次に `ip route`",
  "zh": "`traceroute 8.8.8.8`，然后 `traceroute web01`，然后 `ip route`"
 },
 "c6-dig": {
  "es": "`dig example.com`, luego `dig MX example.com`, luego `dig +short example.com`",
  "de": "`dig example.com`, dann `dig MX example.com`, dann `dig +short example.com`",
  "la": "`dig example.com`, deinde `dig MX example.com`, deinde `dig +short example.com`",
  "th": "`dig example.com` แล้ว `dig MX example.com` แล้ว `dig +short example.com`",
  "ja": "`dig example.com`、次に `dig MX example.com`、次に `dig +short example.com`",
  "zh": "`dig example.com`，然后 `dig MX example.com`，然后 `dig +short example.com`"
 },
 "c6-curl": {
  "es": "`curl http://web01`, luego `curl -I http://web01`, luego `curl -I http://web01/missing.html`, luego `wget http://web01/index.html`",
  "de": "`curl http://web01`, dann `curl -I http://web01`, dann `curl -I http://web01/missing.html`, dann `wget http://web01/index.html`",
  "la": "`curl http://web01`, deinde `curl -I http://web01`, deinde `curl -I http://web01/missing.html`, deinde `wget http://web01/index.html`",
  "th": "`curl http://web01` แล้ว `curl -I http://web01` แล้ว `curl -I http://web01/missing.html` แล้ว `wget http://web01/index.html`",
  "ja": "`curl http://web01`、次に `curl -I http://web01`、次に `curl -I http://web01/missing.html`、次に `wget http://web01/index.html`",
  "zh": "`curl http://web01`，然后 `curl -I http://web01`，然后 `curl -I http://web01/missing.html`，然后 `wget http://web01/index.html`"
 },
 "c6-ufw": {
  "es": "`sudo ufw allow 443/tcp`, luego `sudo ufw deny 23`, luego `ufw status numbered`",
  "de": "`sudo ufw allow 443/tcp`, dann `sudo ufw deny 23`, dann `ufw status numbered`",
  "la": "`sudo ufw allow 443/tcp`, deinde `sudo ufw deny 23`, deinde `ufw status numbered`",
  "th": "`sudo ufw allow 443/tcp` แล้ว `sudo ufw deny 23` แล้ว `ufw status numbered`",
  "ja": "`sudo ufw allow 443/tcp`、次に `sudo ufw deny 23`、次に `ufw status numbered`",
  "zh": "`sudo ufw allow 443/tcp`，然后 `sudo ufw deny 23`，然后 `ufw status numbered`"
 },
 "c6-ufw-from": {
  "es": "`sudo ufw allow from 10.0.0.0/24 to any port 5432`, luego `ufw status numbered`, luego `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`",
  "de": "`sudo ufw allow from 10.0.0.0/24 to any port 5432`, dann `ufw status numbered`, dann `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`",
  "la": "`sudo ufw allow from 10.0.0.0/24 to any port 5432`, deinde `ufw status numbered`, deinde `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`",
  "th": "`sudo ufw allow from 10.0.0.0/24 to any port 5432` แล้ว `ufw status numbered` แล้ว `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`",
  "ja": "`sudo ufw allow from 10.0.0.0/24 to any port 5432`、次に `ufw status numbered`、次に `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`",
  "zh": "`sudo ufw allow from 10.0.0.0/24 to any port 5432`，然后 `ufw status numbered`，然后 `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`"
 },
 "c6-ss": {
  "es": "`ss -tn`, luego `sudo ss -tulpn`",
  "de": "`ss -tn`, dann `sudo ss -tulpn`",
  "la": "`ss -tn`, deinde `sudo ss -tulpn`",
  "th": "`ss -tn` แล้ว `sudo ss -tulpn`",
  "ja": "`ss -tn`、次に `sudo ss -tulpn`",
  "zh": "`ss -tn`，然后 `sudo ss -tulpn`"
 },
 "c6-netplan": {
  "es": "`cat /etc/netplan/01-net.yaml`, luego `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`, luego `sudo netplan apply`, luego `cat /etc/resolv.conf`",
  "de": "`cat /etc/netplan/01-net.yaml`, dann `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`, dann `sudo netplan apply`, dann `cat /etc/resolv.conf`",
  "la": "`cat /etc/netplan/01-net.yaml`, deinde `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`, deinde `sudo netplan apply`, deinde `cat /etc/resolv.conf`",
  "th": "`cat /etc/netplan/01-net.yaml` แล้ว `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml` แล้ว `sudo netplan apply` แล้ว `cat /etc/resolv.conf`",
  "ja": "`cat /etc/netplan/01-net.yaml`、次に `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`、次に `sudo netplan apply`、次に `cat /etc/resolv.conf`",
  "zh": "`cat /etc/netplan/01-net.yaml`，然后 `sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml`，然后 `sudo netplan apply`，然后 `cat /etc/resolv.conf`"
 },
 "c6-sc-blocked": {
  "es": "`nc -zv 192.168.1.50 8080` (rechazado significa que nada escucha, tiempo agotado significa el cortafuegos), `ss -tuln`, `sudo systemctl start nginx`, `sudo ufw allow 8080/tcp`, luego `nc -zv 192.168.1.50 8080` otra vez",
  "de": "`nc -zv 192.168.1.50 8080` (abgelehnt heißt, nichts lauscht, Zeitüberschreitung heißt Firewall), `ss -tuln`, `sudo systemctl start nginx`, `sudo ufw allow 8080/tcp`, dann `nc -zv 192.168.1.50 8080` noch einmal",
  "la": "`nc -zv 192.168.1.50 8080` (repudiatum significat nihil auscultare, tempus exactum significat murum ignis), `ss -tuln`, `sudo systemctl start nginx`, `sudo ufw allow 8080/tcp`, deinde `nc -zv 192.168.1.50 8080` iterum",
  "th": "`nc -zv 192.168.1.50 8080` (ปฏิเสธหมายถึงไม่มีอะไรรออยู่ หมดเวลาหมายถึงไฟร์วอลล์) `ss -tuln` `sudo systemctl start nginx` `sudo ufw allow 8080/tcp` แล้ว `nc -zv 192.168.1.50 8080` อีกครั้ง",
  "ja": "`nc -zv 192.168.1.50 8080`（拒否は何も待ち受けていない、タイムアウトはファイアウォール）、`ss -tuln`、`sudo systemctl start nginx`、`sudo ufw allow 8080/tcp`、そしてもう一度 `nc -zv 192.168.1.50 8080`",
  "zh": "`nc -zv 192.168.1.50 8080`（拒绝表示没有程序监听，超时表示防火墙），`ss -tuln`，`sudo systemctl start nginx`，`sudo ufw allow 8080/tcp`，然后再次 `nc -zv 192.168.1.50 8080`"
 },
 "c6-sc-netplan": {
  "es": "`cat /etc/netplan/01-net.yaml`, `ip route`, `cat /etc/resolv.conf`, luego `sudo sed -i` en las dos líneas erróneas (la puerta de enlace es 192.168.1.1, y un servidor DNS válido es 192.168.1.1 o 1.1.1.1), `sudo netplan apply`, `ping 8.8.8.8`, `nslookup example.com`",
  "de": "`cat /etc/netplan/01-net.yaml`, `ip route`, `cat /etc/resolv.conf`, dann `sudo sed -i` auf den zwei falschen Zeilen (das Gateway ist 192.168.1.1, und ein funktionierender DNS-Server ist 192.168.1.1 oder 1.1.1.1), `sudo netplan apply`, `ping 8.8.8.8`, `nslookup example.com`",
  "la": "`cat /etc/netplan/01-net.yaml`, `ip route`, `cat /etc/resolv.conf`, deinde `sudo sed -i` in duabus lineis erroneis (porta est 192.168.1.1, et servator DNS validus est 192.168.1.1 aut 1.1.1.1), `sudo netplan apply`, `ping 8.8.8.8`, `nslookup example.com`",
  "th": "`cat /etc/netplan/01-net.yaml` `ip route` `cat /etc/resolv.conf` แล้ว `sudo sed -i` กับสองบรรทัดที่ผิด (เกตเวย์คือ 192.168.1.1 และเซิร์ฟเวอร์ DNS ที่ใช้ได้คือ 192.168.1.1 หรือ 1.1.1.1) `sudo netplan apply` `ping 8.8.8.8` `nslookup example.com`",
  "ja": "`cat /etc/netplan/01-net.yaml`、`ip route`、`cat /etc/resolv.conf`、次に 2 つの間違った行に `sudo sed -i`（ゲートウェイは 192.168.1.1、動作する DNS サーバーは 192.168.1.1 または 1.1.1.1）、`sudo netplan apply`、`ping 8.8.8.8`、`nslookup example.com`",
  "zh": "`cat /etc/netplan/01-net.yaml`，`ip route`，`cat /etc/resolv.conf`，然后对两个错误的行使用 `sudo sed -i`（网关是 192.168.1.1，可用的 DNS 服务器是 192.168.1.1 或 1.1.1.1），`sudo netplan apply`，`ping 8.8.8.8`，`nslookup example.com`"
 },
 "c6-sc-backdoor": {
  "es": "`ss -tn`, `sudo ss -tulpn`, `sudo kill PID`, `sudo ufw delete allow 4444/tcp`, `sudo ufw deny from IP`, luego `ss -tn` otra vez",
  "de": "`ss -tn`, `sudo ss -tulpn`, `sudo kill PID`, `sudo ufw delete allow 4444/tcp`, `sudo ufw deny from IP`, dann `ss -tn` noch einmal",
  "la": "`ss -tn`, `sudo ss -tulpn`, `sudo kill PID`, `sudo ufw delete allow 4444/tcp`, `sudo ufw deny from IP`, deinde `ss -tn` iterum",
  "th": "`ss -tn` `sudo ss -tulpn` `sudo kill PID` `sudo ufw delete allow 4444/tcp` `sudo ufw deny from IP` แล้ว `ss -tn` อีกครั้ง",
  "ja": "`ss -tn`、`sudo ss -tulpn`、`sudo kill PID`、`sudo ufw delete allow 4444/tcp`、`sudo ufw deny from IP`、そしてもう一度 `ss -tn`",
  "zh": "`ss -tn`，`sudo ss -tulpn`，`sudo kill PID`，`sudo ufw delete allow 4444/tcp`，`sudo ufw deny from IP`，然后再次 `ss -tn`"
 }
};
export const X6 = {
 "exam-6": {
  "es": [
   "Comprueba si el puerto 5432 de `db01` está abierto y guarda el resultado en `~/db-check.txt`.",
   "Guarda solo la dirección IP de `example.com` en `~/ip.txt`.",
   "Abre el puerto 443 para TCP en el cortafuegos.",
   "Bloquea Telnet (puerto 23) en el cortafuegos.",
   "Haz que la máquina use `1.1.1.1` como servidor DNS, de forma permanente.",
   "Guarda solo la primera línea de las cabeceras HTTP de `http://web01` en `~/status.txt`."
  ],
  "de": [
   "Prüfe, ob Port 5432 auf `db01` offen ist, und speichere das Ergebnis in `~/db-check.txt`.",
   "Speichere nur die IP-Adresse von `example.com` in `~/ip.txt`.",
   "Öffne Port 443 für TCP in der Firewall.",
   "Blockiere Telnet (Port 23) in der Firewall.",
   "Lass den Rechner dauerhaft `1.1.1.1` als DNS-Server verwenden.",
   "Speichere nur die erste Zeile der HTTP-Header von `http://web01` in `~/status.txt`."
  ],
  "la": [
   "Inspice an porta 5432 in `db01` aperta sit et eventum in `~/db-check.txt` serva.",
   "Serva solam inscriptionem IP `example.com` in `~/ip.txt`.",
   "Aperi portam 443 pro TCP in muro ignis.",
   "Impedi Telnet (portam 23) in muro ignis.",
   "Effice ut machina `1.1.1.1` ut servatorem DNS perpetuo utatur.",
   "Serva solam primam lineam capitum HTTP `http://web01` in `~/status.txt`."
  ],
  "th": [
   "ตรวจว่าพอร์ต 5432 บน `db01` เปิดอยู่หรือไม่ และบันทึกผลลงใน `~/db-check.txt`",
   "บันทึกเฉพาะที่อยู่ IP ของ `example.com` ลงใน `~/ip.txt`",
   "เปิดพอร์ต 443 สำหรับ TCP ในไฟร์วอลล์",
   "บล็อก Telnet (พอร์ต 23) ในไฟร์วอลล์",
   "ทำให้เครื่องใช้ `1.1.1.1` เป็นเซิร์ฟเวอร์ DNS อย่างถาวร",
   "บันทึกเฉพาะบรรทัดแรกของเฮดเดอร์ HTTP จาก `http://web01` ลงใน `~/status.txt`"
  ],
  "ja": [
   "`db01` のポート 5432 が開いているか確認し、結果を `~/db-check.txt` に保存してください。",
   "`example.com` の IP アドレスだけを `~/ip.txt` に保存してください。",
   "ファイアウォールで TCP のポート 443 を開けてください。",
   "ファイアウォールで Telnet（ポート 23）をブロックしてください。",
   "マシンが DNS サーバーとして `1.1.1.1` を恒久的に使うようにしてください。",
   "`http://web01` の HTTP ヘッダーの最初の行だけを `~/status.txt` に保存してください。"
  ],
  "zh": [
   "检查 `db01` 的端口 5432 是否开放，并把结果保存到 `~/db-check.txt`。",
   "只把 `example.com` 的 IP 地址保存到 `~/ip.txt`。",
   "在防火墙中开放 TCP 端口 443。",
   "在防火墙中封锁 Telnet（端口 23）。",
   "让机器永久使用 `1.1.1.1` 作为 DNS 服务器。",
   "只把 `http://web01` 的 HTTP 响应头的第一行保存到 `~/status.txt`。"
  ]
 }
};
