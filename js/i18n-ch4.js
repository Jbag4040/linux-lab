/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 4 and exam translations (es, de, la, th, ja, zh). Merged by i18n.js and i18n-body.js.
export const T4 = {
 "c4-ps": {
  "es": [
   "¿Qué se está ejecutando?",
   "Ejecuta `ps` para ver tus propios procesos y luego `ps aux` para ver todos los procesos del sistema."
  ],
  "de": [
   "Was läuft gerade?",
   "Führe `ps` aus, um deine eigenen Prozesse zu sehen, und dann `ps aux`, um alle Prozesse des Systems zu sehen."
  ],
  "la": [
   "Quid nunc currit?",
   "Age `ps` ut tuos processus videas, deinde `ps aux` ut omnes systematis processus videas."
  ],
  "th": [
   "อะไรกำลังรันอยู่",
   "รัน `ps` เพื่อดูโพรเซสของคุณเอง แล้วรัน `ps aux` เพื่อดูโพรเซสทั้งหมดในระบบ"
  ],
  "ja": [
   "何が動いているか",
   "`ps` を実行して自分のプロセスを見て、次に `ps aux` を実行してシステム上のすべてのプロセスを見てください。"
  ],
  "zh": [
   "什么正在运行",
   "运行 `ps` 查看你自己的进程，然后运行 `ps aux` 查看系统上的所有进程。"
  ]
 },
 "c4-resources": {
  "es": [
   "Vigilar la salud de la máquina",
   "Ejecuta `uptime`, `free -h` y `top`, y fíjate en la carga y en el proceso más ocupado."
  ],
  "de": [
   "Den Zustand der Maschine beobachten",
   "Führe `uptime`, `free -h` und `top` aus und achte auf die Last und den beschäftigtsten Prozess."
  ],
  "la": [
   "Valetudinem machinae observare",
   "Age `uptime`, `free -h` et `top`, et onus ac processum occupatissimum attende."
  ],
  "th": [
   "เฝ้าดูสุขภาพของเครื่อง",
   "รัน `uptime`, `free -h` และ `top` แล้วดูค่าโหลดและโพรเซสที่ยุ่งที่สุด"
  ],
  "ja": [
   "マシンの健康状態を見守る",
   "`uptime`、`free -h`、`top` を実行し、負荷と最も忙しいプロセスを確認してください。"
  ],
  "zh": [
   "监视机器的健康状况",
   "运行 `uptime`、`free -h` 和 `top`，并留意负载和最忙的进程。"
  ]
 },
 "c4-disk": {
  "es": [
   "Espacio en disco",
   "Revisa el disco con `df -h` y luego mide el tamaño de tu carpeta de proyectos con `du -sh ~/projects`."
  ],
  "de": [
   "Plattenplatz",
   "Prüfe die Platte mit `df -h` und miss dann die Größe deines Projektordners mit `du -sh ~/projects`."
  ],
  "la": [
   "Spatium disci",
   "Disci statum inspice per `df -h`, deinde magnitudinem tui plicae proiectorum metire per `du -sh ~/projects`."
  ],
  "th": [
   "พื้นที่ดิสก์",
   "ตรวจดิสก์ด้วย `df -h` แล้ววัดขนาดโฟลเดอร์โปรเจกต์ของคุณด้วย `du -sh ~/projects`"
  ],
  "ja": [
   "ディスク容量",
   "`df -h` でディスクを確認し、次に `du -sh ~/projects` でプロジェクトフォルダのサイズを測ってください。"
  ],
  "zh": [
   "磁盘空间",
   "用 `df -h` 检查磁盘，然后用 `du -sh ~/projects` 测量你的项目文件夹的大小。"
  ]
 },
 "c4-find-proc": {
  "es": [
   "Encontrar un proceso",
   "Muestra solo los procesos de nginx con `ps aux | grep nginx` y luego imprime solo sus PID con `pgrep nginx`."
  ],
  "de": [
   "Einen Prozess finden",
   "Zeige nur die nginx-Prozesse mit `ps aux | grep nginx` und gib dann nur ihre PIDs mit `pgrep nginx` aus."
  ],
  "la": [
   "Processum invenire",
   "Ostende solos processus nginx per `ps aux | grep nginx`, deinde imprime solos eorum PID per `pgrep nginx`."
  ],
  "th": [
   "ค้นหาโพรเซส",
   "แสดงเฉพาะโพรเซสของ nginx ด้วย `ps aux | grep nginx` แล้วพิมพ์เฉพาะ PID ของมันด้วย `pgrep nginx`"
  ],
  "ja": [
   "プロセスを探す",
   "`ps aux | grep nginx` で nginx のプロセスだけを表示し、次に `pgrep nginx` でその PID だけを表示してください。"
  ],
  "zh": [
   "查找进程",
   "用 `ps aux | grep nginx` 只显示 nginx 的进程，然后用 `pgrep nginx` 只打印它们的 PID。"
  ]
 },
 "c4-kill": {
  "es": [
   "Terminar procesos",
   "Un ayudante llamado `sleep-worker` se está ejecutando. Encuentra su PID con `pgrep sleep-worker` y termínalo con `kill` seguido del PID."
  ],
  "de": [
   "Prozesse beenden",
   "Ein Helfer namens `sleep-worker` läuft. Finde seine PID mit `pgrep sleep-worker` und beende ihn mit `kill`, gefolgt von der PID."
  ],
  "la": [
   "Processus finire",
   "Adiutor nomine `sleep-worker` currit. Eius PID inveni per `pgrep sleep-worker`, deinde eum fini per `kill` et PID."
  ],
  "th": [
   "ยุติโพรเซส",
   "ตัวช่วยชื่อ `sleep-worker` กำลังรันอยู่ ค้นหา PID ด้วย `pgrep sleep-worker` แล้วยุติมันด้วย `kill` ตามด้วย PID"
  ],
  "ja": [
   "プロセスを終了する",
   "`sleep-worker` というヘルパーが動いています。`pgrep sleep-worker` でその PID を見つけ、`kill` に PID を続けて終了させてください。"
  ],
  "zh": [
   "终止进程",
   "一个名为 `sleep-worker` 的辅助程序正在运行。用 `pgrep sleep-worker` 找到它的 PID，然后用 `kill` 加上 PID 终止它。"
  ]
 },
 "c4-service": {
  "es": [
   "Servicios que arrancan con el sistema",
   "Comprueba `systemctl is-active nginx`, desactiva su arranque con el sistema usando `sudo systemctl disable nginx`, confirma con `systemctl is-enabled nginx` y vuelve a activarlo con `sudo systemctl enable nginx`."
  ],
  "de": [
   "Dienste, die beim Systemstart laufen",
   "Prüfe `systemctl is-active nginx`, schalte den Start beim Booten mit `sudo systemctl disable nginx` aus, bestätige mit `systemctl is-enabled nginx` und schalte ihn mit `sudo systemctl enable nginx` wieder ein."
  ],
  "la": [
   "Ministeria quae cum systemate incipiunt",
   "Inspice `systemctl is-active nginx`, initium in boot per `sudo systemctl disable nginx` extingue, confirma per `systemctl is-enabled nginx`, et rursus accende per `sudo systemctl enable nginx`."
  ],
  "th": [
   "บริการที่เริ่มพร้อมระบบ",
   "ตรวจ `systemctl is-active nginx` ปิดการเริ่มตอนบูตด้วย `sudo systemctl disable nginx` ยืนยันด้วย `systemctl is-enabled nginx` แล้วเปิดกลับด้วย `sudo systemctl enable nginx`"
  ],
  "ja": [
   "システムと一緒に起動するサービス",
   "`systemctl is-active nginx` を確認し、`sudo systemctl disable nginx` で起動時の開始をオフにし、`systemctl is-enabled nginx` で確かめ、`sudo systemctl enable nginx` で再びオンにしてください。"
  ],
  "zh": [
   "随系统启动的服务",
   "检查 `systemctl is-active nginx`，用 `sudo systemctl disable nginx` 关闭开机启动，用 `systemctl is-enabled nginx` 确认，然后用 `sudo systemctl enable nginx` 重新开启。"
  ]
 },
 "c4-journal": {
  "es": [
   "Leer los registros de servicios",
   "Lee las últimas 3 líneas del registro de nginx con `journalctl -u nginx -n 3` y luego el registro completo de ssh con `journalctl -u ssh`."
  ],
  "de": [
   "Dienstprotokolle lesen",
   "Lies die letzten 3 Zeilen des nginx-Protokolls mit `journalctl -u nginx -n 3` und dann das komplette ssh-Protokoll mit `journalctl -u ssh`."
  ],
  "la": [
   "Acta ministeriorum legere",
   "Lege ultimas 3 lineas actorum nginx per `journalctl -u nginx -n 3`, deinde acta ssh tota per `journalctl -u ssh`."
  ],
  "th": [
   "อ่านบันทึกของบริการ",
   "อ่าน 3 บรรทัดสุดท้ายของบันทึก nginx ด้วย `journalctl -u nginx -n 3` แล้วอ่านบันทึก ssh ทั้งหมดด้วย `journalctl -u ssh`"
  ],
  "ja": [
   "サービスのログを読む",
   "`journalctl -u nginx -n 3` で nginx のログの最後の 3 行を読み、次に `journalctl -u ssh` で ssh のログ全体を読んでください。"
  ],
  "zh": [
   "阅读服务日志",
   "用 `journalctl -u nginx -n 3` 读取 nginx 日志的最后 3 行，然后用 `journalctl -u ssh` 读取完整的 ssh 日志。"
  ]
 },
 "c4-cron": {
  "es": [
   "Programar tareas con cron",
   "Guarda la línea `0 2 * * * /usr/local/bin/backup.sh` en un archivo `~/mycron` con `echo`, instálala con `crontab ~/mycron` y compruébala con `crontab -l`."
  ],
  "de": [
   "Aufgaben mit cron planen",
   "Speichere die Zeile `0 2 * * * /usr/local/bin/backup.sh` mit `echo` in der Datei `~/mycron`, installiere sie mit `crontab ~/mycron` und prüfe sie mit `crontab -l`."
  ],
  "la": [
   "Opera cum cron disponere",
   "Serva lineam `0 2 * * * /usr/local/bin/backup.sh` in fasciculo `~/mycron` per `echo`, instrue eam per `crontab ~/mycron`, et proba per `crontab -l`."
  ],
  "th": [
   "ตั้งเวลางานด้วย cron",
   "บันทึกบรรทัด `0 2 * * * /usr/local/bin/backup.sh` ลงในไฟล์ `~/mycron` ด้วย `echo` ติดตั้งด้วย `crontab ~/mycron` แล้วตรวจด้วย `crontab -l`"
  ],
  "ja": [
   "cron でタスクをスケジュールする",
   "`echo` で `0 2 * * * /usr/local/bin/backup.sh` の行をファイル `~/mycron` に保存し、`crontab ~/mycron` でインストールして、`crontab -l` で確認してください。"
  ],
  "zh": [
   "用 cron 安排任务",
   "用 `echo` 把 `0 2 * * * /usr/local/bin/backup.sh` 这一行保存到文件 `~/mycron`，用 `crontab ~/mycron` 安装它，再用 `crontab -l` 检查。"
  ]
 },
 "c4-sc-runaway": {
  "es": [
   "Escenario 1: El proceso desbocado",
   "Encuentra el proceso que se está comiendo el procesador y termínalo, manteniendo todo lo demás en marcha. Puede que no obedezca una petición educada."
  ],
  "de": [
   "Szenario 1: Der außer Kontrolle geratene Prozess",
   "Finde den Prozess, der den Prozessor auffrisst, und beende ihn, während alles andere weiterläuft. Er gehorcht vielleicht keiner höflichen Bitte."
  ],
  "la": [
   "Casus 1: Processus effrenatus",
   "Inveni processum qui processorem vorat et fini eum, reliqua omnia vivere sinens. Fortasse rogationi comi non parebit."
  ],
  "th": [
   "สถานการณ์ที่ 1: โพรเซสที่ควบคุมไม่ได้",
   "ค้นหาโพรเซสที่กินโปรเซสเซอร์และยุติมัน โดยให้ทุกอย่างอื่นยังรันอยู่ มันอาจไม่ยอมทำตามคำขอสุภาพ"
  ],
  "ja": [
   "シナリオ 1: 暴走するプロセス",
   "プロセッサを食っているプロセスを見つけて終了させ、それ以外はすべて動かし続けてください。丁寧な要求には従わないかもしれません。"
  ],
  "zh": [
   "场景 1：失控的进程",
   "找到正在吃掉处理器的进程并终止它，同时让其他一切继续运行。它可能不听礼貌的请求。"
  ]
 },
 "c4-sc-disk": {
  "es": [
   "Escenario 2: El disco está lleno",
   "Descubre qué llena el disco con `df -h` y `du -sh /var/log/*`, borra solo el archivo enorme, comprueba que el uso sea inferior al 80 por ciento y vuelve a iniciar nginx."
  ],
  "de": [
   "Szenario 2: Die Platte ist voll",
   "Finde mit `df -h` und `du -sh /var/log/*` heraus, was die Platte füllt, lösche nur die riesige Datei, prüfe, dass die Belegung unter 80 Prozent liegt, und starte nginx wieder."
  ],
  "la": [
   "Casus 2: Discus plenus est",
   "Inveni quid discum impleat per `df -h` et `du -sh /var/log/*`, dele solum fasciculum ingentem, proba usum minorem esse quam octoginta centesimae, et nginx iterum incipe."
  ],
  "th": [
   "สถานการณ์ที่ 2: ดิสก์เต็ม",
   "ค้นหาว่าอะไรทำให้ดิสก์เต็มด้วย `df -h` และ `du -sh /var/log/*` ลบเฉพาะไฟล์ขนาดมหึมา ตรวจว่าการใช้งานต่ำกว่า 80 เปอร์เซ็นต์ และเริ่ม nginx อีกครั้ง"
  ],
  "ja": [
   "シナリオ 2: ディスクが満杯",
   "`df -h` と `du -sh /var/log/*` で何がディスクを埋めているかを調べ、巨大なファイルだけを削除し、使用率が 80 パーセント未満であることを確認して、nginx をもう一度起動してください。"
  ],
  "zh": [
   "场景 2：磁盘满了",
   "用 `df -h` 和 `du -sh /var/log/*` 找出是什么填满了磁盘，只删除那个巨大的文件，确认使用率低于 80%，然后再次启动 nginx。"
  ]
 },
 "c4-sc-rogue": {
  "es": [
   "Escenario 3: El puerto ocupado",
   "Haz que `curl localhost` vuelva a devolver la página de bienvenida y asegúrate de que nginx también arranque con el sistema. No detengas el servicio ssh."
  ],
  "de": [
   "Szenario 3: Der belegte Port",
   "Sorge dafür, dass `curl localhost` wieder die Willkommensseite liefert, und stelle sicher, dass nginx auch beim Systemstart läuft. Stoppe den ssh-Dienst nicht."
  ],
  "la": [
   "Casus 3: Porta occupata",
   "Effice ut `curl localhost` iterum paginam salutationis reddat, et cura ut nginx etiam cum systemate incipiat. Ministerium ssh ne siste."
  ],
  "th": [
   "สถานการณ์ที่ 3: พอร์ตที่ถูกยึด",
   "ทำให้ `curl localhost` ส่งหน้าต้อนรับกลับมาอีกครั้ง และตรวจให้แน่ใจว่า nginx จะเริ่มตอนบูตด้วย อย่าหยุดบริการ ssh"
  ],
  "ja": [
   "シナリオ 3: ふさがれたポート",
   "`curl localhost` が再びウェルカムページを返すようにし、nginx がシステム起動時にも始まるようにしてください。ssh サービスは止めないでください。"
  ],
  "zh": [
   "场景 3：被占用的端口",
   "让 `curl localhost` 再次返回欢迎页面，并确保 nginx 也会随系统启动。不要停止 ssh 服务。"
  ]
 },
 "exam-4": {
  "es": [
   "Cuestionario: Procesos y recursos",
   ""
  ],
  "de": [
   "Quiz: Prozesse und Ressourcen",
   ""
  ],
  "la": [
   "Quaestiuncula: Processus et opes",
   ""
  ],
  "th": [
   "แบบทดสอบ: โพรเซสและทรัพยากร",
   ""
  ],
  "ja": [
   "クイズ：プロセスとリソース",
   ""
  ],
  "zh": [
   "测验：进程与资源",
   ""
  ]
 }
};
export const B4 = {
 "c4-ps": {
  "es": "Todo programa que se ejecuta en una máquina Linux se llama proceso, y cada proceso tiene un número llamado identificador de proceso, o PID. El comando `ps` muestra solo los procesos iniciados desde tu propia terminal, que normalmente es solo tu shell. Para ver todo lo que hay en el sistema, ejecuta `ps aux`, donde las letras piden todos los usuarios, con sus nombres, y los procesos que no tienen terminal. Cada línea indica el propietario del proceso, su PID, cuánto tiempo de procesador y memoria usa y el comando que lo inició. El proceso número 1 es el primero que arranca el sistema, y todos los demás descienden de él. Algunos procesos pertenecen a root, otros a cuentas de servicio como `www-data` y otros a ti, y esto te dice de un vistazo quién es responsable de qué. Leer esta lista es el primer paso para descubrir por qué un servidor va lento o se comporta de forma extraña.",
  "de": "Jedes Programm, das auf einem Linux-Rechner läuft, heißt Prozess, und jeder Prozess hat eine Nummer, die Prozess-ID oder PID. Der Befehl `ps` zeigt nur die Prozesse, die von deinem eigenen Terminal gestartet wurden, meist also nur deine Shell. Um alles im System zu sehen, führst du `ps aux` aus, wobei die Buchstaben alle Benutzer samt Namen und auch Prozesse ohne Terminal anfordern. Jede Zeile nennt den Besitzer des Prozesses, seine PID, wie viel Prozessorzeit und Speicher er nutzt und den Befehl, der ihn gestartet hat. Prozess Nummer 1 ist der erste, den das System startet, und alle anderen stammen von ihm ab. Manche Prozesse gehören root, manche Dienstkonten wie `www-data` und manche dir, und so erkennst du auf einen Blick, wer wofür verantwortlich ist. Diese Liste zu lesen ist der erste Schritt, wenn du herausfinden willst, warum ein Server langsam wirkt oder sich seltsam verhält.",
  "la": "Omne programma quod in machina Linux currit processus vocatur, et unusquisque processus numerum habet qui identificator processus, id est PID, appellatur. Imperium `ps` eos tantum processus ostendit qui ex tuo termino incepti sunt, qui plerumque est sola tua testa. Ut omnia in systemate videas, age `ps aux`, ubi litterae omnes usores cum nominibus suis et processus sine termino petunt. Quaeque linea dominum processus, eius PID, quantum temporis processoris et memoriae adhibeat, et imperium quod eum incepit enumerat. Processus numero 1 primus est quem systema incipit, et omnes alii ab eo descendunt. Quidam processus ad root pertinent, quidam ad rationes ministeriales ut `www-data`, quidam ad te, et hoc uno aspectu docet quis cuiusque rei responsalis sit. Hunc indicem legere primus gradus est ad cognoscendum cur servator tardus videatur aut mirabiliter se gerat.",
  "th": "ทุกโปรแกรมที่กำลังทำงานบนเครื่อง Linux เรียกว่าโพรเซส และแต่ละโพรเซสมีหมายเลขที่เรียกว่ารหัสโพรเซสหรือ PID คำสั่ง `ps` แสดงเฉพาะโพรเซสที่เริ่มจากเทอร์มินัลของคุณเอง ซึ่งโดยปกติมีแค่เชลล์ของคุณ หากต้องการดูทุกอย่างในระบบ ให้รัน `ps aux` โดยตัวอักษรเหล่านี้ขอให้แสดงผู้ใช้ทั้งหมดพร้อมชื่อ และโพรเซสที่ไม่มีเทอร์มินัลด้วย แต่ละบรรทัดระบุเจ้าของโพรเซส PID ปริมาณเวลาประมวลผลและหน่วยความจำที่ใช้ และคำสั่งที่เริ่มมัน โพรเซสหมายเลข 1 เป็นโพรเซสแรกที่ระบบเริ่ม และโพรเซสอื่นทั้งหมดสืบทอดมาจากมัน บางโพรเซสเป็นของ root บางโพรเซสเป็นของบัญชีบริการ เช่น `www-data` และบางโพรเซสเป็นของคุณ ซึ่งบอกให้รู้ได้ทันทีว่าใครรับผิดชอบอะไร การอ่านรายการนี้เป็นขั้นแรกในการค้นหาสาเหตุที่เซิร์ฟเวอร์ช้าหรือทำงานแปลก ๆ",
  "ja": "Linux マシンで動いているプログラムはすべてプロセスと呼ばれ、各プロセスにはプロセス ID、略して PID という番号があります。`ps` コマンドは自分のターミナルから起動したプロセスだけを表示し、通常はシェルだけです。システム上のすべてを見るには `ps aux` を実行します。この文字は、名前付きのすべてのユーザーと、端末を持たないプロセスも表示するよう求めます。各行には、プロセスの所有者、PID、使っているプロセッサ時間とメモリ、起動したコマンドが並びます。プロセス番号 1 はシステムが最初に起動するもので、他のすべてのプロセスはそこから派生します。root のものもあれば、`www-data` のようなサービスアカウントのものも、あなた自身のものもあり、誰が何に責任を持つかが一目でわかります。この一覧を読むことは、サーバーが遅い理由や挙動がおかしい理由を探る第一歩です。",
  "zh": "Linux 机器上运行的每个程序都叫进程，每个进程都有一个编号，称为进程 ID，简称 PID。命令 `ps` 只显示从你自己的终端启动的进程，通常只有你的 shell。要查看系统上的一切，请运行 `ps aux`，其中的字母表示显示所有带名称的用户，以及没有终端的进程。每一行列出进程的所有者、PID、占用的处理器时间和内存，以及启动它的命令。1 号进程是系统启动的第一个进程，其他所有进程都由它派生。有些进程属于 root，有些属于 `www-data` 这样的服务账户，有些属于你，一眼就能看出谁负责什么。读懂这份列表，是查明服务器为什么变慢或行为异常的第一步。"
 },
 "c4-resources": {
  "es": "Un servidor tiene una cantidad limitada de tiempo de procesador, memoria y espacio en disco, y un buen administrador los revisa con regularidad. El comando `uptime` muestra cuánto tiempo lleva encendida la máquina y tres promedios de carga, que indican lo ocupado que estuvo el procesador en el último 1, 5 y 15 minutos. Como regla aproximada, una carga inferior al número de núcleos del procesador es saludable. El comando `free -h` muestra la memoria en unidades legibles como megabytes y gigabytes, con la cantidad total, usada y libre. El comando `top` muestra una lista en vivo de procesos ordenada por cuánto procesador usan, así que el programa más ocupado siempre queda arriba. En una terminal real `top` se sigue actualizando hasta que pulsas `q`, mientras que en este laboratorio muestra una sola instantánea. Juntas, estas tres herramientas responden a la primera pregunta de todo problema de rendimiento: qué está usando los recursos.",
  "de": "Ein Server hat nur begrenzte Prozessorzeit, begrenzten Speicher und begrenzten Plattenplatz, und ein guter Administrator prüft sie regelmäßig. Der Befehl `uptime` zeigt, wie lange die Maschine schon läuft, und drei Lastdurchschnitte, die angeben, wie ausgelastet der Prozessor in der letzten 1, 5 und 15 Minuten war. Als grobe Regel ist eine Last unterhalb der Anzahl der Prozessorkerne gesund. Der Befehl `free -h` zeigt den Speicher in lesbaren Einheiten wie Megabyte und Gigabyte, mit Gesamtmenge, belegtem und freiem Anteil. Der Befehl `top` zeigt eine Live-Liste der Prozesse, sortiert danach, wie viel Prozessor sie nutzen, sodass das beschäftigteste Programm immer oben steht. In einem echten Terminal aktualisiert sich `top`, bis du `q` drückst, während es in diesem Labor nur eine einzelne Momentaufnahme zeigt. Zusammen beantworten diese drei Werkzeuge die erste Frage bei jedem Leistungsproblem: Was verbraucht die Ressourcen?",
  "la": "Servator tempus processoris, memoriam et spatium disci finitum habet, et bonus administrator ea saepe inspicit. Imperium `uptime` ostendit quamdiu machina currat et tres medias onerum, quae indicant quam occupatus processor fuerit proximis 1, 5 et 15 minutis. Ut regula rudis, onus minus quam numerus nucleorum processoris salubre est. Imperium `free -h` memoriam in unitatibus legibilibus ut megabytis et gigabytis ostendit, cum summa, usa et libera. Imperium `top` indicem processuum vivum ostendit, ordinatum secundum quantum processoris adhibeant, ita ut programma occupatissimum semper summum sit. In vero termino `top` se renovat donec `q` premis, in hoc autem laboratorio unam tantum imaginem praebet. Haec tria instrumenta simul primam quaestionem cuiusque difficultatis efficaciae solvunt: quid opes consumit?",
  "th": "เซิร์ฟเวอร์มีเวลาประมวลผล หน่วยความจำ และพื้นที่ดิสก์อย่างจำกัด และผู้ดูแลที่ดีจะตรวจสอบสิ่งเหล่านี้อย่างสม่ำเสมอ คำสั่ง `uptime` แสดงว่าเครื่องเปิดมานานเท่าใดและค่าเฉลี่ยโหลดสามค่า ซึ่งบอกว่าโปรเซสเซอร์ยุ่งแค่ไหนใน 1 5 และ 15 นาทีที่ผ่านมา ตามกฎคร่าว ๆ โหลดที่ต่ำกว่าจำนวนแกนของโปรเซสเซอร์ถือว่าปกติดี คำสั่ง `free -h` แสดงหน่วยความจำในหน่วยที่อ่านง่าย เช่น เมกะไบต์และกิกะไบต์ พร้อมปริมาณทั้งหมด ที่ใช้ไป และที่ว่าง คำสั่ง `top` แสดงรายการโพรเซสสดที่เรียงตามปริมาณโปรเซสเซอร์ที่ใช้ ทำให้โปรแกรมที่ยุ่งที่สุดอยู่บนสุดเสมอ ในเทอร์มินัลจริง `top` จะอัปเดตต่อเนื่องจนกว่าคุณจะกด `q` แต่ในห้องทดลองนี้จะแสดงภาพรวมครั้งเดียว เครื่องมือทั้งสามนี้ร่วมกันตอบคำถามแรกของทุกปัญหาด้านประสิทธิภาพ คือสิ่งใดกำลังใช้ทรัพยากร",
  "ja": "サーバーのプロセッサ時間、メモリ、ディスク容量には限りがあり、優れた管理者はそれらを定期的に確認します。`uptime` コマンドはマシンが起動してからの時間と、直近の 1 分、5 分、15 分のプロセッサの忙しさを示す 3 つの平均負荷を表示します。大まかな目安として、負荷がプロセッサのコア数を下回っていれば健全です。`free -h` コマンドはメモリをメガバイトやギガバイトのような読みやすい単位で表示し、合計、使用中、空きを示します。`top` コマンドはプロセッサの使用量順に並んだライブのプロセス一覧を表示するので、最も忙しいプログラムが常に一番上に来ます。実際のターミナルでは `q` を押すまで `top` は更新され続けますが、このラボでは一度のスナップショットだけを表示します。この 3 つのツールを合わせると、あらゆる性能問題の最初の疑問、つまり何がリソースを使っているのかに答えられます。",
  "zh": "服务器的处理器时间、内存和磁盘空间都是有限的，优秀的管理员会定期检查它们。命令 `uptime` 显示机器已运行多久，以及三个平均负载值，它们表示处理器在最近 1 分钟、5 分钟和 15 分钟内有多忙。粗略的经验是，负载低于处理器核心数就算健康。命令 `free -h` 以兆字节、千兆字节等易读单位显示内存的总量、已用和空闲。命令 `top` 显示按处理器占用排序的实时进程列表，所以最忙的程序总在最上面。在真实终端中，`top` 会持续刷新直到你按下 `q`，而在这个实验室里只显示一次快照。这三个工具合在一起，回答了每个性能问题的第一个疑问：是什么在消耗资源。"
 },
 "c4-disk": {
  "es": "Un disco lleno es una de las causas más comunes de caídas de servidores, porque los programas ya no pueden escribir registros, bases de datos ni archivos temporales. El comando `df -h` muestra cada sistema de archivos con su tamaño, cuánto está usado, cuánto está libre y el porcentaje usado. La letra `h` significa legible para humanos, así que ves gigabytes en lugar de números largos. Cuando el disco se está llenando, la siguiente pregunta es qué carpeta es la responsable, y `du` la responde. El comando `du -sh /var/log` imprime el tamaño total de una carpeta, donde `-s` significa un único resumen y `-h` de nuevo significa tamaños legibles. Con un comodín, `du -sh /var/log/*` da una línea por elemento, así que el más grande destaca de inmediato. Los umbrales de alerta suelen fijarse en torno al 80 por ciento, porque limpiar es mucho más fácil antes de que el disco esté completamente lleno.",
  "de": "Eine volle Platte ist eine der häufigsten Ursachen für Serverausfälle, weil Programme dann keine Protokolle, Datenbanken oder temporären Dateien mehr schreiben können. Der Befehl `df -h` zeigt jedes Dateisystem mit seiner Größe, dem belegten und freien Platz und dem Prozentsatz der Belegung. Der Buchstabe `h` steht für menschenlesbar, du siehst also Gigabyte statt langer Zahlen. Wenn sich die Platte füllt, lautet die nächste Frage, welcher Ordner dafür verantwortlich ist, und `du` beantwortet sie. Der Befehl `du -sh /var/log` gibt die Gesamtgröße eines Ordners aus, wobei `-s` eine einzelne Zusammenfassung bedeutet und `-h` wieder lesbare Größen. Mit einem Platzhalter liefert `du -sh /var/log/*` eine Zeile pro Eintrag, sodass der größte sofort auffällt. Warnschwellen liegen meist bei etwa 80 Prozent, denn Aufräumen ist viel einfacher, bevor die Platte ganz voll ist.",
  "la": "Discus plenus una ex causis frequentissimis est cur servatores cadant, quia programmata iam acta, bases datorum aut fasciculos temporarios scribere non possunt. Imperium `df -h` omne systema fasciculorum ostendit cum magnitudine, usu, spatio libero et centesima usus. Littera `h` significat legibile hominibus, itaque gigabyta vides pro longis numeris. Cum discus impletur, proxima quaestio est quae plica responsalis sit, et `du` eam solvit. Imperium `du -sh /var/log` totam magnitudinem plicae imprimit, ubi `-s` unam summam significat et `-h` iterum magnitudines legibiles. Cum asterisco, `du -sh /var/log/*` unam lineam pro quoque elemento praebet, ita ut maximum statim eminet. Limina monitionis fere circa octoginta centesimas ponuntur, quia purgare multo facilius est antequam discus omnino plenus est.",
  "th": "ดิสก์เต็มเป็นสาเหตุที่พบบ่อยที่สุดอย่างหนึ่งที่ทำให้เซิร์ฟเวอร์ล่ม เพราะโปรแกรมไม่สามารถเขียนบันทึก ฐานข้อมูล หรือไฟล์ชั่วคราวได้อีก คำสั่ง `df -h` แสดงระบบไฟล์ทุกตัวพร้อมขนาด พื้นที่ที่ใช้ไป พื้นที่ว่าง และเปอร์เซ็นต์ที่ใช้ ตัวอักษร `h` หมายถึงอ่านง่ายสำหรับมนุษย์ คุณจึงเห็นเป็นกิกะไบต์แทนตัวเลขยาว ๆ เมื่อดิสก์ใกล้เต็ม คำถามถัดไปคือโฟลเดอร์ไหนเป็นต้นเหตุ และ `du` ตอบคำถามนี้ได้ คำสั่ง `du -sh /var/log` พิมพ์ขนาดรวมของโฟลเดอร์ โดย `-s` หมายถึงสรุปเพียงค่าเดียว และ `-h` หมายถึงขนาดที่อ่านง่ายอีกครั้ง เมื่อใช้ตัวแทน `du -sh /var/log/*` จะให้หนึ่งบรรทัดต่อหนึ่งรายการ ทำให้รายการที่ใหญ่ที่สุดเด่นขึ้นมาทันที เกณฑ์เตือนมักตั้งไว้ราว 80 เปอร์เซ็นต์ เพราะการทำความสะอาดง่ายกว่ามากก่อนที่ดิสก์จะเต็มสนิท",
  "ja": "ディスクが満杯になることはサーバー障害の最も一般的な原因の一つで、プログラムがログやデータベースや一時ファイルを書き込めなくなります。`df -h` コマンドはすべてのファイルシステムについて、サイズ、使用量、空き容量、使用率を表示します。`h` は人間が読みやすいという意味で、長い数字の代わりにギガバイトで表示されます。ディスクが埋まってきたら、次の疑問はどのフォルダが原因かで、それに答えるのが `du` です。`du -sh /var/log` コマンドはフォルダの合計サイズを表示し、`-s` は要約を 1 つだけ、`-h` は再び読みやすいサイズを意味します。ワイルドカードを使った `du -sh /var/log/*` は項目ごとに 1 行を出すので、最大のものがすぐ目立ちます。警告のしきい値はたいてい 80 パーセント前後に設定されます。ディスクが完全に埋まる前のほうが、片付けははるかに簡単だからです。",
  "zh": "磁盘写满是服务器宕机最常见的原因之一，因为程序再也无法写入日志、数据库或临时文件。命令 `df -h` 显示每个文件系统的大小、已用空间、剩余空间和使用百分比。字母 `h` 表示便于人阅读，所以你看到的是千兆字节而不是冗长的数字。当磁盘快满时，下一个问题是哪个文件夹造成的，而 `du` 能回答它。命令 `du -sh /var/log` 打印文件夹的总大小，其中 `-s` 表示只给出一个汇总，`-h` 同样表示易读的大小。配合通配符，`du -sh /var/log/*` 每项给出一行，最大的一项立刻就显眼了。警告阈值通常设在 80% 左右，因为在磁盘完全写满之前清理要容易得多。"
 },
 "c4-find-proc": {
  "es": "En un servidor ocupado `ps aux` imprime decenas de líneas, así que rara vez lo lees de arriba abajo. En cambio lo filtras con las tuberías que aprendiste en el Capítulo 2, por ejemplo `ps aux | grep nginx` para mostrar solo las líneas que mencionan nginx. Esto funciona porque cada línea de proceso contiene el comando completo, así que se puede buscar cualquier palabra de él. Cuando solo necesitas los números, `pgrep nginx` imprime únicamente los PID de los procesos coincidentes, uno por línea. Combinado con `wc -l`, como en `pgrep nginx | wc -l`, también cuenta cuántas copias se están ejecutando. Un servidor web normalmente ejecuta un proceso maestro más uno o varios trabajadores, así que ver varias líneas no es señal de problemas. Anota siempre el PID del proceso que te interesa, porque ese número es lo que usas para controlarlo.",
  "de": "Auf einem ausgelasteten Server gibt `ps aux` Dutzende Zeilen aus, deshalb liest du es selten von oben bis unten. Stattdessen filterst du es mit den Pipes aus Kapitel 2, zum Beispiel `ps aux | grep nginx`, um nur die Zeilen zu zeigen, die nginx erwähnen. Das funktioniert, weil jede Prozesszeile den vollständigen Befehl enthält und sich daher jedes Wort darin suchen lässt. Wenn du nur die Nummern brauchst, gibt `pgrep nginx` ausschließlich die PIDs der passenden Prozesse aus, eine pro Zeile. Zusammen mit `wc -l`, wie in `pgrep nginx | wc -l`, zählt es auch, wie viele Kopien laufen. Ein Webserver führt normalerweise einen Hauptprozess und einen oder mehrere Arbeiter aus, mehrere Zeilen sind also kein Zeichen für Probleme. Notiere dir immer die PID des Prozesses, der dich interessiert, denn mit dieser Nummer steuerst du ihn.",
  "la": "In servatore occupato `ps aux` multas lineas imprimit, itaque raro a summo ad imum legitur. Potius eum per fistulas quas in Capite 2 didicisti colas, exempli gratia `ps aux | grep nginx`, ut solas lineas ostendas quae nginx nominant. Hoc valet quia quaeque linea processus imperium totum continet, ergo quodvis verbum in eo quaeri potest. Cum solos numeros desideras, `pgrep nginx` tantum PID processuum congruentium imprimit, unum per lineam. Cum `wc -l` coniunctum, ut in `pgrep nginx | wc -l`, etiam numerat quot exempla currant. Servator interretialis plerumque unum processum principem et unum aut plures operarios agit, itaque multae lineae signum difficultatis non sunt. PID processus qui te tangit semper nota, nam illo numero eum regis.",
  "th": "บนเซิร์ฟเวอร์ที่ยุ่ง `ps aux` พิมพ์ออกมาหลายสิบบรรทัด คุณจึงไม่ค่อยอ่านมันตั้งแต่ต้นจนจบ แต่คุณจะกรองมันด้วยไปป์ที่เรียนในบทที่ 2 เช่น `ps aux | grep nginx` เพื่อแสดงเฉพาะบรรทัดที่กล่าวถึง nginx วิธีนี้ใช้ได้เพราะทุกบรรทัดของโพรเซสมีคำสั่งเต็ม จึงค้นหาคำใดก็ได้ในนั้น เมื่อคุณต้องการแค่ตัวเลข `pgrep nginx` จะพิมพ์เฉพาะ PID ของโพรเซสที่ตรงกัน บรรทัดละหนึ่งตัว เมื่อใช้ร่วมกับ `wc -l` เช่น `pgrep nginx | wc -l` ก็นับได้ด้วยว่ามีกี่ชุดที่กำลังรัน เว็บเซิร์ฟเวอร์ปกติรันโพรเซสหลักหนึ่งตัวและตัวทำงานหนึ่งตัวขึ้นไป การเห็นหลายบรรทัดจึงไม่ใช่สัญญาณของปัญหา จดบันทึก PID ของโพรเซสที่คุณสนใจไว้เสมอ เพราะตัวเลขนั้นคือสิ่งที่ใช้ควบคุมมัน",
  "ja": "忙しいサーバーでは `ps aux` が何十行も出力するので、上から下まで読むことはめったにありません。代わりに第 2 章で学んだパイプで絞り込み、たとえば `ps aux | grep nginx` で nginx に触れている行だけを表示します。各プロセスの行にはコマンド全体が含まれているので、その中のどの語でも検索できます。番号だけが必要なときは、`pgrep nginx` が一致したプロセスの PID だけを 1 行に 1 つずつ表示します。`pgrep nginx | wc -l` のように `wc -l` と組み合わせれば、いくつ動いているかも数えられます。ウェブサーバーは通常、1 つのマスタープロセスと 1 つ以上のワーカーを動かすので、複数の行があっても問題とは限りません。気になるプロセスの PID は必ず控えておきましょう。その番号で制御するからです。",
  "zh": "在繁忙的服务器上，`ps aux` 会打印几十行，所以你很少从头读到尾。相反，你用第 2 章学到的管道来过滤它，例如 `ps aux | grep nginx`，只显示提到 nginx 的行。这样可行，是因为每个进程行都包含完整的命令，所以其中的任何词都可以搜索。当你只需要数字时，`pgrep nginx` 只打印匹配进程的 PID，每行一个。与 `wc -l` 结合，如 `pgrep nginx | wc -l`，还能数出有多少个副本在运行。网络服务器通常运行一个主进程加一个或多个工作进程，所以看到多行并不意味着有问题。务必记下你关心的进程的 PID，因为你要用这个编号来控制它。"
 },
 "c4-kill": {
  "es": "A veces un programa se cuelga o se comporta mal y necesitas detenerlo. El comando `kill` no mata literalmente, sino que envía una señal al proceso cuyo PID indicas. La señal por defecto, llamada TERM, pide al programa que se cierre con educación, para que pueda guardar sus datos y limpiar. Si el programa ignora esa petición, `kill -9` envía la señal KILL, que el sistema impone de inmediato y que el programa no puede rechazar. Usa primero la señal educada, porque una muerte forzada puede dejar archivos temporales o datos a medio escribir. El comando `pkill name` funciona como `kill` pero busca el proceso por nombre en lugar de por número, lo cual es cómodo y también más arriesgado. Solo puedes detener tus propios procesos, y para los de root necesitas `sudo`, en línea con lo que aprendiste sobre permisos.",
  "de": "Manchmal hängt ein Programm oder verhält sich falsch, und du musst es stoppen. Der Befehl `kill` tötet nicht wörtlich, sondern sendet ein Signal an den Prozess mit der angegebenen PID. Das Standardsignal TERM bittet das Programm höflich, sich zu beenden, damit es seine Daten speichern und aufräumen kann. Ignoriert das Programm die Bitte, sendet `kill -9` das Signal KILL, das das System sofort durchsetzt und das das Programm nicht ablehnen kann. Nutze zuerst das höfliche Signal, denn ein erzwungenes Ende kann temporäre Dateien oder halb geschriebene Daten hinterlassen. Der Befehl `pkill name` funktioniert wie `kill`, sucht den Prozess aber nach Namen statt nach Nummer, was bequem und zugleich riskanter ist. Du kannst nur deine eigenen Prozesse stoppen, und für Prozesse von root brauchst du `sudo`, passend zu dem, was du über Berechtigungen gelernt hast.",
  "la": "Interdum programma haeret aut male se gerit, et eum sistere debes. Imperium `kill` ad litteram non necat, sed signum mittit ad processum cuius PID dedisti. Signum ordinarium, quod TERM vocatur, programma comiter rogat ut se claudat, ut data servare et purgare possit. Si programma illam rogationem neglegit, `kill -9` signum KILL mittit, quod systema statim exsequitur et programma recusare non potest. Prius signo comi utere, quia mors coacta fasciculos temporarios aut data semiscripta relinquere potest. Imperium `pkill name` ut `kill` agit sed processum nomine non numero quaerit, quod commodum est et etiam periculosius. Tuos tantum processus sistere potes, et pro processibus root `sudo` opus est, congruenter iis quae de permissionibus didicisti.",
  "th": "บางครั้งโปรแกรมค้างหรือทำงานผิดปกติ และคุณต้องหยุดมัน คำสั่ง `kill` ไม่ได้ฆ่าตามตัวอักษร แต่ส่งสัญญาณไปยังโพรเซสที่มี PID ที่คุณระบุ สัญญาณเริ่มต้นที่เรียกว่า TERM ขอให้โปรแกรมปิดตัวเองอย่างสุภาพ เพื่อให้มันบันทึกข้อมูลและจัดการให้เรียบร้อยได้ หากโปรแกรมเพิกเฉยต่อคำขอนั้น `kill -9` จะส่งสัญญาณ KILL ซึ่งระบบบังคับใช้ทันทีและโปรแกรมปฏิเสธไม่ได้ ใช้สัญญาณสุภาพก่อนเสมอ เพราะการบังคับปิดอาจทิ้งไฟล์ชั่วคราวหรือข้อมูลที่เขียนค้างไว้ คำสั่ง `pkill name` ทำงานเหมือน `kill` แต่ค้นหาโพรเซสตามชื่อแทนหมายเลข ซึ่งสะดวกแต่เสี่ยงกว่า คุณหยุดได้เฉพาะโพรเซสของตัวเอง และสำหรับโพรเซสของ root ต้องใช้ `sudo` ซึ่งสอดคล้องกับที่เรียนเรื่องสิทธิ์",
  "ja": "プログラムがフリーズしたり誤動作したりして、止める必要が出ることがあります。`kill` コマンドは文字どおり殺すのではなく、指定した PID のプロセスにシグナルを送ります。既定のシグナルである TERM は、プログラムに丁寧に終了を求め、データの保存と後片付けをさせます。プログラムがその要求を無視する場合、`kill -9` は KILL シグナルを送り、システムが即座に強制し、プログラムは拒否できません。まず丁寧なシグナルを使いましょう、強制終了は一時ファイルや書きかけのデータを残すことがあるからです。`pkill name` コマンドは `kill` と同じように動きますが、番号ではなく名前でプロセスを探すので、便利である反面、より危険です。止められるのは自分のプロセスだけで、root のプロセスには `sudo` が必要です、これは権限について学んだことと一致します。",
  "zh": "有时程序卡住或行为异常，你需要停止它。命令 `kill` 并不是字面意义上的杀死，而是向你给出 PID 的进程发送一个信号。默认信号叫 TERM，它礼貌地请求程序关闭，这样程序可以保存数据并清理现场。如果程序无视这个请求，`kill -9` 会发送 KILL 信号，系统会立即强制执行，程序无法拒绝。请先使用礼貌的信号，因为强行终止可能留下临时文件或写了一半的数据。命令 `pkill name` 的作用与 `kill` 类似，但按名称而不是编号查找进程，这既方便也更危险。你只能停止自己的进程，而 root 的进程需要 `sudo`，这与你学过的权限知识一致。"
 },
 "c4-service": {
  "es": "Un servicio es un programa que se ejecuta en segundo plano, como un servidor web o el servidor SSH, y systemd es el gestor que los controla. Ya conoces `start`, `stop` y `status`, pero un servicio tiene dos estados separados: si se está ejecutando ahora y si arrancará automáticamente cuando la máquina se inicie. El comando `systemctl is-active nginx` responde a la primera pregunta, y `systemctl is-enabled nginx` responde a la segunda. Los comandos `sudo systemctl enable nginx` y `sudo systemctl disable nginx` cambian el comportamiento en el arranque sin tocar el estado actual. Esta diferencia causa un problema clásico: arreglas un servicio iniciándolo, la máquina se reinicia un mes después y el servicio sigue caído porque nadie lo habilitó. Después de cada reparación, hazte las dos preguntas. La salida de `status` muestra ambos datos, en sus líneas Loaded y Active.",
  "de": "Ein Dienst ist ein Programm, das im Hintergrund läuft, etwa ein Webserver oder der SSH-Server, und systemd ist der Verwalter, der sie steuert. Du kennst bereits `start`, `stop` und `status`, doch ein Dienst hat zwei getrennte Zustände: ob er jetzt läuft und ob er automatisch startet, wenn die Maschine hochfährt. Der Befehl `systemctl is-active nginx` beantwortet die erste Frage, und `systemctl is-enabled nginx` beantwortet die zweite. Die Befehle `sudo systemctl enable nginx` und `sudo systemctl disable nginx` ändern das Startverhalten, ohne den aktuellen Zustand anzutasten. Dieser Unterschied verursacht ein klassisches Problem: Du reparierst einen Dienst, indem du ihn startest, einen Monat später wird neu gebootet und der Dienst bleibt aus, weil ihn niemand aktiviert hat. Stelle dir nach jeder Reparatur beide Fragen. Die Ausgabe von `status` zeigt beides in den Zeilen Loaded und Active.",
  "la": "Ministerium est programma quod in tergo currit, ut servator interretialis aut servator SSH, et systemd est administrator qui ea regit. Iam nosti `start`, `stop` et `status`, sed ministerium duos status separatos habet: utrum nunc currat et utrum sponte incipiat cum machina accenditur. Imperium `systemctl is-active nginx` primam quaestionem solvit, et `systemctl is-enabled nginx` alteram. Imperia `sudo systemctl enable nginx` et `sudo systemctl disable nginx` mores in initio mutant sine statu praesenti tangendo. Haec differentia classicam difficultatem gignit: ministerium reparas incipiendo, mense post machina recommittitur et ministerium iacet quia nemo id permisit. Post quamque reparationem utramque quaestionem te ipsum roga. Exitus `status` utrumque ostendit, in lineis Loaded et Active.",
  "th": "บริการคือโปรแกรมที่ทำงานเบื้องหลัง เช่น เว็บเซิร์ฟเวอร์หรือเซิร์ฟเวอร์ SSH และ systemd คือผู้จัดการที่ควบคุมบริการเหล่านั้น คุณรู้จัก `start` `stop` และ `status` แล้ว แต่บริการมีสองสถานะแยกกัน คือกำลังรันอยู่ตอนนี้หรือไม่ และจะเริ่มเองอัตโนมัติเมื่อเครื่องบูตหรือไม่ คำสั่ง `systemctl is-active nginx` ตอบคำถามแรก และ `systemctl is-enabled nginx` ตอบคำถามที่สอง คำสั่ง `sudo systemctl enable nginx` และ `sudo systemctl disable nginx` เปลี่ยนพฤติกรรมตอนบูตโดยไม่แตะสถานะปัจจุบัน ความแตกต่างนี้ก่อปัญหาคลาสสิก คือคุณซ่อมบริการด้วยการเริ่มมัน แต่อีกหนึ่งเดือนต่อมาเครื่องรีบูตและบริการยังดับอยู่เพราะไม่มีใครเปิดใช้งานมัน หลังซ่อมทุกครั้ง ให้ถามตัวเองทั้งสองคำถาม ผลลัพธ์ของ `status` แสดงทั้งสองอย่างในบรรทัด Loaded และ Active",
  "ja": "サービスとは、ウェブサーバーや SSH サーバーのようにバックグラウンドで動くプログラムで、systemd はそれらを管理するマネージャーです。すでに `start`、`stop`、`status` は知っていますが、サービスには 2 つの別々の状態があります。今動いているかどうかと、マシンの起動時に自動で始まるかどうかです。`systemctl is-active nginx` は最初の問いに答え、`systemctl is-enabled nginx` は 2 つ目に答えます。`sudo systemctl enable nginx` と `sudo systemctl disable nginx` は、現在の状態に触れずに起動時の挙動を変えます。この違いは典型的な問題を生みます、サービスを開始して直したつもりでも、1 か月後に再起動すると、誰も有効にしていなかったのでサービスが止まったままになるのです。修理のたびに両方の問いを自分に投げかけましょう、`status` の出力には Loaded 行と Active 行に両方の情報が表示されます。",
  "zh": "服务是在后台运行的程序，比如网络服务器或 SSH 服务器，而 systemd 是控制它们的管理器。你已经认识 `start`、`stop` 和 `status`，但服务有两个独立的状态：现在是否在运行，以及机器启动时是否会自动启动。命令 `systemctl is-active nginx` 回答第一个问题，`systemctl is-enabled nginx` 回答第二个问题。命令 `sudo systemctl enable nginx` 和 `sudo systemctl disable nginx` 改变开机时的行为，而不影响当前状态。这个区别会引发一个经典问题：你通过启动服务修好了它，一个月后机器重启，服务仍然是停止的，因为没有人启用过它。每次修复之后，都要问自己这两个问题。`status` 的输出在 Loaded 和 Active 两行里同时显示了这两项信息。"
 },
 "c4-journal": {
  "es": "Cuando un servicio falla, su propio registro suele decir por qué, y systemd reúne estos registros en un único lugar llamado diario (journal). El comando `journalctl -u nginx` muestra las líneas de registro de un servicio, donde `-u` significa unidad. Añade `-n 5` para ver solo las últimas cinco líneas, que suele ser donde está la explicación. Cada línea tiene una marca de tiempo, el nombre de la máquina, el programa y su mensaje. Los mensajes de error suelen contener frases como `failed`, `denied` o `Address already in use`, que puedes buscar con `grep`. Compáralo con los archivos de registro de /var/log que usaste en los primeros capítulos, porque algunos programas escriben allí y otros escriben en el diario. Cuando un servicio no arranca, el orden es siempre el mismo: mira su estado, luego lee su registro y solo después cambia algo.",
  "de": "Wenn ein Dienst ausfällt, verrät sein eigenes Protokoll meist den Grund, und systemd sammelt diese Protokolle an einer Stelle, dem Journal. Der Befehl `journalctl -u nginx` zeigt die Protokollzeilen eines Dienstes, wobei `-u` für Unit steht. Mit `-n 5` siehst du nur die letzten fünf Zeilen, und dort steht die Erklärung oft. Jede Zeile hat einen Zeitstempel, den Rechnernamen, das Programm und seine Meldung. Fehlermeldungen enthalten häufig Wendungen wie `failed`, `denied` oder `Address already in use`, nach denen du mit `grep` suchen kannst. Vergleiche das mit den Protokolldateien in /var/log aus den ersten Kapiteln, denn manche Programme schreiben dorthin und andere ins Journal. Wenn ein Dienst nicht startet, ist die Reihenfolge immer gleich: erst den Status ansehen, dann das Protokoll lesen und erst danach etwas ändern.",
  "la": "Cum ministerium deficit, propria eius acta saepe dicunt cur, et systemd haec acta uno loco colligit qui diarium vocatur. Imperium `journalctl -u nginx` lineas actorum ministerii ostendit, ubi `-u` unitatem significat. Adde `-n 5` ut ultimas quinque lineas tantum videas, ubi explicatio saepe est. Quaeque linea notam temporis, nomen machinae, programma et nuntium eius habet. Nuntii erroris saepe locutiones continent ut `failed`, `denied` aut `Address already in use`, quas per `grep` quaerere potes. Compara hoc cum fasciculis actorum in /var/log quos primis capitibus usus es, nam quaedam programmata illuc scribunt et alia in diarium. Cum ministerium non incipit, ordo semper idem est: statum inspice, deinde acta lege, et tum demum aliquid muta.",
  "th": "เมื่อบริการล้มเหลว บันทึกของมันเองมักบอกสาเหตุ และ systemd รวบรวมบันทึกเหล่านี้ไว้ที่เดียวที่เรียกว่าเจอร์นัล คำสั่ง `journalctl -u nginx` แสดงบรรทัดบันทึกของบริการ โดย `-u` หมายถึงยูนิต เพิ่ม `-n 5` เพื่อดูเฉพาะห้าบรรทัดสุดท้าย ซึ่งมักเป็นที่ที่มีคำอธิบาย แต่ละบรรทัดมีเวลา ชื่อเครื่อง โปรแกรม และข้อความของมัน ข้อความแสดงข้อผิดพลาดมักมีวลีอย่าง `failed` `denied` หรือ `Address already in use` ซึ่งคุณค้นหาด้วย `grep` ได้ เปรียบเทียบกับไฟล์บันทึกใน /var/log ที่คุณใช้ในบทแรก ๆ เพราะบางโปรแกรมเขียนไปที่นั่นและบางโปรแกรมเขียนลงเจอร์นัล เมื่อบริการไม่เริ่ม ลำดับจะเหมือนกันเสมอ คือดูสถานะ จากนั้นอ่านบันทึก แล้วค่อยเปลี่ยนอะไรสักอย่าง",
  "ja": "サービスが失敗したとき、そのサービス自身のログに理由が書かれていることが多く、systemd はこれらのログをジャーナルという 1 か所に集めます。`journalctl -u nginx` コマンドはサービスのログ行を表示し、`-u` はユニットを意味します。`-n 5` を付けると最後の 5 行だけが表示され、説明はたいていそこにあります。各行にはタイムスタンプ、ホスト名、プログラム名、そのメッセージが含まれます。エラーメッセージには `failed`、`denied`、`Address already in use` のような語句がよく含まれ、`grep` で検索できます。最初の章で使った /var/log のログファイルと比べてみましょう。そこに書き込むプログラムもあれば、ジャーナルに書くプログラムもあるからです。サービスが起動しないときの順序はいつも同じで、状態を見て、ログを読み、それから初めて何かを変更します。",
  "zh": "服务失败时，它自己的日志通常会说明原因，而 systemd 把这些日志收集在一个叫日志（journal）的地方。命令 `journalctl -u nginx` 显示某个服务的日志行，其中 `-u` 表示单元。加上 `-n 5` 只看最后五行，解释往往就在那里。每一行都有时间戳、主机名、程序名和它的消息。错误消息常常包含 `failed`、`denied` 或 `Address already in use` 这样的短语，你可以用 `grep` 搜索。把它与前几章用过的 /var/log 里的日志文件对比一下，因为有些程序写到那里，有些则写入日志。服务无法启动时，顺序总是一样的：先看状态，再读日志，然后才修改东西。"
 },
 "c4-cron": {
  "es": "Los administradores no quieren ejecutar a mano la misma tarea de mantenimiento todas las noches, así que la programan con cron. Un trabajo de cron es una línea con cinco campos de tiempo seguidos del comando: minuto, hora, día del mes, mes y día de la semana. Una estrella significa cada valor, así que `0 2 * * *` significa a las 2:00 todos los días, y `30 8 * * 1` significa a las 8:30 todos los lunes. La lista de trabajos de un usuario se llama crontab, y `crontab -l` la imprime. En un sistema real la editas con `crontab -e`, pero aquí escribes la línea en un archivo e instalas ese archivo con `crontab FILE`. Usa siempre la ruta completa de los scripts en un trabajo de cron, porque cron no se ejecuta en tu carpeta habitual. Asegúrate antes de que el script sea ejecutable, ya que cron obedece los mismos permisos que todos los demás.",
  "de": "Administratoren wollen dieselbe Wartungsaufgabe nicht jede Nacht von Hand ausführen, also planen sie sie mit cron. Ein cron-Job ist eine Zeile mit fünf Zeitfeldern, gefolgt vom Befehl: Minute, Stunde, Tag des Monats, Monat und Wochentag. Ein Stern steht für jeden Wert, also bedeutet `0 2 * * *` jeden Tag um 2:00 Uhr und `30 8 * * 1` jeden Montag um 8:30 Uhr. Die Jobliste eines Benutzers heißt crontab, und `crontab -l` gibt sie aus. Auf einem echten System bearbeitest du sie mit `crontab -e`, hier aber schreibst du die Zeile in eine Datei und installierst diese mit `crontab FILE`. Verwende in einem cron-Job immer den vollständigen Pfad zu Skripten, denn cron läuft nicht in deinem üblichen Ordner. Stelle vorher sicher, dass das Skript ausführbar ist, denn cron hält sich an dieselben Berechtigungen wie alle anderen.",
  "la": "Administratores idem opus sustentationis omni nocte manu agere nolunt, itaque id cum cron disponunt. Opus cron est una linea cum quinque campis temporis et deinde imperio: minuto, hora, die mensis, mense et die hebdomadis. Asteriscus omnem valorem significat, itaque `0 2 * * *` significat hora secunda omni die, et `30 8 * * 1` significat hora octava et dimidia omni die Lunae. Index operum usoris crontab vocatur, et `crontab -l` eum imprimit. In systemate vero eum per `crontab -e` recensis, hic autem lineam in fasciculum scribis et fasciculum per `crontab FILE` instruis. In opere cron semper totam viam ad scripta utere, quia cron in tua plica solita non currit. Prius cura ut scriptum exsecutabile sit, nam cron easdem permissiones quas omnes alii observat.",
  "th": "ผู้ดูแลระบบไม่อยากรันงานบำรุงรักษาเดิมด้วยมือทุกคืน จึงตั้งเวลาด้วย cron งาน cron คือหนึ่งบรรทัดที่มีช่องเวลาห้าช่องตามด้วยคำสั่ง ได้แก่ นาที ชั่วโมง วันของเดือน เดือน และวันของสัปดาห์ ดอกจันหมายถึงทุกค่า ดังนั้น `0 2 * * *` หมายถึงเวลา 2:00 ทุกวัน และ `30 8 * * 1` หมายถึงเวลา 8:30 ทุกวันจันทร์ รายการงานของผู้ใช้เรียกว่า crontab และ `crontab -l` พิมพ์มันออกมา บนระบบจริงคุณแก้ไขด้วย `crontab -e` แต่ที่นี่คุณเขียนบรรทัดลงไฟล์แล้วติดตั้งไฟล์นั้นด้วย `crontab FILE` ใช้พาธเต็มของสคริปต์ในงาน cron เสมอ เพราะ cron ไม่ได้รันในโฟลเดอร์ปกติของคุณ ตรวจให้แน่ใจก่อนว่าสคริปต์ทำงานได้ เพราะ cron ปฏิบัติตามสิทธิ์เดียวกับทุกอย่างอื่น",
  "ja": "管理者は毎晩同じメンテナンス作業を手で実行したくないので、cron でスケジュールします。cron のジョブは、5 つの時間フィールドとそれに続くコマンドからなる 1 行です。分、時、日、月、曜日の順です。アスタリスクはすべての値を意味するので、`0 2 * * *` は毎日 2 時、`30 8 * * 1` は毎週月曜の 8 時 30 分を意味します。ユーザーのジョブ一覧は crontab と呼ばれ、`crontab -l` で表示できます。実際のシステムでは `crontab -e` で編集しますが、ここでは行をファイルに書き、そのファイルを `crontab FILE` でインストールします。cron のジョブではスクリプトのフルパスを必ず使ってください、cron はいつものフォルダでは動かないからです。先にスクリプトが実行可能であることを確かめましょう、cron も他のものと同じ権限に従います。",
  "zh": "管理员不想每晚都手动运行同样的维护任务，所以用 cron 来安排。cron 任务是一行文字，由五个时间字段加命令组成：分钟、小时、每月的日、月份和星期。星号表示每一个值，所以 `0 2 * * *` 表示每天凌晨 2:00，`30 8 * * 1` 表示每周一 8:30。用户的任务列表叫 crontab，`crontab -l` 会打印它。在真实系统上你用 `crontab -e` 编辑，但这里你把这一行写进文件，再用 `crontab FILE` 安装该文件。在 cron 任务中务必使用脚本的完整路径，因为 cron 不是在你平时的文件夹里运行的。请先确保脚本可执行，因为 cron 与其他一切一样遵守权限。"
 },
 "c4-sc-runaway": {
  "es": "Los usuarios se quejan de que el servidor se ha vuelto dolorosamente lento. El panel de monitorización muestra que el procesador está casi al máximo, así que algún proceso debe estar fuera de control. Dos programas de aspecto parecido se ejecutan bajo tu cuenta, y solo uno de ellos es el culpable. Encuéntralo, detenlo para siempre y asegúrate de que el inofensivo y el servidor web sigan funcionando.",
  "de": "Benutzer beschweren sich, dass der Server unerträglich langsam geworden ist. Das Überwachungs-Dashboard zeigt, dass der Prozessor fast voll ausgelastet ist, also muss ein Prozess außer Kontrolle sein. Zwei ähnlich aussehende Programme laufen unter deinem Konto, und nur eines davon ist der Übeltäter. Finde es, stoppe es endgültig und stelle sicher, dass das harmlose Programm und der Webserver weiterlaufen.",
  "la": "Usores queruntur servatorem molestissime tardum factum esse. Tabula observationis ostendit processorem paene totum occupari, itaque aliquis processus effrenatus esse debet. Duo programmata similia sub ratione tua currunt, et unum tantum est reus. Inveni eum, siste eum in perpetuum, et cura ut innocuum et servator interretialis currere pergant.",
  "th": "ผู้ใช้บ่นว่าเซิร์ฟเวอร์ช้าลงอย่างน่าหงุดหงิด แดชบอร์ดมอนิเตอร์แสดงว่าโปรเซสเซอร์ถูกใช้เกือบเต็ม จึงต้องมีโพรเซสหนึ่งที่ควบคุมไม่ได้ มีโปรแกรมหน้าตาคล้ายกันสองตัวรันอยู่ภายใต้บัญชีของคุณ และมีเพียงตัวเดียวที่เป็นตัวการ ค้นหามัน หยุดมันให้ถาวร และตรวจให้แน่ใจว่าตัวที่ไม่เป็นอันตรายกับเว็บเซิร์ฟเวอร์ยังรันต่อไป",
  "ja": "ユーザーから、サーバーがひどく遅くなったという苦情が来ています。監視ダッシュボードではプロセッサがほぼ使い切られているので、どれかのプロセスが暴走しているはずです。あなたのアカウントでは似た名前の 2 つのプログラムが動いていますが、犯人はそのうちの 1 つだけです。それを見つけて完全に止め、無害なほうとウェブサーバーが動き続けることを確かめてください。",
  "zh": "用户抱怨服务器变得慢得难以忍受。监控面板显示处理器几乎被用满，所以一定有某个进程失控了。你的账户下运行着两个看起来相似的程序，其中只有一个是元凶。找到它，彻底停止它，并确保那个无害的程序和网络服务器继续运行。"
 },
 "c4-sc-disk": {
  "es": "El servidor web se cayó durante la noche y el sistema de monitorización informa de que el disco está lleno. Un servidor no puede escribir registros ni archivos temporales sin espacio libre, así que la primera tarea es averiguar qué se está comiendo el disco. Una carpeta de /var/log es enorme, mientras que los demás registros son pequeños y siguen siendo necesarios para las auditorías. Elimina solo el archivo que causa el problema y luego vuelve a levantar el servidor web. El Capítulo 2 te enseñó a tener cuidado al borrar, y este es el momento de aplicar ese cuidado.",
  "de": "Der Webserver ist über Nacht ausgefallen, und das Überwachungssystem meldet, dass die Platte voll ist. Ohne freien Platz kann ein Server keine Protokolle oder temporären Dateien schreiben, deshalb besteht die erste Aufgabe darin, herauszufinden, was die Platte auffrisst. Ein Ordner in /var/log ist riesig, während die anderen Protokolle klein sind und für Prüfungen weiter gebraucht werden. Entferne nur die Datei, die das Problem verursacht, und bringe dann den Webserver wieder hoch. Kapitel 2 hat dich gelehrt, beim Löschen vorsichtig zu sein, und jetzt ist der Moment, diese Vorsicht anzuwenden.",
  "la": "Servator interretialis nocte cecidit et systema observationis nuntiat discum plenum esse. Sine spatio libero servator acta aut fasciculos temporarios scribere non potest, itaque primum opus est invenire quid discum vorat. Una plica in /var/log ingens est, cum alia acta parva sint et ad inspectiones adhuc necessaria. Remove solum fasciculum qui difficultatem facit, deinde servatorem interretialem rursus excita. Caput 2 te docuit cautum esse cum deles, et nunc tempus est illam cautionem adhibere.",
  "th": "เว็บเซิร์ฟเวอร์ล่มระหว่างคืน และระบบมอนิเตอร์รายงานว่าดิสก์เต็ม เซิร์ฟเวอร์เขียนบันทึกหรือไฟล์ชั่วคราวไม่ได้หากไม่มีพื้นที่ว่าง งานแรกจึงคือหาว่าอะไรกินดิสก์ โฟลเดอร์หนึ่งใน /var/log ใหญ่มหาศาล ขณะที่บันทึกอื่นมีขนาดเล็กและยังจำเป็นสำหรับการตรวจสอบ ลบเฉพาะไฟล์ที่ก่อปัญหา แล้วนำเว็บเซิร์ฟเวอร์กลับมา บทที่ 2 สอนให้คุณระวังเวลาลบ และตอนนี้คือเวลาที่จะใช้ความระวังนั้น",
  "ja": "ウェブサーバーが夜のうちに落ち、監視システムはディスクが満杯だと報告しています。空き容量がなければサーバーはログも一時ファイルも書き込めないので、最初の仕事は何がディスクを食っているかを突き止めることです。/var/log のあるフォルダが巨大で、他のログは小さく、監査のためにまだ必要です。問題を起こしているファイルだけを削除し、それからウェブサーバーを復旧させてください。第 2 章では削除に慎重になることを学びました。今がその慎重さを使うときです。",
  "zh": "网络服务器在夜里宕机了，监控系统报告磁盘已满。没有可用空间，服务器就无法写入日志或临时文件，所以第一项任务是查明是什么在吃掉磁盘。/var/log 中有一个文件夹大得惊人，而其他日志都很小，并且仍然是审计所需要的。只删除造成问题的那个文件，然后让网络服务器重新运行。第 2 章教过你删除时要小心，现在正是运用这份小心的时候。"
 },
 "c4-sc-rogue": {
  "es": "Tras un reinicio el sitio web está caído y el servidor web no arranca cuando lo intentas. Alguien también notó que nadie habilitó nunca el servicio, así que de todos modos no habría vuelto por sí solo. El registro del servicio debería decirte por qué falla el arranque. Arregla todo para que el sitio responda de nuevo y sobreviva al próximo reinicio, sin molestar al servicio SSH que estás usando. Combina lo que has aprendido sobre registros, puertos, procesos, servicios y permisos.",
  "de": "Nach einem Neustart ist die Website down, und der Webserver startet nicht, wenn du es versuchst. Jemand hat außerdem bemerkt, dass der Dienst nie aktiviert wurde und deshalb ohnehin nicht von selbst zurückgekommen wäre. Das Dienstprotokoll sollte dir sagen, warum der Start scheitert. Bringe alles in Ordnung, damit die Seite wieder antwortet und den nächsten Neustart übersteht, ohne den SSH-Dienst zu stören, den du gerade benutzt. Kombiniere, was du über Protokolle, Ports, Prozesse, Dienste und Berechtigungen gelernt hast.",
  "la": "Post recommissionem situs iacet et servator interretialis non incipit cum temptas. Aliquis etiam notavit ministerium numquam permissum esse, itaque sponte non rediturum fuisse. Acta ministerii tibi dicere debent cur initium deficiat. Omnia repara ut situs iterum respondeat et proximam recommissionem superet, sine ministerio SSH quo uteris perturbando. Coniunge quae de actis, portis, processibus, ministeriis et permissionibus didicisti.",
  "th": "หลังรีบูต เว็บไซต์ล่ม และเว็บเซิร์ฟเวอร์ไม่เริ่มเมื่อคุณลอง มีคนสังเกตด้วยว่าไม่เคยมีใครเปิดใช้งานบริการนี้ ดังนั้นมันก็คงไม่กลับมาเองอยู่ดี บันทึกของบริการควรบอกคุณว่าทำไมการเริ่มจึงล้มเหลว แก้ทุกอย่างให้เว็บไซต์ตอบสนองอีกครั้งและอยู่รอดหลังรีบูตครั้งต่อไป โดยไม่รบกวนบริการ SSH ที่คุณใช้อยู่ ผสมผสานสิ่งที่เรียนเรื่องบันทึก พอร์ต โพรเซส บริการ และสิทธิ์",
  "ja": "再起動後にウェブサイトが落ちていて、試してもウェブサーバーが起動しません。誰もこのサービスを有効にしていなかったことにも気づかれており、どのみち自力では戻らなかったはずです。サービスのログが、起動に失敗する理由を教えてくれるはずです。サイトが再び応答し、次の再起動後も生き残るようにすべてを直し、使っている SSH サービスには触れないでください。ログ、ポート、プロセス、サービス、権限について学んだことを組み合わせましょう。",
  "zh": "重启之后网站挂了，你尝试时网络服务器也无法启动。还有人注意到这个服务从来没有被启用过，所以它本来就不会自己恢复。服务日志应该会告诉你启动失败的原因。把一切修好，让网站重新响应并且在下次重启后依然存活，同时不要打扰你正在使用的 SSH 服务。把你学到的关于日志、端口、进程、服务和权限的知识结合起来。"
 },
 "exam-4": {
  "es": "Este cuestionario cubre todo el capítulo de Procesos y recursos. No hay pistas y tú decides qué herramientas usar. Cada tarea de abajo recibe una marca en cuanto el terminal coincide con ella. Completa las seis tareas para aprobar.",
  "de": "Dieses Quiz deckt alles aus dem Kapitel Prozesse und Ressourcen ab. Es gibt keine Hinweise, und du entscheidest, welche Werkzeuge du benutzt. Jede Aufgabe unten bekommt ein Häkchen, sobald das Terminal ihr entspricht. Erledige alle sechs Aufgaben, um zu bestehen.",
  "la": "Haec quaestiuncula omnia ex capite Processus et opes complectitur. Indicia non sunt et tu eligis quibus instrumentis utaris. Quodque opus infra notam accipit simulac terminus ei congruit. Perfice omnia sex opera ut transeas.",
  "th": "แบบทดสอบนี้ครอบคลุมทุกอย่างจากบทโพรเซสและทรัพยากร ไม่มีคำใบ้ และคุณเป็นผู้เลือกเองว่าจะใช้เครื่องมือใด แต่ละงานด้านล่างจะได้เครื่องหมายถูกทันทีที่เทอร์มินัลตรงตามเงื่อนไข ทำทั้งหกงานให้เสร็จเพื่อผ่าน",
  "ja": "このクイズは「プロセスとリソース」の章のすべてを扱います。ヒントはなく、どのツールを使うかは自分で決めます。下の各課題は、ターミナルの状態が条件に合った時点でチェックマークが付きます。6つの課題をすべて完了すると合格です。",
  "zh": "这个测验涵盖“进程与资源”一章的全部内容。没有提示，使用哪些工具由你自己决定。下面的每项任务在终端状态符合要求时会立即打上对勾。完成全部六项任务即可通过。"
 }
};
export const H4 = {
 "c4-ps": {
  "es": "`ps` y luego `ps aux`",
  "de": "`ps` und dann `ps aux`",
  "la": "`ps` deinde `ps aux`",
  "th": "`ps` แล้ว `ps aux`",
  "ja": "`ps` のあと `ps aux`",
  "zh": "`ps`，然后 `ps aux`"
 },
 "c4-resources": {
  "es": "`uptime`, `free -h`, `top`",
  "de": "`uptime`, `free -h`, `top`",
  "la": "`uptime`, `free -h`, `top`",
  "th": "`uptime`, `free -h`, `top`",
  "ja": "`uptime`、`free -h`、`top`",
  "zh": "`uptime`、`free -h`、`top`"
 },
 "c4-disk": {
  "es": "`df -h` y luego `du -sh ~/projects`",
  "de": "`df -h` und dann `du -sh ~/projects`",
  "la": "`df -h` deinde `du -sh ~/projects`",
  "th": "`df -h` แล้ว `du -sh ~/projects`",
  "ja": "`df -h` のあと `du -sh ~/projects`",
  "zh": "`df -h`，然后 `du -sh ~/projects`"
 },
 "c4-find-proc": {
  "es": "`ps aux | grep nginx` y luego `pgrep nginx`",
  "de": "`ps aux | grep nginx` und dann `pgrep nginx`",
  "la": "`ps aux | grep nginx` deinde `pgrep nginx`",
  "th": "`ps aux | grep nginx` แล้ว `pgrep nginx`",
  "ja": "`ps aux | grep nginx` のあと `pgrep nginx`",
  "zh": "`ps aux | grep nginx`，然后 `pgrep nginx`"
 },
 "c4-kill": {
  "es": "`pgrep sleep-worker` y luego `kill 3100`",
  "de": "`pgrep sleep-worker` und dann `kill 3100`",
  "la": "`pgrep sleep-worker` deinde `kill 3100`",
  "th": "`pgrep sleep-worker` แล้ว `kill 3100`",
  "ja": "`pgrep sleep-worker` のあと `kill 3100`",
  "zh": "`pgrep sleep-worker`，然后 `kill 3100`"
 },
 "c4-service": {
  "es": "`systemctl is-active nginx`, `sudo systemctl disable nginx`, `systemctl is-enabled nginx`, `sudo systemctl enable nginx`",
  "de": "`systemctl is-active nginx`, `sudo systemctl disable nginx`, `systemctl is-enabled nginx`, `sudo systemctl enable nginx`",
  "la": "`systemctl is-active nginx`, `sudo systemctl disable nginx`, `systemctl is-enabled nginx`, `sudo systemctl enable nginx`",
  "th": "`systemctl is-active nginx`, `sudo systemctl disable nginx`, `systemctl is-enabled nginx`, `sudo systemctl enable nginx`",
  "ja": "`systemctl is-active nginx`、`sudo systemctl disable nginx`、`systemctl is-enabled nginx`、`sudo systemctl enable nginx`",
  "zh": "`systemctl is-active nginx`、`sudo systemctl disable nginx`、`systemctl is-enabled nginx`、`sudo systemctl enable nginx`"
 },
 "c4-journal": {
  "es": "`journalctl -u nginx -n 3` y luego `journalctl -u ssh`",
  "de": "`journalctl -u nginx -n 3` und dann `journalctl -u ssh`",
  "la": "`journalctl -u nginx -n 3` deinde `journalctl -u ssh`",
  "th": "`journalctl -u nginx -n 3` แล้ว `journalctl -u ssh`",
  "ja": "`journalctl -u nginx -n 3` のあと `journalctl -u ssh`",
  "zh": "`journalctl -u nginx -n 3`，然后 `journalctl -u ssh`"
 },
 "c4-cron": {
  "es": "`echo \"0 2 * * * /usr/local/bin/backup.sh\" > ~/mycron`, luego `crontab ~/mycron`, luego `crontab -l`",
  "de": "`echo \"0 2 * * * /usr/local/bin/backup.sh\" > ~/mycron`, dann `crontab ~/mycron`, dann `crontab -l`",
  "la": "`echo \"0 2 * * * /usr/local/bin/backup.sh\" > ~/mycron`, deinde `crontab ~/mycron`, deinde `crontab -l`",
  "th": "`echo \"0 2 * * * /usr/local/bin/backup.sh\" > ~/mycron` แล้ว `crontab ~/mycron` แล้ว `crontab -l`",
  "ja": "`echo \"0 2 * * * /usr/local/bin/backup.sh\" > ~/mycron`、次に `crontab ~/mycron`、次に `crontab -l`",
  "zh": "`echo \"0 2 * * * /usr/local/bin/backup.sh\" > ~/mycron`，然后 `crontab ~/mycron`，然后 `crontab -l`"
 },
 "c4-sc-runaway": {
  "es": "`top` o `ps aux` muestra el proceso con el mayor %CPU. Prueba primero `kill` con su PID y, si sobrevive, usa `kill -9` con el PID",
  "de": "`top` oder `ps aux` zeigt den Prozess mit dem höchsten %CPU. Versuche zuerst `kill` mit seiner PID, und wenn er überlebt, nimm `kill -9` mit der PID",
  "la": "`top` aut `ps aux` processum cum summo %CPU ostendit. Primum `kill` cum eius PID tempta, et si superest, `kill -9` cum PID utere",
  "th": "`top` หรือ `ps aux` แสดงโพรเซสที่มี %CPU สูงสุด ลอง `kill` กับ PID ของมันก่อน และหากมันรอดอยู่ ให้ใช้ `kill -9` กับ PID",
  "ja": "`top` または `ps aux` で %CPU が最大のプロセスがわかります。まずその PID で `kill` を試し、生き残るなら PID に `kill -9` を使います",
  "zh": "`top` 或 `ps aux` 会显示 %CPU 最高的进程。先用它的 PID 试试 `kill`，如果它还活着，就对该 PID 使用 `kill -9`"
 },
 "c4-sc-disk": {
  "es": "`df -h`, luego `du -sh /var/log/*`, luego `du -sh /var/log/app/*`, después `rm` solo del archivo enorme, `df -h` otra vez y `sudo systemctl start nginx`",
  "de": "`df -h`, dann `du -sh /var/log/*`, dann `du -sh /var/log/app/*`, danach `rm` nur für die riesige Datei, wieder `df -h` und `sudo systemctl start nginx`",
  "la": "`df -h`, deinde `du -sh /var/log/*`, deinde `du -sh /var/log/app/*`, tum `rm` solum fasciculi ingentis, `df -h` iterum et `sudo systemctl start nginx`",
  "th": "`df -h` แล้ว `du -sh /var/log/*` แล้ว `du -sh /var/log/app/*` จากนั้น `rm` เฉพาะไฟล์ขนาดมหึมา `df -h` อีกครั้ง และ `sudo systemctl start nginx`",
  "ja": "`df -h`、次に `du -sh /var/log/*`、次に `du -sh /var/log/app/*`、そして巨大なファイルだけを `rm`、もう一度 `df -h`、最後に `sudo systemctl start nginx`",
  "zh": "`df -h`，然后 `du -sh /var/log/*`，然后 `du -sh /var/log/app/*`，接着只对那个巨大的文件用 `rm`，再次 `df -h`，最后 `sudo systemctl start nginx`"
 },
 "c4-sc-rogue": {
  "es": "`systemctl status nginx`, `journalctl -u nginx`, `ss -tuln` muestra quién tiene el puerto 80, `sudo kill PID` (el intruso pertenece a root), luego `sudo systemctl start nginx`, `sudo systemctl enable nginx`, `curl localhost`",
  "de": "`systemctl status nginx`, `journalctl -u nginx`, `ss -tuln` zeigt, wer Port 80 belegt, `sudo kill PID` (der Eindringling gehört root), dann `sudo systemctl start nginx`, `sudo systemctl enable nginx`, `curl localhost`",
  "la": "`systemctl status nginx`, `journalctl -u nginx`, `ss -tuln` ostendit quis portam 80 teneat, `sudo kill PID` (intrusus ad root pertinet), deinde `sudo systemctl start nginx`, `sudo systemctl enable nginx`, `curl localhost`",
  "th": "`systemctl status nginx`, `journalctl -u nginx`, `ss -tuln` แสดงว่าใครถือพอร์ต 80 `sudo kill PID` (ผู้บุกรุกเป็นของ root) จากนั้น `sudo systemctl start nginx`, `sudo systemctl enable nginx`, `curl localhost`",
  "ja": "`systemctl status nginx`、`journalctl -u nginx`、`ss -tuln` で誰がポート 80 を持っているかがわかります、`sudo kill PID`（侵入者は root のものです）、次に `sudo systemctl start nginx`、`sudo systemctl enable nginx`、`curl localhost`",
  "zh": "`systemctl status nginx`、`journalctl -u nginx`、`ss -tuln` 会显示谁占着 80 端口、`sudo kill PID`（入侵者属于 root），然后 `sudo systemctl start nginx`、`sudo systemctl enable nginx`、`curl localhost`"
 }
};
export const X4 = {
 "exam-4": {
  "es": [
   "Termina el proceso llamado `sleep-worker`.",
   "Guarda el número de procesos de nginx en `~/nginx-count.txt`.",
   "Evita que nginx arranque con el sistema, pero déjalo en ejecución.",
   "Guarda las últimas 2 líneas del registro del servicio ssh en `~/ssh-log.txt`.",
   "Programa `/usr/local/bin/backup.sh` con cron para que se ejecute todos los días a las 03:30.",
   "Guarda el tamaño de la carpeta `/var/log` en `~/log-size.txt`."
  ],
  "de": [
   "Beende den Prozess namens `sleep-worker`.",
   "Speichere die Anzahl der nginx-Prozesse in `~/nginx-count.txt`.",
   "Verhindere, dass nginx beim Booten startet, lass es aber weiterlaufen.",
   "Speichere die letzten 2 Protokollzeilen des ssh-Dienstes in `~/ssh-log.txt`.",
   "Plane `/usr/local/bin/backup.sh` mit cron so, dass es jeden Tag um 03:30 läuft.",
   "Speichere die Größe des Ordners `/var/log` in `~/log-size.txt`."
  ],
  "la": [
   "Fini processum nomine `sleep-worker`.",
   "Serva numerum processuum nginx in `~/nginx-count.txt`.",
   "Prohibe ne nginx in boot incipiat, sed eum currere sine.",
   "Serva ultimas 2 lineas actorum ministerii ssh in `~/ssh-log.txt`.",
   "Dispone `/usr/local/bin/backup.sh` cum cron ut omni die hora 03:30 currat.",
   "Serva magnitudinem plicae `/var/log` in `~/log-size.txt`."
  ],
  "th": [
   "ยุติโพรเซสที่ชื่อ `sleep-worker`",
   "บันทึกจำนวนโพรเซสของ nginx ลงใน `~/nginx-count.txt`",
   "ไม่ให้ nginx เริ่มตอนบูต แต่ปล่อยให้มันรันต่อไป",
   "บันทึก 2 บรรทัดสุดท้ายของบันทึกบริการ ssh ลงใน `~/ssh-log.txt`",
   "ตั้งเวลาให้ `/usr/local/bin/backup.sh` รันทุกวันเวลา 03:30 ด้วย cron",
   "บันทึกขนาดของโฟลเดอร์ `/var/log` ลงใน `~/log-size.txt`"
  ],
  "ja": [
   "`sleep-worker` というプロセスを終了してください。",
   "nginx のプロセスの数を `~/nginx-count.txt` に保存してください。",
   "nginx が起動時に始まらないようにし、動いたままにしてください。",
   "ssh サービスのログの最後の 2 行を `~/ssh-log.txt` に保存してください。",
   "`/usr/local/bin/backup.sh` が毎日 03:30 に実行されるよう cron で設定してください。",
   "フォルダ `/var/log` のサイズを `~/log-size.txt` に保存してください。"
  ],
  "zh": [
   "终止名为 `sleep-worker` 的进程。",
   "把 nginx 进程的数量保存到 `~/nginx-count.txt`。",
   "让 nginx 不再开机启动，但保持它运行。",
   "把 ssh 服务日志的最后 2 行保存到 `~/ssh-log.txt`。",
   "用 cron 安排 `/usr/local/bin/backup.sh` 每天 03:30 运行。",
   "把文件夹 `/var/log` 的大小保存到 `~/log-size.txt`。"
  ]
 }
};
