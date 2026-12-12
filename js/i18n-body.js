// Lesson explanations per language. `backticks` become <code> and **double stars** become bold.
// Missing entries fall back to the English text in lessons.js / scenarios.js.
const B = {
  'where-am-i': {
    es: 'Cada sesión de shell tiene un directorio de trabajo. `pwd` lo muestra y `ls` lista lo que contiene.',
    de: 'Jede Shell-Sitzung hat ein Arbeitsverzeichnis. `pwd` gibt es aus und `ls` listet seinen Inhalt auf.',
    la: 'Omnis sessio testae (shell) habet directorium operandi. `pwd` id ostendit et `ls` quae in eo sunt enumerat.',
    th: 'ทุกเซสชันของเชลล์มีไดเรกทอรีทำงาน `pwd` แสดงไดเรกทอรีนั้น และ `ls` แสดงสิ่งที่อยู่ข้างใน',
    ja: 'シェルのセッションにはそれぞれ作業ディレクトリがあります。`pwd` はそれを表示し、`ls` は中身を一覧表示します。',
    zh: '每个 shell 会话都有一个工作目录。`pwd` 会显示它，`ls` 会列出其中的内容。',
  },
  'make-things': {
    es: '`mkdir` crea un directorio y `touch` crea un archivo vacío.',
    de: '`mkdir` erstellt ein Verzeichnis und `touch` eine leere Datei.',
    la: '`mkdir` directorium creat et `touch` tabulam vacuam.',
    th: '`mkdir` สร้างไดเรกทอรี และ `touch` สร้างไฟล์เปล่า',
    ja: '`mkdir` はディレクトリを作成し、`touch` は空のファイルを作成します。',
    zh: '`mkdir` 用于创建目录，`touch` 用于创建空文件。',
  },
  'write-read': {
    es: '`echo` muestra texto y `&gt;` envía esa salida a un archivo en lugar de la pantalla. `cat` muestra un archivo. Los administradores lo usan constantemente para editar configuraciones rápido y revisar el contenido de archivos.',
    de: '`echo` gibt Text aus, und `&gt;` leitet diese Ausgabe in eine Datei statt auf den Bildschirm um. `cat` zeigt eine Datei an. Administratoren nutzen das ständig für schnelle Konfigurationsänderungen und zum Prüfen von Dateiinhalten.',
    la: '`echo` textum exhibet, et `&gt;` hunc exitum in tabulam mittit loco scaenae. `cat` tabulam ostendit. Administratores hoc assidue utuntur ad configurationes celeriter mutandas et contenta tabularum inspicienda.',
    th: '`echo` แสดงข้อความ ส่วน `&gt;` ส่งผลลัพธ์นั้นลงไฟล์แทนการแสดงบนหน้าจอ `cat` แสดงเนื้อหาไฟล์ ผู้ดูแลระบบใช้สิ่งนี้บ่อยมากในการแก้ไขการตั้งค่าอย่างรวดเร็วและตรวจเนื้อหาไฟล์',
    ja: '`echo` はテキストを出力し、`&gt;` はその出力を画面ではなくファイルへ送ります。`cat` はファイルの内容を表示します。管理者は設定の素早い編集やファイル内容の確認に、これを日常的に使います。',
    zh: '`echo` 输出文本，`&gt;` 会把输出写入文件而不是显示在屏幕上。`cat` 用于显示文件内容。管理员经常用它快速修改配置和检查文件内容。',
  },
  'permissions': {
    es: '`ls -l` muestra quién puede leer (r), escribir (w) y ejecutar (x) cada archivo. `chmod 600 archivo` deja un archivo legible y editable solo por su propietario, la configuración correcta para secretos como claves y contraseñas.',
    de: '`ls -l` zeigt, wer jede Datei lesen (r), schreiben (w) und ausführen (x) darf. `chmod 600 datei` macht eine Datei nur für ihren Besitzer les- und schreibbar, die richtige Einstellung für Geheimnisse wie Schlüssel und Passwörter.',
    la: '`ls -l` ostendit quis unamquamque tabulam legere (r), scribere (w) et exsequi (x) possit. `chmod 600 tabula` efficit ut tabula a domino solo legi et scribi possit, quod rectum est pro arcanis ut clavibus et tesseris.',
    th: '`ls -l` แสดงว่าใครอ่าน (r) เขียน (w) และรัน (x) แต่ละไฟล์ได้ `chmod 600 ไฟล์` ทำให้เฉพาะเจ้าของเท่านั้นที่อ่านและเขียนไฟล์ได้ ซึ่งเป็นการตั้งค่าที่เหมาะกับข้อมูลลับ เช่น คีย์และรหัสผ่าน',
    ja: '`ls -l` は各ファイルを誰が読み取り（r）、書き込み（w）、実行（x）できるかを表示します。`chmod 600 ファイル` は所有者だけが読み書きできるようにし、鍵やパスワードなどの秘密情報に適した設定です。',
    zh: '`ls -l` 会显示谁可以读取（r）、写入（w）和执行（x）每个文件。`chmod 600 文件` 使文件只有所有者可读写，这是密钥和密码等机密文件的正确设置。',
  },
  'net-basics': {
    es: 'Toda conexión depende de tres cosas: tu **dirección** (`ip a`), tu **puerta de enlace**, el router que da salida (`ip route`, busca la línea que empieza por `default via`), y un **servidor DNS** que convierte nombres en direcciones (`cat /etc/resolv.conf`). Cuando algo falla, casi siempre es una de estas tres.',
    de: 'Jede Verbindung hängt von drei Dingen ab: deiner **Adresse** (`ip a`), deinem **Gateway**, dem Router nach draußen (`ip route`, suche die Zeile, die mit `default via` beginnt), und einem **DNS-Server**, der Namen in Adressen umwandelt (`cat /etc/resolv.conf`). Wenn etwas ausfällt, ist meist eines dieser drei schuld.',
    la: 'Omnis nexus ex tribus pendet: **inscriptione** tua (`ip a`), **porta** (gateway), id est router qui exitum praebet (`ip route`, lineam quae a `default via` incipit quaere), et **servitore DNS** qui nomina in inscriptiones vertit (`cat /etc/resolv.conf`). Cum quid frangitur, plerumque unum ex his tribus in culpa est.',
    th: 'ทุกการเชื่อมต่อขึ้นอยู่กับสามสิ่ง ได้แก่ **ที่อยู่** ของคุณ (`ip a`) **เกตเวย์** ซึ่งเป็นเราเตอร์ที่เชื่อมออกไปข้างนอก (`ip route` ดูบรรทัดที่ขึ้นต้นด้วย `default via`) และ **เซิร์ฟเวอร์ DNS** ที่แปลงชื่อเป็นที่อยู่ (`cat /etc/resolv.conf`) เมื่อมีอะไรเสีย มักเป็นหนึ่งในสามอย่างนี้',
    ja: 'すべての接続は3つに依存します。あなたの**アドレス**（`ip a`）、外へつながるルーターである**ゲートウェイ**（`ip route` で `default via` で始まる行を探します）、名前をアドレスに変換する**DNSサーバー**（`cat /etc/resolv.conf`）です。問題が起きたときは、たいていこの3つのどれかが原因です。',
    zh: '每个连接都取决于三件事：你的**地址**（`ip a`）、**网关**，即通向外部的路由器（`ip route`，查找以 `default via` 开头的行），以及把名称转换为地址的 **DNS 服务器**（`cat /etc/resolv.conf`）。出问题时，通常是这三者之一。',
  },
  'ping-layers': {
    es: 'Haz ping primero a lo más cercano y avanza hacia afuera. Si responde la **puerta de enlace**, tu enlace local funciona. Si responde una **IP** pública, el enrutamiento funciona. Si responde un **nombre**, el DNS también funciona. El primer paso que falla indica dónde está el problema.',
    de: 'Pinge zuerst das Nächstgelegene und arbeite dich nach außen vor. Antwortet das **Gateway**, funktioniert deine lokale Verbindung. Antwortet eine öffentliche **IP**, funktioniert das Routing. Antwortet ein **Name**, funktioniert auch DNS. Der erste fehlgeschlagene Schritt zeigt, wo der Fehler liegt.',
    la: 'Primum proximum pinga et ad exteriora procede. Si **porta** respondet, nexus localis bene se habet. Si **IP** publica respondet, itineratio bene operatur. Si **nomen** respondet, DNS quoque bene operatur. Primus gradus qui deficit ostendit ubi vitium sit.',
    th: 'ping สิ่งที่ใกล้ที่สุดก่อน แล้วค่อยขยับออกไป ถ้า **เกตเวย์** ตอบกลับ แสดงว่าการเชื่อมต่อภายในปกติ ถ้า **IP** สาธารณะตอบกลับ แสดงว่าการกำหนดเส้นทางปกติ ถ้า **ชื่อ** ตอบกลับ แสดงว่า DNS ก็ปกติ ขั้นตอนแรกที่ล้มเหลวบอกว่าปัญหาอยู่ที่ไหน',
    ja: '最も近いものから順にpingし、外側へ進みます。**ゲートウェイ**が応答すればローカルの接続は正常です。公開**IP**が応答すればルーティングは正常です。**名前**が応答すればDNSも正常です。最初に失敗した段階が、障害の場所を示します。',
    zh: '先 ping 最近的目标，再逐步向外。如果**网关**有响应，说明本地链路正常；如果公网 **IP** 有响应，说明路由正常；如果**域名**有响应，说明 DNS 也正常。第一个失败的步骤会告诉你故障在哪里。',
  },
  'dns': {
    es: '`nslookup nombre` pregunta al servidor DNS por la dirección de un nombre, lo que prueba el DNS sin usar ping. Antes de consultar al DNS, el sistema revisa `/etc/hosts`, una lista local de nombres que tú mismo puedes definir.',
    de: '`nslookup name` fragt den DNS-Server nach der Adresse eines Namens und testet so DNS ohne ping. Bevor DNS gefragt wird, prüft das System `/etc/hosts`, eine lokale Namensliste, die du selbst festlegen kannst.',
    la: '`nslookup nomen` servitorem DNS de inscriptione nominis rogat, ita DNS sine ping probans. Antequam DNS rogat, systema `/etc/hosts` inspicit, indicem localem nominum quem ipse definire potes.',
    th: '`nslookup ชื่อ` ถามเซิร์ฟเวอร์ DNS ถึงที่อยู่ของชื่อนั้น ซึ่งทดสอบ DNS โดยไม่ต้องใช้ ping ก่อนถาม DNS ระบบจะตรวจ `/etc/hosts` ซึ่งเป็นรายการชื่อในเครื่องที่คุณกำหนดเองได้',
    ja: '`nslookup 名前` はDNSサーバーに名前のアドレスを問い合わせ、pingを使わずにDNSをテストします。DNSに問い合わせる前に、システムは自分で定義できるローカルの名前一覧 `/etc/hosts` を確認します。',
    zh: '`nslookup 名称` 向 DNS 服务器查询名称对应的地址，无需 ping 即可测试 DNS。在查询 DNS 之前，系统会先检查 `/etc/hosts`，这是你可以自行定义的本地名称列表。',
  },
  'services': {
    es: 'Un servicio es un programa que se ejecuta en segundo plano, y un **puerto** es la puerta numerada por la que escucha (SSH usa el 22, los servidores web el 80). `systemctl status|start|stop|restart NOMBRE` controla los servicios, `ss -tuln` lista los puertos abiertos y `nc -zv localhost PUERTO` prueba uno. Los comandos que modifican el sistema suelen requerir `sudo`.',
    de: 'Ein Dienst ist ein Programm, das im Hintergrund läuft, und ein **Port** ist die nummerierte Tür, an der er lauscht (SSH nutzt 22, Webserver 80). `systemctl status|start|stop|restart NAME` steuert Dienste, `ss -tuln` listet offene Ports auf und `nc -zv localhost PORT` testet einen. Befehle, die das System ändern, brauchen meist `sudo`.',
    la: 'Servitium est programma quod in tergo currit, et **portus** est ostium numeratum ad quod auscultat (SSH portu 22, servitores interretiales portu 80 utuntur). `systemctl status|start|stop|restart NOMEN` servitia regit, `ss -tuln` portus apertos enumerat, et `nc -zv localhost PORTUS` unum probat. Mandata quae systema mutant plerumque `sudo` requirunt.',
    th: 'บริการ (service) คือโปรแกรมที่ทำงานอยู่เบื้องหลัง และ **พอร์ต** คือประตูที่มีหมายเลขซึ่งบริการรอรับการเชื่อมต่อ (SSH ใช้ 22 เว็บเซิร์ฟเวอร์ใช้ 80) `systemctl status|start|stop|restart ชื่อ` ควบคุมบริการ `ss -tuln` แสดงพอร์ตที่เปิดอยู่ และ `nc -zv localhost พอร์ต` ทดสอบพอร์ตหนึ่ง คำสั่งที่เปลี่ยนแปลงระบบมักต้องใช้ `sudo`',
    ja: 'サービスはバックグラウンドで動くプログラムで、**ポート**はサービスが待ち受ける番号付きの入口です（SSHは22、Webサーバーは80）。`systemctl status|start|stop|restart 名前` でサービスを制御し、`ss -tuln` で開いているポートを一覧し、`nc -zv localhost ポート` で1つをテストします。システムを変更するコマンドには通常 `sudo` が必要です。',
    zh: '服务是在后台运行的程序，**端口**是它监听的带编号的入口（SSH 使用 22，Web 服务器使用 80）。`systemctl status|start|stop|restart 名称` 用于控制服务，`ss -tuln` 列出开放的端口，`nc -zv localhost 端口` 用于测试某个端口。修改系统的命令通常需要 `sudo`。',
  },
  'firewall': {
    es: 'Un cortafuegos decide qué puertos pueden usar los externos. Un servicio puede estar activo y escuchando y aun así ser inaccesible si el cortafuegos bloquea su puerto. `ufw status` lista los puertos permitidos y `sudo ufw allow 443` abre uno (443 es HTTPS).',
    de: 'Eine Firewall entscheidet, welche Ports Außenstehende nutzen dürfen. Ein Dienst kann laufen und lauschen und trotzdem unerreichbar sein, wenn die Firewall seinen Port sperrt. `ufw status` listet die erlaubten Ports auf und `sudo ufw allow 443` öffnet einen (443 ist HTTPS).',
    la: 'Murus igneus (firewall) decernit quibus portubus externi uti possint. Servitium currere et auscultare potest et tamen inaccessum esse si murus portum eius claudit. `ufw status` portus permissos enumerat et `sudo ufw allow 443` unum aperit (443 est HTTPS).',
    th: 'ไฟร์วอลล์กำหนดว่าคนภายนอกใช้พอร์ตใดได้ บริการอาจกำลังทำงานและรอรับการเชื่อมต่ออยู่ แต่ก็ยังเข้าถึงไม่ได้ หากไฟร์วอลล์บล็อกพอร์ตนั้น `ufw status` แสดงพอร์ตที่อนุญาต และ `sudo ufw allow 443` เปิดพอร์ตหนึ่ง (443 คือ HTTPS)',
    ja: 'ファイアウォールは外部から使えるポートを決めます。サービスが動作して待ち受けていても、ファイアウォールがそのポートを遮断していれば到達できません。`ufw status` で許可されたポートを一覧し、`sudo ufw allow 443` で1つ開きます（443はHTTPS）。',
    zh: '防火墙决定外部可以使用哪些端口。即使服务正在运行并监听，只要防火墙拦截了它的端口，外部仍然无法访问。`ufw status` 列出允许的端口，`sudo ufw allow 443` 开放一个端口（443 是 HTTPS）。',
  },
  'logs': {
    es: 'Los registros están en `/var/log`. `tail` muestra el final de un archivo y `grep` imprime solo las líneas que contienen una palabra. Buscar en los registros es la forma de detectar problemas como intentos fallidos repetidos de inicio de sesión.',
    de: 'Logs liegen in `/var/log`. `tail` zeigt das Ende einer Datei und `grep` gibt nur Zeilen aus, die ein Wort enthalten. Mit der Log-Suche erkennst du Probleme wie wiederholte fehlgeschlagene Anmeldungen.',
    la: 'Acta in `/var/log` habitant. `tail` finem tabulae ostendit et `grep` solas lineas quae verbum continent imprimit. Acta quaerere est quomodo vitia cernis, ut conatus ingressus irritos iteratos.',
    th: 'ล็อกอยู่ใน `/var/log` `tail` แสดงท้ายไฟล์ และ `grep` แสดงเฉพาะบรรทัดที่มีคำที่ต้องการ การค้นล็อกคือวิธีสังเกตปัญหา เช่น การล็อกอินล้มเหลวซ้ำๆ',
    ja: 'ログは `/var/log` にあります。`tail` はファイルの末尾を表示し、`grep` は単語を含む行だけを表示します。ログの検索は、繰り返されるログイン失敗などの問題を見つける方法です。',
    zh: '日志存放在 `/var/log`。`tail` 显示文件末尾，`grep` 只输出包含某个词的行。搜索日志是发现重复登录失败等问题的方法。',
  },
  'sc-ssh': {
    es: 'Un compañero informa que no puede conectarse a este servidor por SSH. Tú has iniciado sesión en la consola. Encuentra la causa y restablece el acceso.',
    de: 'Ein Kollege meldet, dass er sich nicht per SSH mit diesem Server verbinden kann. Du bist an der Konsole angemeldet. Finde die Ursache und stelle den Zugang wieder her.',
    la: 'Collega nuntiat se per SSH ad hunc servitorem coniungi non posse. Tu in consola ingressus es. Causam inveni et aditum restitue.',
    th: 'เพื่อนร่วมงานแจ้งว่าเชื่อมต่อเซิร์ฟเวอร์นี้ผ่าน SSH ไม่ได้ คุณล็อกอินอยู่ที่คอนโซล จงหาสาเหตุและคืนการเข้าถึง',
    ja: '同僚がこのサーバーにSSHで接続できないと報告しています。あなたはコンソールにログインしています。原因を見つけ、アクセスを復旧してください。',
    zh: '一位同事反馈无法通过 SSH 连接这台服务器。你已在控制台登录。请找出原因并恢复访问。',
  },
  'sc-net': {
    es: 'Este servidor no puede alcanzar nada fuera del edificio. Resuélvelo capa por capa: dirección, puerta de enlace y luego DNS. Puede haber más de un fallo.',
    de: 'Dieser Server erreicht nichts außerhalb des Gebäudes. Gehe Schicht für Schicht vor: Adresse, Gateway, dann DNS. Es kann mehr als einen Fehler geben.',
    la: 'Hic servitor nihil extra aedificium attingere potest. Stratum per stratum procede: inscriptio, porta, deinde DNS. Plus quam unum vitium esse potest.',
    th: 'เซิร์ฟเวอร์นี้เข้าถึงอะไรนอกอาคารไม่ได้เลย ให้ไล่ทีละชั้น: ที่อยู่ เกตเวย์ แล้วจึง DNS อาจมีข้อผิดพลาดมากกว่าหนึ่งอย่าง',
    ja: 'このサーバーは社外の何にも到達できません。アドレス、ゲートウェイ、DNSの順に、一層ずつ調べてください。障害は複数あるかもしれません。',
    zh: '这台服务器无法访问外部的任何内容。请逐层排查：地址、网关，然后是 DNS。可能不止一处故障。',
  },
  'sc-web': {
    es: 'El sitio web muestra un error de conexión, pero el servicio web dice estar en funcionamiento. El síntoma parece una caída, pero ¿es realmente el servicio el problema?',
    de: 'Die Website zeigt einen Verbindungsfehler, aber der Webdienst behauptet zu laufen. Das Symptom sieht nach einem Ausfall aus, doch liegt das Problem wirklich am Dienst?',
    la: 'Pagina interretialis errorem nexus ostendit, sed servitium dicit se currere. Symptoma defectum esse videtur, sed num vere servitium in culpa est?',
    th: 'เว็บไซต์แสดงข้อผิดพลาดการเชื่อมต่อ แต่บริการเว็บอ้างว่ากำลังทำงานอยู่ อาการดูเหมือนระบบล่ม แต่ปัญหาอยู่ที่บริการจริงหรือ?',
    ja: 'Webサイトは接続エラーを表示しますが、Webサービスは動作中と表示されます。症状は停止のように見えますが、本当にサービスが原因でしょうか？',
    zh: '网站显示连接错误，但 Web 服务声称正在运行。症状看起来像是服务中断，但问题真的出在服务上吗？',
  },
};

// Hints per language (same markers as above).
const all = x => ({ es: x, de: x, la: x, th: x, ja: x, zh: x });
const SVC = all('`sudo systemctl stop nginx`, `ss -tuln`, `sudo systemctl start nginx`');
const FW = all('`ufw status`, `sudo ufw allow 443`, `ufw status`');
const LOG = all('`grep Failed /var/log/auth.log`');
const H = {
  'where-am-i': { es: 'Escribe `pwd`, pulsa Intro y luego escribe `ls`.', de: 'Tippe `pwd`, drücke Enter und tippe dann `ls`.', la: 'Scribe `pwd`, preme Enter, deinde scribe `ls`.', th: 'พิมพ์ `pwd` กด Enter แล้วพิมพ์ `ls`', ja: '`pwd` と入力してEnterを押し、次に `ls` と入力します。', zh: '输入 `pwd`，按回车，然后输入 `ls`。' },
  'make-things': { es: '`mkdir lab` y luego `touch lab/notes.txt`', de: '`mkdir lab`, danach `touch lab/notes.txt`', la: '`mkdir lab`, deinde `touch lab/notes.txt`', th: '`mkdir lab` แล้ว `touch lab/notes.txt`', ja: '`mkdir lab`、続けて `touch lab/notes.txt`', zh: '`mkdir lab`，然后 `touch lab/notes.txt`' },
  'write-read': { es: '`echo "mi primera nota" &gt; ~/notes.txt` y luego `cat ~/notes.txt`', de: '`echo "meine erste Notiz" &gt; ~/notes.txt`, danach `cat ~/notes.txt`', la: '`echo "prima nota mea" &gt; ~/notes.txt`, deinde `cat ~/notes.txt`', th: '`echo "โน้ตแรกของฉัน" &gt; ~/notes.txt` แล้ว `cat ~/notes.txt`', ja: '`echo "最初のメモ" &gt; ~/notes.txt`、続けて `cat ~/notes.txt`', zh: '`echo "我的第一条笔记" &gt; ~/notes.txt`，然后 `cat ~/notes.txt`' },
  'permissions': { es: '`chmod 600 ~/secret.txt` y luego `ls -l ~`', de: '`chmod 600 ~/secret.txt`, danach `ls -l ~`', la: '`chmod 600 ~/secret.txt`, deinde `ls -l ~`', th: '`chmod 600 ~/secret.txt` แล้ว `ls -l ~`', ja: '`chmod 600 ~/secret.txt`、続けて `ls -l ~`', zh: '`chmod 600 ~/secret.txt`，然后 `ls -l ~`' },
  'net-basics': { es: 'La puerta de enlace es la dirección que aparece después de "default via".', de: 'Das Gateway ist die Adresse nach "default via".', la: 'Porta (gateway) est inscriptio post "default via".', th: 'เกตเวย์คือที่อยู่หลังคำว่า "default via"', ja: 'ゲートウェイは "default via" の後ろのアドレスです。', zh: '网关就是 "default via" 后面的地址。' },
  'ping-layers': { es: 'Tres comandos ping separados, empezando por el más cercano.', de: 'Drei einzelne ping-Befehle, der nächstgelegene zuerst.', la: 'Tria mandata ping separata, proximo primum.', th: 'ใช้คำสั่ง ping แยกกันสามคำสั่ง เริ่มจากที่ใกล้ที่สุดก่อน', ja: 'pingを3回に分けて実行します。最も近いものから順に。', zh: '分三次执行 ping，从最近的目标开始。' },
  'dns': { es: '`nslookup example.com` y luego `cat /etc/hosts`', de: '`nslookup example.com`, danach `cat /etc/hosts`', la: '`nslookup example.com`, deinde `cat /etc/hosts`', th: '`nslookup example.com` แล้ว `cat /etc/hosts`', ja: '`nslookup example.com`、続けて `cat /etc/hosts`', zh: '`nslookup example.com`，然后 `cat /etc/hosts`' },
  'services': SVC, 'firewall': FW, 'logs': LOG,
  'sc-ssh': { es: 'Empieza con `systemctl status ssh` y luego revisa qué puertos escuchan con `ss -tuln`.', de: 'Beginne mit `systemctl status ssh` und prüfe dann mit `ss -tuln`, welche Ports lauschen.', la: 'Incipe a `systemctl status ssh`, deinde per `ss -tuln` vide qui portus auscultent.', th: 'เริ่มจาก `systemctl status ssh` แล้วตรวจว่าพอร์ตใดกำลังรอรับการเชื่อมต่อด้วย `ss -tuln`', ja: 'まず `systemctl status ssh` を実行し、次に `ss -tuln` で待ち受け中のポートを確認します。', zh: '先运行 `systemctl status ssh`，再用 `ss -tuln` 查看正在监听的端口。' },
  'sc-net': { es: 'Haz ping a `192.168.1.1`, luego a `8.8.8.8` y después a un nombre. Revisa `ip route` y `cat /etc/resolv.conf`. Una ruta predeterminada se añade con: `sudo ip route add default via PUERTA`', de: 'Pinge `192.168.1.1`, dann `8.8.8.8`, dann einen Namen. Prüfe `ip route` und `cat /etc/resolv.conf`. Eine Standardroute fügst du hinzu mit: `sudo ip route add default via GATEWAY`', la: 'Pinga `192.168.1.1`, deinde `8.8.8.8`, deinde nomen. Inspice `ip route` et `cat /etc/resolv.conf`. Iter praefinitum additur per: `sudo ip route add default via PORTA`', th: 'ping `192.168.1.1` จากนั้น `8.8.8.8` แล้วจึงชื่อโดเมน ตรวจ `ip route` และ `cat /etc/resolv.conf` เพิ่มเส้นทางเริ่มต้นด้วย: `sudo ip route add default via เกตเวย์`', ja: '`192.168.1.1`、次に `8.8.8.8`、最後に名前へpingします。`ip route` と `cat /etc/resolv.conf` を確認してください。デフォルトルートの追加方法：`sudo ip route add default via ゲートウェイ`', zh: '依次 ping `192.168.1.1`、`8.8.8.8`，最后是域名。检查 `ip route` 和 `cat /etc/resolv.conf`。添加默认路由：`sudo ip route add default via 网关`' },
  'sc-web': { es: 'Compara `systemctl status nginx` con `ss -tuln`. Luego lee `/etc/nginx/nginx.conf`. Los cambios de configuración solo se aplican tras reiniciar. Para editar un archivo: `sudo sed -i \'s/viejo/nuevo/\' ARCHIVO`', de: 'Vergleiche `systemctl status nginx` mit `ss -tuln`. Lies dann `/etc/nginx/nginx.conf`. Konfigurationsänderungen wirken erst nach einem Neustart. Eine Datei bearbeitest du mit: `sudo sed -i \'s/alt/neu/\' DATEI`', la: 'Compara `systemctl status nginx` cum `ss -tuln`. Deinde lege `/etc/nginx/nginx.conf`. Mutationes configurationis post reinitium tantum valent. Ad tabulam mutandam: `sudo sed -i \'s/vetus/novum/\' TABULA`', th: 'เปรียบเทียบ `systemctl status nginx` กับ `ss -tuln` แล้วอ่าน `/etc/nginx/nginx.conf` การเปลี่ยนค่าตั้งค่าจะมีผลหลังรีสตาร์ตเท่านั้น วิธีแก้ไฟล์: `sudo sed -i \'s/เก่า/ใหม่/\' ไฟล์`', ja: '`systemctl status nginx` と `ss -tuln` を比較し、`/etc/nginx/nginx.conf` を読みます。設定の変更は再起動後にのみ反映されます。ファイル編集：`sudo sed -i \'s/旧/新/\' ファイル`', zh: '对比 `systemctl status nginx` 和 `ss -tuln`，再阅读 `/etc/nginx/nginx.conf`。配置更改只有在重启后才会生效。编辑文件：`sudo sed -i \'s/旧/新/\' 文件`' },
};
export const trb = (id, l) => B[id]?.[l] ?? null;
export const trh = (id, l) => H[id]?.[l] ?? null;
