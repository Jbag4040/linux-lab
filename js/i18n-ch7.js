/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 7 and exam translations (es, de, la, th, ja, zh). Merged by i18n.js and i18n-body.js.
export const T7 = {
 "c7-first": {
  "es": [
   "Tu primer script",
   "Crea `~/hello.sh` con las dos líneas `#!/bin/bash` y `echo Hello, world!` (constrúyelo con `echo` y redirecciones), hazlo ejecutable con `chmod +x` y ejecútalo con `./hello.sh`."
  ],
  "de": [
   "Dein erstes Skript",
   "Erstelle `~/hello.sh` mit den zwei Zeilen `#!/bin/bash` und `echo Hello, world!` (baue es mit `echo` und Umleitungen), mache es mit `chmod +x` ausführbar und starte es mit `./hello.sh`."
  ],
  "la": [
   "Primum tuum scriptum",
   "Crea `~/hello.sh` cum duabus lineis `#!/bin/bash` et `echo Hello, world!` (aedifica id cum `echo` et redirectionibus), fac id exsecutabile cum `chmod +x`, et age id cum `./hello.sh`."
  ],
  "th": [
   "สคริปต์แรกของคุณ",
   "สร้าง `~/hello.sh` ที่มีสองบรรทัดคือ `#!/bin/bash` และ `echo Hello, world!` (สร้างด้วย `echo` และการเปลี่ยนเส้นทาง) ทำให้รันได้ด้วย `chmod +x` แล้วรันด้วย `./hello.sh`"
  ],
  "ja": [
   "最初のスクリプト",
   "`#!/bin/bash` と `echo Hello, world!` の 2 行を持つ `~/hello.sh` を作り（`echo` とリダイレクトで組み立てます）、`chmod +x` で実行可能にして、`./hello.sh` で実行してください。"
  ],
  "zh": [
   "你的第一个脚本",
   "创建 `~/hello.sh`，包含 `#!/bin/bash` 和 `echo Hello, world!` 两行（用 `echo` 和重定向来构建），用 `chmod +x` 让它可执行，然后用 `./hello.sh` 运行它。"
  ]
 },
 "c7-vars": {
  "es": [
   "Variables",
   "Crea `~/vars.sh` que defina la variable `SERVER=web01` y escriba `Server: web01` usando esa variable, hazlo ejecutable y ejecútalo."
  ],
  "de": [
   "Variablen",
   "Erstelle `~/vars.sh`, das die Variable `SERVER=web01` setzt und mithilfe dieser Variable `Server: web01` ausgibt, mache es ausführbar und starte es."
  ],
  "la": [
   "Variabiles",
   "Crea `~/vars.sh` quod variabilem `SERVER=web01` ponat et `Server: web01` scribat per illam variabilem, fac id exsecutabile, et age id."
  ],
  "th": [
   "ตัวแปร",
   "สร้าง `~/vars.sh` ที่ตั้งตัวแปร `SERVER=web01` และพิมพ์ `Server: web01` โดยใช้ตัวแปรนั้น ทำให้รันได้ แล้วรันมัน"
  ],
  "ja": [
   "変数",
   "変数 `SERVER=web01` を設定し、その変数を使って `Server: web01` を表示する `~/vars.sh` を作り、実行可能にして実行してください。"
  ],
  "zh": [
   "变量",
   "创建 `~/vars.sh`，设置变量 `SERVER=web01`，并通过这个变量输出 `Server: web01`，让它可执行并运行它。"
  ]
 },
 "c7-args": {
  "es": [
   "Argumentos",
   "Crea `~/greet.sh` que escriba `Hello, NAME` con su primer argumento, hazlo ejecutable y ejecuta `./greet.sh Maria`."
  ],
  "de": [
   "Argumente",
   "Erstelle `~/greet.sh`, das für sein erstes Argument `Hello, NAME` ausgibt, mache es ausführbar und starte `./greet.sh Maria`."
  ],
  "la": [
   "Argumenta",
   "Crea `~/greet.sh` quod `Hello, NAME` pro primo argumento suo scribat, fac id exsecutabile, et age `./greet.sh Maria`."
  ],
  "th": [
   "อาร์กิวเมนต์",
   "สร้าง `~/greet.sh` ที่พิมพ์ `Hello, NAME` สำหรับอาร์กิวเมนต์แรก ทำให้รันได้ แล้วรัน `./greet.sh Maria`"
  ],
  "ja": [
   "引数",
   "最初の引数に対して `Hello, NAME` を表示する `~/greet.sh` を作り、実行可能にして `./greet.sh Maria` を実行してください。"
  ],
  "zh": [
   "参数",
   "创建 `~/greet.sh`，对它的第一个参数输出 `Hello, NAME`，让它可执行，然后运行 `./greet.sh Maria`。"
  ]
 },
 "c7-if": {
  "es": [
   "Tomar decisiones",
   "Crea `~/check.sh` que tome una ruta como primer argumento y escriba `exists` cuando sea un archivo y `missing` en caso contrario, hazlo ejecutable y ejecútalo con `~/readme.txt` y con `~/nothing.txt`."
  ],
  "de": [
   "Entscheidungen treffen",
   "Erstelle `~/check.sh`, das einen Pfad als erstes Argument nimmt und `exists` ausgibt, wenn es eine Datei ist, und sonst `missing`, mache es ausführbar und starte es mit `~/readme.txt` und mit `~/nothing.txt`."
  ],
  "la": [
   "Decisiones capere",
   "Crea `~/check.sh` quod viam pro primo argumento accipiat et `exists` scribat si tabula est, alioqui `missing`, fac id exsecutabile, et age id cum `~/readme.txt` et cum `~/nothing.txt`."
  ],
  "th": [
   "การตัดสินใจ",
   "สร้าง `~/check.sh` ที่รับเส้นทางเป็นอาร์กิวเมนต์แรกและพิมพ์ `exists` เมื่อเป็นไฟล์ และพิมพ์ `missing` ในกรณีอื่น ทำให้รันได้ แล้วรันกับ `~/readme.txt` และกับ `~/nothing.txt`"
  ],
  "ja": [
   "判断させる",
   "最初の引数でパスを受け取り、それがファイルなら `exists`、そうでなければ `missing` を表示する `~/check.sh` を作り、実行可能にして、`~/readme.txt` と `~/nothing.txt` で実行してください。"
  ],
  "zh": [
   "做出判断",
   "创建 `~/check.sh`，它把第一个参数当作路径，是文件时输出 `exists`，否则输出 `missing`，让它可执行，并分别对 `~/readme.txt` 和 `~/nothing.txt` 运行它。"
  ]
 },
 "c7-for": {
  "es": [
   "Bucles",
   "Crea `~/hosts.sh` que use un bucle `for` para escribir `Host: web01`, `Host: db01` y `Host: web02` en este orden, hazlo ejecutable y ejecútalo."
  ],
  "de": [
   "Schleifen",
   "Erstelle `~/hosts.sh`, das mit einer `for`-Schleife `Host: web01`, `Host: db01` und `Host: web02` in dieser Reihenfolge ausgibt, mache es ausführbar und starte es."
  ],
  "la": [
   "Circuitus",
   "Crea `~/hosts.sh` quod circuitu `for` scribat `Host: web01`, `Host: db01` et `Host: web02` hoc ordine, fac id exsecutabile, et age id."
  ],
  "th": [
   "ลูป",
   "สร้าง `~/hosts.sh` ที่ใช้ลูป `for` พิมพ์ `Host: web01` `Host: db01` และ `Host: web02` ตามลำดับนี้ ทำให้รันได้ แล้วรันมัน"
  ],
  "ja": [
   "ループ",
   "`for` ループで `Host: web01`、`Host: db01`、`Host: web02` をこの順に表示する `~/hosts.sh` を作り、実行可能にして実行してください。"
  ],
  "zh": [
   "循环",
   "创建 `~/hosts.sh`，用 `for` 循环按这个顺序输出 `Host: web01`、`Host: db01` 和 `Host: web02`，让它可执行并运行它。"
  ]
 },
 "c7-exit": {
  "es": [
   "Códigos de salida",
   "Crea `~/fail.sh` que escriba `Something broke` y termine con el código 3, hazlo ejecutable, ejecútalo y muestra su código de salida con `echo $?`. Después ejecuta `ls /nonexistent || echo missing`."
  ],
  "de": [
   "Exit-Codes",
   "Erstelle `~/fail.sh`, das `Something broke` ausgibt und mit dem Code 3 endet, mache es ausführbar, starte es und zeige seinen Exit-Code mit `echo $?` an. Führe danach `ls /nonexistent || echo missing` aus."
  ],
  "la": [
   "Codices exitus",
   "Crea `~/fail.sh` quod `Something broke` scribat et cum codice 3 exeat, fac id exsecutabile, age id, et codicem exitus eius ostende cum `echo $?`. Deinde age `ls /nonexistent || echo missing`."
  ],
  "th": [
   "รหัสออก",
   "สร้าง `~/fail.sh` ที่พิมพ์ `Something broke` และออกด้วยรหัส 3 ทำให้รันได้ รันมัน และแสดงรหัสออกด้วย `echo $?` จากนั้นรัน `ls /nonexistent || echo missing`"
  ],
  "ja": [
   "終了コード",
   "`Something broke` を表示してコード 3 で終了する `~/fail.sh` を作り、実行可能にして実行し、`echo $?` でその終了コードを表示してください。そのあと `ls /nonexistent || echo missing` を実行してください。"
  ],
  "zh": [
   "退出码",
   "创建 `~/fail.sh`，它输出 `Something broke` 并以代码 3 退出，让它可执行并运行它，然后用 `echo $?` 显示它的退出码。接着运行 `ls /nonexistent || echo missing`。"
  ]
 },
 "c7-func": {
  "es": [
   "Funciones",
   "Crea `~/funcs.sh` que defina una función `welcome` que escriba `Welcome, NAME!` con su primer argumento y luego la llame para `Ann` y para `Bo`. Hazlo ejecutable y ejecútalo."
  ],
  "de": [
   "Funktionen",
   "Erstelle `~/funcs.sh`, das eine Funktion `welcome` definiert, die für ihr erstes Argument `Welcome, NAME!` ausgibt, und sie dann für `Ann` und für `Bo` aufruft. Mache es ausführbar und starte es."
  ],
  "la": [
   "Functiones",
   "Crea `~/funcs.sh` quod functionem `welcome` definiat, quae `Welcome, NAME!` pro primo argumento suo scribat, deinde eam pro `Ann` et pro `Bo` vocet. Fac id exsecutabile et age id."
  ],
  "th": [
   "ฟังก์ชัน",
   "สร้าง `~/funcs.sh` ที่นิยามฟังก์ชัน `welcome` ซึ่งพิมพ์ `Welcome, NAME!` สำหรับอาร์กิวเมนต์แรก แล้วเรียกมันกับ `Ann` และกับ `Bo` ทำให้รันได้และรันมัน"
  ],
  "ja": [
   "関数",
   "最初の引数に対して `Welcome, NAME!` を表示する関数 `welcome` を定義し、それを `Ann` と `Bo` で呼び出す `~/funcs.sh` を作ってください。実行可能にして実行します。"
  ],
  "zh": [
   "函数",
   "创建 `~/funcs.sh`，定义一个函数 `welcome`，它对第一个参数输出 `Welcome, NAME!`，然后分别用 `Ann` 和 `Bo` 调用它。让它可执行并运行它。"
  ]
 },
 "c7-backup": {
  "es": [
   "Una copia de seguridad que se ejecuta sola",
   "Crea `~/mybackup.sh` que copie `~/projects` en una carpeta nueva llamada `~/backup-DATE` (usa `date +%F`) y escriba `Backup finished`. Hazlo ejecutable, ejecútalo y luego prográmalo con cron para las 02:00 de cada noche."
  ],
  "de": [
   "Ein Backup, das von allein läuft",
   "Erstelle `~/mybackup.sh`, das `~/projects` in einen neuen Ordner namens `~/backup-DATE` kopiert (nutze `date +%F`) und `Backup finished` ausgibt. Mache es ausführbar, starte es und plane es dann mit cron für jede Nacht um 02:00 ein."
  ],
  "la": [
   "Copia quae per se currit",
   "Crea `~/mybackup.sh` quod `~/projects` in plicam novam nomine `~/backup-DATE` copiet (utere `date +%F`) et `Backup finished` scribat. Fac id exsecutabile, age id, deinde horam eius constitue cum cron in horam 02:00 omni nocte."
  ],
  "th": [
   "การสำรองข้อมูลที่ทำงานเอง",
   "สร้าง `~/mybackup.sh` ที่คัดลอก `~/projects` ไปยังโฟลเดอร์ใหม่ชื่อ `~/backup-DATE` (ใช้ `date +%F`) และพิมพ์ `Backup finished` ทำให้รันได้ รันมัน แล้วตั้งเวลาให้รันตอน 02:00 ทุกคืนด้วย cron"
  ],
  "ja": [
   "自動で動くバックアップ",
   "`~/projects` を `~/backup-DATE` という新しいフォルダーにコピーし（`date +%F` を使います）、`Backup finished` を表示する `~/mybackup.sh` を作ってください。実行可能にして実行し、そのあと cron で毎晩 02:00 に動くよう設定します。"
  ],
  "zh": [
   "自动运行的备份",
   "创建 `~/mybackup.sh`，把 `~/projects` 复制到名为 `~/backup-DATE` 的新文件夹（使用 `date +%F`），并输出 `Backup finished`。让它可执行并运行，然后用 cron 安排它每晚 02:00 运行。"
  ]
 },
 "c7-sc-broken": {
  "es": [
   "Escenario 1: El script que no se ejecuta",
   "Haz que `~/scripts/report.sh` se ejecute y escriba `Errors found: 4`. Arregla lo que esté mal en el propio archivo."
  ],
  "de": [
   "Szenario 1: Das Skript, das nicht läuft",
   "Bringe `~/scripts/report.sh` zum Laufen, sodass es `Errors found: 4` ausgibt. Behebe, was an der Datei selbst falsch ist."
  ],
  "la": [
   "Scaena 1: Scriptum quod non currit",
   "Fac ut `~/scripts/report.sh` currat et `Errors found: 4` scribat. Corrige quod in ipsa tabula malum est."
  ],
  "th": [
   "สถานการณ์ที่ 1: สคริปต์ที่ไม่ยอมรัน",
   "ทำให้ `~/scripts/report.sh` รันและพิมพ์ `Errors found: 4` ได้ แก้สิ่งที่ผิดในตัวไฟล์เอง"
  ],
  "ja": [
   "シナリオ 1: 動かないスクリプト",
   "`~/scripts/report.sh` を動かして `Errors found: 4` を表示させてください。ファイル自体の問題を直します。"
  ],
  "zh": [
   "场景 1：运行不了的脚本",
   "让 `~/scripts/report.sh` 能够运行并输出 `Errors found: 4`。修复文件本身的问题。"
  ]
 },
 "c7-sc-health": {
  "es": [
   "Escenario 2: La comprobación de salud",
   "Crea el script ejecutable `~/healthcheck.sh`. Para un servicio en marcha como `ssh` escribe `OK: ssh is running` y termina con 0. Para un servicio detenido como `nginx` escribe `FAIL: nginx is down` y termina con 1."
  ],
  "de": [
   "Szenario 2: Der Gesundheitscheck",
   "Erstelle das ausführbare Skript `~/healthcheck.sh`. Für einen laufenden Dienst wie `ssh` gibt es `OK: ssh is running` aus und endet mit 0. Für einen gestoppten Dienst wie `nginx` gibt es `FAIL: nginx is down` aus und endet mit 1."
  ],
  "la": [
   "Scaena 2: Probatio valetudinis",
   "Crea scriptum exsecutabile `~/healthcheck.sh`. Pro servitio currenti ut `ssh` scribit `OK: ssh is running` et cum 0 exit. Pro servitio cessato ut `nginx` scribit `FAIL: nginx is down` et cum 1 exit."
  ],
  "th": [
   "สถานการณ์ที่ 2: การตรวจสุขภาพ",
   "สร้างสคริปต์ที่รันได้ `~/healthcheck.sh` สำหรับบริการที่ทำงานอยู่ เช่น `ssh` ให้พิมพ์ `OK: ssh is running` และออกด้วย 0 สำหรับบริการที่หยุดอยู่ เช่น `nginx` ให้พิมพ์ `FAIL: nginx is down` และออกด้วย 1"
  ],
  "ja": [
   "シナリオ 2: ヘルスチェック",
   "実行可能なスクリプト `~/healthcheck.sh` を作ってください。`ssh` のように動いているサービスでは `OK: ssh is running` を表示して 0 で終了し、`nginx` のように止まっているサービスでは `FAIL: nginx is down` を表示して 1 で終了します。"
  ],
  "zh": [
   "场景 2：健康检查",
   "创建可执行脚本 `~/healthcheck.sh`。对于正在运行的服务，比如 `ssh`，它输出 `OK: ssh is running` 并以 0 退出。对于已停止的服务，比如 `nginx`，它输出 `FAIL: nginx is down` 并以 1 退出。"
  ]
 },
 "c7-sc-blocker": {
  "es": [
   "Escenario 3: El bloqueador automático",
   "Crea el script ejecutable `~/blocker.sh` que bloquee con `ufw deny from` cada dirección con 3 o más líneas `Failed password` en `/var/log/auth.log`, y ejecútalo con `sudo`. No bloquees `198.51.100.7` ni `192.168.1.20`."
  ],
  "de": [
   "Szenario 3: Der automatische Blocker",
   "Erstelle das ausführbare Skript `~/blocker.sh`, das jede Adresse mit 3 oder mehr `Failed password`-Zeilen in `/var/log/auth.log` mit `ufw deny from` sperrt, und starte es mit `sudo`. Sperre weder `198.51.100.7` noch `192.168.1.20`."
  ],
  "la": [
   "Scaena 3: Obstructor automaticus",
   "Crea scriptum exsecutabile `~/blocker.sh` quod omnem inscriptionem cum 3 aut pluribus lineis `Failed password` in `/var/log/auth.log` obstruat cum `ufw deny from`, et age id cum `sudo`. Noli obstruere `198.51.100.7` neque `192.168.1.20`."
  ],
  "th": [
   "สถานการณ์ที่ 3: ตัวบล็อกอัตโนมัติ",
   "สร้างสคริปต์ที่รันได้ `~/blocker.sh` ที่บล็อกทุกที่อยู่ซึ่งมีบรรทัด `Failed password` ตั้งแต่ 3 บรรทัดขึ้นไปใน `/var/log/auth.log` โดยใช้ `ufw deny from` แล้วรันด้วย `sudo` อย่าบล็อก `198.51.100.7` หรือ `192.168.1.20`"
  ],
  "ja": [
   "シナリオ 3: 自動ブロッカー",
   "`/var/log/auth.log` の中に `Failed password` の行が 3 行以上あるアドレスを、`ufw deny from` ですべてブロックする実行可能なスクリプト `~/blocker.sh` を作り、`sudo` で実行してください。`198.51.100.7` と `192.168.1.20` はブロックしないでください。"
  ],
  "zh": [
   "场景 3：自动封锁器",
   "创建可执行脚本 `~/blocker.sh`，用 `ufw deny from` 封锁 `/var/log/auth.log` 中有 3 行或更多 `Failed password` 的每个地址，并用 `sudo` 运行它。不要封锁 `198.51.100.7` 或 `192.168.1.20`。"
  ]
 },
 "exam-7": {
  "es": [
   "Cuestionario: Scripts de shell",
   ""
  ],
  "de": [
   "Quiz: Shell-Skripte",
   ""
  ],
  "la": [
   "Quaestiuncula: Scripta testae",
   ""
  ],
  "th": [
   "แบบทดสอบ: เชลล์สคริปต์",
   ""
  ],
  "ja": [
   "クイズ：シェルスクリプト",
   ""
  ],
  "zh": [
   "测验：Shell 脚本",
   ""
  ]
 }
};
export const B7 = {
 "c7-first": {
  "es": "Un script es un archivo de texto con comandos que el shell ejecuta uno tras otro, así que todo lo que puedes escribir a mano se puede guardar y repetir. Sin un editor puedes construir un archivo línea a línea con `echo` entre comillas simples y las redirecciones del Capítulo 2, donde `>` crea el archivo y `>>` añade una línea al final. La primera línea de un script suele ser `#!/bin/bash`, llamada shebang, que le dice al sistema qué programa debe ejecutar el archivo. Cualquier otra línea que empiece por `#` es un comentario que el shell ignora, así que úsalos para explicar tu trabajo. Un archivo nuevo todavía no puede ejecutarse, por eso le das el permiso de ejecución con `chmod +x hello.sh`. Después lo lanzas con `./hello.sh`, donde `./` le indica al shell que busque en la carpeta actual, porque escribir solo `hello.sh` falla con command not found. También puedes ejecutar un script sin ese permiso pasándoselo al shell con `bash hello.sh`.",
  "de": "Ein Skript ist eine einfache Textdatei mit Befehlen, die die Shell nacheinander ausführt, sodass alles, was du von Hand eintippen kannst, gespeichert und wiederholt werden kann. Ohne Editor kannst du eine Datei Zeile für Zeile mit `echo` in einfachen Anführungszeichen und den Umleitungen aus Kapitel 2 aufbauen, wobei `>` die Datei anlegt und `>>` am Ende eine Zeile anhängt. Die erste Zeile eines Skripts ist meist `#!/bin/bash`, der sogenannte Shebang, der dem System sagt, welches Programm die Datei ausführen soll. Jede andere Zeile, die mit `#` beginnt, ist ein Kommentar, den die Shell ignoriert, also nutze Kommentare, um deine Arbeit zu erklären. Eine neue Datei darf noch nicht laufen, deshalb gibst du ihr mit `chmod +x hello.sh` das Ausführungsrecht. Danach startest du sie mit `./hello.sh`, wobei `./` der Shell sagt, im aktuellen Ordner zu suchen, denn die Eingabe von nur `hello.sh` scheitert mit command not found. Du kannst ein Skript auch ohne dieses Recht ausführen, indem du es mit `bash hello.sh` an die Shell übergibst.",
  "la": "Scriptum est tabula textus simplex cum imperiis, quae testa alterum post alterum exsequitur, ita ut omne quod manu scribere potes servari et repeti possit. Sine editore tabulam lineam per lineam aedificare potes cum `echo` inter virgulas singulas et redirectionibus ex Capite 2, ubi `>` tabulam incipit et `>>` lineam in fine addit. Prima linea scripti plerumque est `#!/bin/bash`, quae shebang vocatur et systemati dicit quod programma tabulam agere debeat. Quaevis alia linea quae a `#` incipit est commentarium quod testa neglegit, itaque commentariis utere ad laborem tuum explicandum. Tabula nova nondum agi potest, quare ei permissionem exsequendi das cum `chmod +x hello.sh`. Deinde id incipis cum `./hello.sh`, ubi `./` testae dicit ut in plica praesenti quaerat, quia `hello.sh` solum scribere deficit cum command not found. Scriptum etiam sine illa permissione agere potes, si id testae tradis cum `bash hello.sh`.",
  "th": "สคริปต์คือไฟล์ข้อความธรรมดาที่เก็บคำสั่งซึ่งเชลล์จะรันทีละคำสั่ง ดังนั้นทุกอย่างที่พิมพ์ด้วยมือได้ก็บันทึกและทำซ้ำได้ ถ้าไม่มีตัวแก้ไข คุณสร้างไฟล์ทีละบรรทัดได้ด้วย `echo` ในเครื่องหมายอัญประกาศเดี่ยวและการเปลี่ยนเส้นทางจากบทที่ 2 โดย `>` เริ่มไฟล์และ `>>` เพิ่มบรรทัดต่อท้าย บรรทัดแรกของสคริปต์มักเป็น `#!/bin/bash` เรียกว่า shebang ซึ่งบอกระบบว่าโปรแกรมใดควรรันไฟล์นี้ บรรทัดอื่นที่ขึ้นต้นด้วย `#` เป็นคอมเมนต์ที่เชลล์ข้าม จึงควรใช้คอมเมนต์อธิบายงานของคุณ ไฟล์ใหม่ยังรันไม่ได้ คุณจึงให้สิทธิ์การรันด้วย `chmod +x hello.sh` จากนั้นเริ่มด้วย `./hello.sh` โดย `./` บอกเชลล์ให้มองในโฟลเดอร์ปัจจุบัน เพราะการพิมพ์แค่ `hello.sh` จะล้มเหลวด้วย command not found คุณยังรันสคริปต์โดยไม่มีสิทธิ์นั้นได้ด้วยการส่งให้เชลล์ผ่าน `bash hello.sh`",
  "ja": "スクリプトは、シェルが順番に実行するコマンドを並べただけのテキストファイルなので、手で入力できるものは何でも保存して繰り返せます。エディターがなくても、単一引用符で囲んだ `echo` と第 2 章のリダイレクトを使えばファイルを 1 行ずつ作れ、`>` はファイルを新規に作り、`>>` は末尾に 1 行を追加します。スクリプトの最初の行はたいてい `#!/bin/bash` で、これはシバンと呼ばれ、どのプログラムでこのファイルを実行するかをシステムに伝えます。`#` で始まるそれ以外の行はシェルが無視するコメントなので、作業の説明に使いましょう。新しいファイルはまだ実行できないため、`chmod +x hello.sh` で実行権限を与えます。そのあと `./hello.sh` で起動し、`./` は現在のフォルダーを探すようシェルに伝えるもので、`hello.sh` とだけ入力すると command not found で失敗します。権限がなくても、`bash hello.sh` のようにシェルに渡せばスクリプトを実行できます。",
  "zh": "脚本是一个纯文本文件，里面的命令由 shell 依次执行，所以凡是你能手工输入的内容都可以保存下来并重复使用。没有编辑器时，你可以用单引号里的 `echo` 加上第 2 章的重定向一行一行地构建文件，其中 `>` 新建文件，`>>` 在末尾追加一行。脚本的第一行通常是 `#!/bin/bash`，称为 shebang，它告诉系统用哪个程序来运行这个文件。其他以 `#` 开头的行都是注释，shell 会忽略它们，所以请用注释来说明你的工作。新文件还不允许运行，所以要用 `chmod +x hello.sh` 给它执行权限。然后用 `./hello.sh` 启动它，其中的 `./` 告诉 shell 到当前文件夹里查找，因为只输入 `hello.sh` 会以 command not found 失败。没有这个权限时，你也可以用 `bash hello.sh` 把脚本交给 shell 来运行。"
 },
 "c7-vars": {
  "es": "Las variables permiten que un script guarde un valor una vez y lo use muchas veces, lo que facilita cambiarlo más tarde. Se crea una con `NAME=value`, y no puede haber espacios alrededor del signo igual. Para leerla pones un signo de dólar delante, de modo que `echo $NAME` muestra el valor guardado. Las comillas dobles siguen permitiendo que las variables se expandan, como en `echo \"Server: $SERVER\"`, mientras que las comillas simples muestran el texto exactamente como lo escribiste y detienen la expansión. El shell también ofrece variables ya preparadas como `$USER` para tu nombre, `$HOME` para tu carpeta personal y `$PWD` para la carpeta actual. La salida de un comando también se puede guardar con `$(command)`, así que `TODAY=$(date +%F)` guarda la fecha de hoy. Las variables de la terminal solo viven en esa sesión, por eso lo habitual es definirlas al principio del script, y recuerda usar comillas simples cuando escribas en un archivo una línea que contenga un signo de dólar.",
  "de": "Variablen lassen ein Skript einen Wert einmal speichern und oft verwenden, wodurch sich Skripte später leicht ändern lassen. Du legst eine mit `NAME=value` an, und um das Gleichheitszeichen dürfen keine Leerzeichen stehen. Du liest sie, indem du ein Dollarzeichen davorsetzt, sodass `echo $NAME` den gespeicherten Wert ausgibt. Doppelte Anführungszeichen erlauben weiterhin das Ersetzen von Variablen, etwa in `echo \"Server: $SERVER\"`, während einfache Anführungszeichen den Text genau so ausgeben, wie er getippt wurde, und die Ersetzung verhindern. Die Shell liefert auch fertige Variablen wie `$USER` für deinen Namen, `$HOME` für deinen Home-Ordner und `$PWD` für den aktuellen Ordner. Auch die Ausgabe eines Befehls lässt sich mit `$(command)` speichern, sodass `TODAY=$(date +%F)` das heutige Datum ablegt. Variablen aus dem Terminal gibt es nur in dieser Sitzung, deshalb setzt man sie üblicherweise am Anfang des Skripts, und denke an einfache Anführungszeichen, wenn du eine Zeile mit einem Dollarzeichen in eine Datei schreibst.",
  "la": "Variabiles scripto permittunt ut valorem semel servet et saepe adhibeat, quo scripta postea facile mutantur. Variabilem creas cum `NAME=value`, et circa signum aequalitatis spatia esse non debent. Eam legis si signum dollarii ante ponis, itaque `echo $NAME` valorem servatum ostendit. Virgulae duplices variabiles adhuc expandi sinunt, ut in `echo \"Server: $SERVER\"`, dum virgulae singulae textum ostendunt prorsus ut scriptus est et expansionem prohibent. Testa etiam variabiles paratas praebet, ut `$USER` pro nomine tuo, `$HOME` pro plica domestica, et `$PWD` pro plica praesenti. Exitus imperii etiam servari potest cum `$(command)`, itaque `TODAY=$(date +%F)` diem hodiernum servat. Variabiles ex terminali tantum in illa sessione vivunt, quare mos est eas in principio scripti ponere, et memento virgulas singulas adhibere cum lineam cum signo dollarii in tabulam scribis.",
  "th": "ตัวแปรช่วยให้สคริปต์เก็บค่าไว้ครั้งเดียวแล้วใช้ได้หลายครั้ง ทำให้แก้สคริปต์ภายหลังได้ง่าย คุณสร้างตัวแปรด้วย `NAME=value` และห้ามมีช่องว่างรอบเครื่องหมายเท่ากับ คุณอ่านค่าโดยใส่เครื่องหมายดอลลาร์ไว้ข้างหน้า ดังนั้น `echo $NAME` จะพิมพ์ค่าที่เก็บไว้ เครื่องหมายอัญประกาศคู่ยังให้ตัวแปรถูกแทนค่าได้ เช่นใน `echo \"Server: $SERVER\"` ส่วนอัญประกาศเดี่ยวจะพิมพ์ข้อความตามที่พิมพ์ทุกประการและไม่แทนค่า เชลล์ยังมีตัวแปรสำเร็จรูป เช่น `$USER` สำหรับชื่อของคุณ `$HOME` สำหรับโฮมโฟลเดอร์ และ `$PWD` สำหรับโฟลเดอร์ปัจจุบัน เอาต์พุตของคำสั่งก็เก็บได้ด้วย `$(command)` ดังนั้น `TODAY=$(date +%F)` จะเก็บวันที่ของวันนี้ ตัวแปรจากเทอร์มินัลอยู่ได้แค่ในเซสชันนั้น วิธีปกติจึงคือตั้งไว้ที่ต้นสคริปต์ และอย่าลืมใช้อัญประกาศเดี่ยวเมื่อเขียนบรรทัดที่มีเครื่องหมายดอลลาร์ลงไฟล์",
  "ja": "変数を使うと、スクリプトは値を一度だけ保存して何度も使えるので、あとで変更しやすくなります。変数は `NAME=value` で作り、等号の前後にスペースを入れてはいけません。読むときは前にドル記号を付けるので、`echo $NAME` は保存した値を表示します。二重引用符の中でも `echo \"Server: $SERVER\"` のように変数は展開されますが、単一引用符では入力したとおりに表示され、展開は行われません。シェルには、自分の名前を表す `$USER`、ホームフォルダーを表す `$HOME`、現在のフォルダーを表す `$PWD` のような用意された変数もあります。コマンドの出力も `$(command)` で保存でき、`TODAY=$(date +%F)` は今日の日付を保存します。ターミナルで作った変数はそのセッションの間しか残らないので、スクリプトの先頭で設定するのが普通で、ドル記号を含む行をファイルに書くときは単一引用符を使うのを忘れないでください。",
  "zh": "变量让脚本只需保存一次值就能多次使用，这样以后修改脚本会很容易。你用 `NAME=value` 创建变量，等号两边不能有空格。读取时在前面加一个美元符号，所以 `echo $NAME` 会输出保存的值。双引号里变量仍然会被展开，例如 `echo \"Server: $SERVER\"`，而单引号会原样输出文字，并且不进行展开。shell 还提供现成的变量，比如表示你名字的 `$USER`、表示主文件夹的 `$HOME` 和表示当前文件夹的 `$PWD`。命令的输出也可以用 `$(command)` 保存，所以 `TODAY=$(date +%F)` 会保存今天的日期。在终端里创建的变量只在那次会话中有效，因此通常的做法是在脚本开头设置它们，而且把含有美元符号的行写入文件时，记得使用单引号。"
 },
 "c7-args": {
  "es": "Los scripts se vuelven mucho más útiles cuando aceptan datos de entrada, que das como argumentos después del nombre del script, por ejemplo `./greet.sh Maria`. Dentro del script, `$1` es el primer argumento, `$2` es el segundo, y así sucesivamente. La variable `$#` contiene el número de argumentos y `$@` representa todos juntos. El nombre `$0` es el nombre del propio script. Si falta un argumento, su variable simplemente está vacía, algo que resolverás con condiciones en la próxima lección. Ten cuidado de usar comillas simples cuando escribas una línea con `$1` en un archivo con `echo`, porque si no tu shell actual sustituye `$1` por nada antes de guardar la línea. Los argumentos convierten un script en una herramienta que funciona con cualquier archivo, nombre o servidor que le entregues.",
  "de": "Skripte werden viel nützlicher, wenn sie Eingaben annehmen, die du als Argumente hinter dem Skriptnamen übergibst, zum Beispiel `./greet.sh Maria`. Im Skript ist `$1` das erste Argument, `$2` das zweite und so weiter. Die Variable `$#` enthält die Anzahl der Argumente, und `$@` steht für alle zusammen. Der Name `$0` ist der Name des Skripts selbst. Fehlt ein Argument, ist seine Variable einfach leer, womit du dich in der nächsten Lektion mit Bedingungen befassen wirst. Achte darauf, einfache Anführungszeichen zu benutzen, wenn du mit `echo` eine Zeile mit `$1` in eine Datei schreibst, denn sonst ersetzt deine aktuelle Shell `$1` durch nichts, bevor die Zeile gespeichert wird. Argumente machen aus einem Skript ein Werkzeug, das mit jeder Datei, jedem Namen und jedem Server arbeitet, den du ihm übergibst.",
  "la": "Scripta multo utiliora fiunt cum introitum accipiunt, quem argumenta post nomen scripti das, ut `./greet.sh Maria`. Intra scriptum `$1` est primum argumentum, `$2` est secundum, et ita porro. Variabilis `$#` numerum argumentorum tenet, et `$@` omnia simul significat. Nomen `$0` est nomen ipsius scripti. Si argumentum deest, variabilis eius simpliciter vacua est, quod in lectione proxima cum condicionibus tractabis. Cave ut virgulas singulas adhibeas cum lineam cum `$1` per `echo` in tabulam scribis, aliter testa tua praesens `$1` pro nihilo substituit antequam linea servatur. Argumenta scriptum unum in instrumentum mutant quod cum omni tabula, nomine, aut servitore laborat quem ei das.",
  "th": "สคริปต์มีประโยชน์มากขึ้นเมื่อรับข้อมูลเข้าได้ ซึ่งคุณส่งเป็นอาร์กิวเมนต์หลังชื่อสคริปต์ เช่น `./greet.sh Maria` ภายในสคริปต์ `$1` คืออาร์กิวเมนต์แรก `$2` คืออาร์กิวเมนต์ที่สอง และเป็นเช่นนี้ต่อไป ตัวแปร `$#` เก็บจำนวนอาร์กิวเมนต์ และ `$@` หมายถึงทั้งหมดรวมกัน ชื่อ `$0` คือชื่อของสคริปต์เอง ถ้าขาดอาร์กิวเมนต์ ตัวแปรของมันก็จะว่างเปล่า ซึ่งคุณจะจัดการด้วยเงื่อนไขในบทเรียนถัดไป โปรดใช้อัญประกาศเดี่ยวเมื่อเขียนบรรทัดที่มี `$1` ลงไฟล์ด้วย `echo` มิฉะนั้นเชลล์ปัจจุบันของคุณจะแทน `$1` ด้วยค่าว่างก่อนบันทึกบรรทัด อาร์กิวเมนต์ทำให้สคริปต์เดียวกลายเป็นเครื่องมือที่ใช้ได้กับทุกไฟล์ ทุกชื่อ หรือทุกเซิร์ฟเวอร์ที่คุณส่งให้",
  "ja": "スクリプトは入力を受け取れるとはるかに便利になり、その入力は `./greet.sh Maria` のようにスクリプト名の後ろに引数として渡します。スクリプトの中では、`$1` が 1 番目の引数、`$2` が 2 番目の引数で、以降も同様です。変数 `$#` には引数の数が入り、`$@` はすべての引数をまとめて表します。名前 `$0` はスクリプト自身の名前です。引数が足りないときはその変数が空になるだけで、これは次のレッスンで条件を使って扱います。`$1` を含む行を `echo` でファイルに書くときは単一引用符を使うよう注意してください。そうしないと、行が保存される前に今のシェルが `$1` を空に置き換えてしまいます。引数のおかげで、1 つのスクリプトが、渡したどんなファイルや名前やサーバーにも使える道具になります。",
  "zh": "脚本能接收输入时会有用得多，输入以参数的形式写在脚本名后面，比如 `./greet.sh Maria`。在脚本里，`$1` 是第一个参数，`$2` 是第二个参数，依此类推。变量 `$#` 保存参数的个数，`$@` 代表所有参数的整体。名称 `$0` 是脚本自己的名字。如果缺少某个参数，它的变量就是空的，你会在下一课用条件来处理这种情况。用 `echo` 把含有 `$1` 的行写入文件时，要注意使用单引号，否则当前 shell 会在保存这一行之前把 `$1` 替换成空。参数把一个脚本变成了可以处理你交给它的任何文件、名字或服务器的工具。"
 },
 "c7-if": {
  "es": "Los scripts deciden qué hacer con una sentencia `if`, que ejecuta comandos solo cuando una condición es verdadera. La condición suele escribirse entre corchetes con espacios dentro, como `[ -f report.txt ]`, que es verdadera cuando ese archivo existe. Las pruebas de archivo más útiles son `-f` para un archivo, `-d` para una carpeta, `-e` para cualquier cosa que exista y `-r` para un archivo legible. El texto se compara con `=` y `!=`, y los números con `-eq`, `-gt` y `-lt`, como en `[ \"$1\" = \"yes\" ]` o `[ $COUNT -gt 3 ]`. La forma completa es `if CONDITION; then COMMANDS; else COMMANDS; fi`, y todo `if` debe terminar con `fi`. En un archivo de script puedes poner cada parte en su propia línea, pero una sola línea con puntos y coma también funciona. Pon siempre las variables entre comillas dobles dentro de los corchetes, porque una variable vacía rompería la prueba de otro modo.",
  "de": "Skripte entscheiden mit einer `if`-Anweisung, was zu tun ist, und sie führt Befehle nur aus, wenn eine Bedingung wahr ist. Die Bedingung steht meist in eckigen Klammern mit Leerzeichen darin, etwa `[ -f report.txt ]`, was wahr ist, wenn diese Datei existiert. Nützliche Dateitests sind `-f` für eine Datei, `-d` für einen Ordner, `-e` für alles, was existiert, und `-r` für eine lesbare Datei. Text vergleicht man mit `=` und `!=`, Zahlen mit `-eq`, `-gt` und `-lt`, wie in `[ \"$1\" = \"yes\" ]` oder `[ $COUNT -gt 3 ]`. Die vollständige Form lautet `if CONDITION; then COMMANDS; else COMMANDS; fi`, und jedes `if` muss mit `fi` enden. In einer Skriptdatei kannst du jeden Teil in eine eigene Zeile setzen, aber eine einzelne Zeile mit Semikolons funktioniert genauso. Setze Variablen innerhalb der Klammern immer in doppelte Anführungszeichen, weil eine leere Variable den Test sonst zerstören würde.",
  "la": "Scripta decernunt quid agant cum sententia `if`, quae imperia tantum exsequitur cum condicio vera est. Condicio plerumque inter uncos quadratos cum spatiis intus scribitur, ut `[ -f report.txt ]`, quod verum est cum illa tabula exstat. Probationes utiles tabularum sunt `-f` pro tabula, `-d` pro plica, `-e` pro omni quod exstat, et `-r` pro tabula legibili. Textus cum `=` et `!=` comparatur, numeri cum `-eq`, `-gt` et `-lt`, ut in `[ \"$1\" = \"yes\" ]` aut `[ $COUNT -gt 3 ]`. Forma plena est `if CONDITION; then COMMANDS; else COMMANDS; fi`, et omnis `if` cum `fi` finiri debet. In tabula scripti singulas partes in sua linea ponere potes, sed una linea cum punctis et commatis etiam valet. Variabiles intra uncos semper inter virgulas duplices pone, quia variabilis vacua probationem aliter frangeret.",
  "th": "สคริปต์ตัดสินใจว่าจะทำอะไรด้วยคำสั่ง `if` ซึ่งรันคำสั่งเฉพาะเมื่อเงื่อนไขเป็นจริง เงื่อนไขมักเขียนในวงเล็บเหลี่ยมโดยมีช่องว่างข้างใน เช่น `[ -f report.txt ]` ซึ่งเป็นจริงเมื่อไฟล์นั้นมีอยู่ การทดสอบไฟล์ที่มีประโยชน์ได้แก่ `-f` สำหรับไฟล์ `-d` สำหรับโฟลเดอร์ `-e` สำหรับสิ่งใดก็ตามที่มีอยู่ และ `-r` สำหรับไฟล์ที่อ่านได้ ข้อความเปรียบเทียบด้วย `=` และ `!=` ส่วนตัวเลขใช้ `-eq` `-gt` และ `-lt` เช่น `[ \"$1\" = \"yes\" ]` หรือ `[ $COUNT -gt 3 ]` รูปแบบเต็มคือ `if CONDITION; then COMMANDS; else COMMANDS; fi` และทุก `if` ต้องจบด้วย `fi` ในไฟล์สคริปต์คุณวางแต่ละส่วนในบรรทัดของตัวเองได้ แต่บรรทัดเดียวที่คั่นด้วยเซมิโคลอนก็ใช้ได้เช่นกัน ควรใส่ตัวแปรในอัญประกาศคู่ภายในวงเล็บเหลี่ยมเสมอ เพราะตัวแปรว่างจะทำให้การทดสอบพัง",
  "ja": "スクリプトは `if` 文で何をするかを決め、条件が真のときだけコマンドを実行します。条件は、たいてい `[ -f report.txt ]` のように内側にスペースを入れた角かっこで書き、このファイルが存在すれば真になります。便利なファイルテストは、ファイルなら `-f`、フォルダーなら `-d`、存在するものなら何でも `-e`、読めるファイルなら `-r` です。文字列は `=` と `!=` で、数値は `-eq`、`-gt`、`-lt` で比べ、`[ \"$1\" = \"yes\" ]` や `[ $COUNT -gt 3 ]` のように書きます。完全な形は `if CONDITION; then COMMANDS; else COMMANDS; fi` で、すべての `if` は `fi` で終えなければなりません。スクリプトファイルでは各部分を別の行に置けますが、セミコロンでつないだ 1 行でも動作します。角かっこの中の変数は必ず二重引用符で囲んでください。変数が空だと、そうしないとテストが壊れるからです。",
  "zh": "脚本用 `if` 语句决定做什么，只有条件为真时才执行命令。条件通常写在方括号里，括号内侧要有空格，比如 `[ -f report.txt ]`，当这个文件存在时为真。常用的文件测试有：`-f` 表示文件，`-d` 表示文件夹，`-e` 表示任何存在的东西，`-r` 表示可读的文件。文字用 `=` 和 `!=` 比较，数字用 `-eq`、`-gt` 和 `-lt` 比较，例如 `[ \"$1\" = \"yes\" ]` 或 `[ $COUNT -gt 3 ]`。完整形式是 `if CONDITION; then COMMANDS; else COMMANDS; fi`，每个 `if` 都必须以 `fi` 结束。在脚本文件里你可以把每个部分放在单独一行，但用分号连接的单行写法同样有效。方括号里的变量一定要加双引号，否则空变量会让测试出错。"
 },
 "c7-for": {
  "es": "Un bucle repite comandos, de modo que un trabajo que necesitaría veinte comandos ocupa solo unas pocas líneas. El bucle `for` se ejecuta una vez por cada elemento de una lista, como en `for NAME in web01 db01 web02; do echo \"Checking $NAME\"; done`. En cada vuelta la variable, aquí `NAME`, contiene el elemento actual, que lees con `$NAME`. La lista también puede venir de comodines, así que `for f in ~/projects/*.csv` recorre cada archivo CSV, o de un rango de números como `{1..5}`, o de la salida de un comando con `$(...)`. El bucle `while` se repite mientras una condición siga siendo verdadera, lo que resulta útil para contadores como `while [ $i -le 3 ]` junto con `i=$((i+1))`. Los paréntesis dobles calculan con números, así que `$((i+1))` suma uno a `i`. Asegúrate de que un bucle `while` siempre cambie algo que haga falsa su condición al final, porque un bucle que nunca se detiene se ejecutaría para siempre.",
  "de": "Eine Schleife wiederholt Befehle, sodass eine Aufgabe, die zwanzig Befehle bräuchte, nur wenige Zeilen kostet. Die `for`-Schleife läuft einmal für jedes Element einer Liste, wie in `for NAME in web01 db01 web02; do echo \"Checking $NAME\"; done`. In jeder Runde enthält die Variable, hier `NAME`, das aktuelle Element, das du mit `$NAME` liest. Die Liste kann auch aus Platzhaltern stammen, sodass `for f in ~/projects/*.csv` jede CSV-Datei durchgeht, oder aus einem Zahlenbereich wie `{1..5}`, oder aus der Ausgabe eines Befehls mit `$(...)`. Die `while`-Schleife wiederholt sich, solange eine Bedingung wahr bleibt, was für Zähler wie `while [ $i -le 3 ]` zusammen mit `i=$((i+1))` praktisch ist. Die doppelten Klammern rechnen mit Zahlen, sodass `$((i+1))` zu `i` eins addiert. Achte darauf, dass eine `while`-Schleife immer etwas verändert, das ihre Bedingung am Ende falsch macht, denn eine Schleife, die nie endet, würde ewig laufen.",
  "la": "Circuitus imperia repetit, itaque opus quod viginti imperia requireret paucis lineis perficitur. Circuitus `for` semel pro quoque elemento indicis currit, ut in `for NAME in web01 db01 web02; do echo \"Checking $NAME\"; done`. In quaque vice variabilis, hic `NAME`, elementum praesens tenet, quod cum `$NAME` legis. Index etiam ex signis generalibus venire potest, itaque `for f in ~/projects/*.csv` omnem tabulam CSV percurrit, aut ex serie numerorum ut `{1..5}`, aut ex exitu imperii cum `$(...)`. Circuitus `while` repetit dum condicio vera manet, quod utile est pro numeratoribus ut `while [ $i -le 3 ]` cum `i=$((i+1))`. Uncae duplices cum numeris computant, itaque `$((i+1))` unum ad `i` addit. Cura ut circuitus `while` semper aliquid mutet quod condicionem eius tandem falsam faciat, quia circuitus qui numquam desinit in aeternum curreret.",
  "th": "ลูปทำคำสั่งซ้ำ ดังนั้นงานที่ต้องใช้ยี่สิบคำสั่งจึงใช้เพียงไม่กี่บรรทัด ลูป `for` ทำงานหนึ่งรอบต่อทุกรายการในลิสต์ เช่นใน `for NAME in web01 db01 web02; do echo \"Checking $NAME\"; done` ในแต่ละรอบ ตัวแปร ซึ่งในที่นี้คือ `NAME` จะเก็บรายการปัจจุบัน ซึ่งอ่านด้วย `$NAME` ลิสต์อาจมาจากไวลด์การ์ดก็ได้ ดังนั้น `for f in ~/projects/*.csv` จะไล่ทุกไฟล์ CSV หรือมาจากช่วงตัวเลขเช่น `{1..5}` หรือมาจากเอาต์พุตของคำสั่งด้วย `$(...)` ลูป `while` ทำซ้ำตราบใดที่เงื่อนไขยังเป็นจริง ซึ่งสะดวกสำหรับตัวนับ เช่น `while [ $i -le 3 ]` ร่วมกับ `i=$((i+1))` วงเล็บคู่ใช้คำนวณตัวเลข ดังนั้น `$((i+1))` บวกหนึ่งให้ `i` ตรวจให้แน่ใจว่าลูป `while` เปลี่ยนบางอย่างที่ทำให้เงื่อนไขเป็นเท็จในที่สุดเสมอ เพราะลูปที่ไม่หยุดจะทำงานไปตลอดกาล",
  "ja": "ループはコマンドを繰り返すので、20 個のコマンドが必要な作業でも数行で済みます。`for` ループはリストの項目ごとに 1 回ずつ実行され、`for NAME in web01 db01 web02; do echo \"Checking $NAME\"; done` のように書きます。各回で変数（ここでは `NAME`）に現在の項目が入り、`$NAME` で読めます。リストはワイルドカードからも作れるので `for f in ~/projects/*.csv` はすべての CSV ファイルを順にたどり、`{1..5}` のような数の範囲や、`$(...)` によるコマンドの出力からも作れます。`while` ループは条件が真である間繰り返し、`while [ $i -le 3 ]` と `i=$((i+1))` を組み合わせるカウンターに便利です。二重の丸かっこは数値を計算するので、`$((i+1))` は `i` に 1 を足します。`while` ループは最後に条件を偽にする何かを必ず変えるようにしてください。止まらないループは永遠に動き続けてしまうからです。",
  "zh": "循环会重复执行命令，所以一项需要二十条命令的工作只要几行就够了。`for` 循环对列表中的每一项各运行一次，例如 `for NAME in web01 db01 web02; do echo \"Checking $NAME\"; done`。每一轮里变量（这里是 `NAME`）保存当前这一项，用 `$NAME` 读取。列表也可以来自通配符，所以 `for f in ~/projects/*.csv` 会遍历每个 CSV 文件，也可以来自像 `{1..5}` 这样的数字范围，或者来自 `$(...)` 得到的命令输出。`while` 循环在条件保持为真时不断重复，适合 `while [ $i -le 3 ]` 配合 `i=$((i+1))` 这样的计数器。双层圆括号用来做数字运算，所以 `$((i+1))` 会让 `i` 加一。要确保 `while` 循环总会改变某些东西，使条件最终变为假，因为永不停止的循环会一直运行下去。"
 },
 "c7-exit": {
  "es": "Todo comando termina con un código de salida, un número que le dice al shell si funcionó, donde 0 significa éxito y cualquier otro número significa fallo. Puedes ver el código del último comando en la variable `$?`, así que `grep root /etc/passwd` seguido de `echo $?` muestra 0, mientras que una búsqueda que no encuentra nada muestra 1. El operador `&&` ejecuta el siguiente comando solo si el anterior tuvo éxito, como en `mkdir backup && echo created`. El operador `||` ejecuta el siguiente comando solo si el anterior falló, como en `ls /nonexistent || echo missing`. Tus propios scripts informan de un resultado con `exit 0` para el éxito o `exit 1` para un problema, y quien los llama lo lee con `$?`. Un script termina en su primer `exit`, así que el patrón habitual es mostrar un mensaje de error y salir con un código distinto de cero. Las herramientas de monitorización y cron dependen de estos códigos, y por eso un script que siempre sale con 0 puede ocultar fallos reales.",
  "de": "Jeder Befehl endet mit einem Exit-Code, einer Zahl, die der Shell sagt, ob er funktioniert hat, wobei 0 Erfolg bedeutet und jede andere Zahl einen Fehler. Den Code des letzten Befehls siehst du in der Variable `$?`, sodass `grep root /etc/passwd` gefolgt von `echo $?` 0 ausgibt, während eine Suche ohne Treffer 1 ausgibt. Der Operator `&&` führt den nächsten Befehl nur aus, wenn der vorherige erfolgreich war, wie in `mkdir backup && echo created`. Der Operator `||` führt den nächsten Befehl nur aus, wenn der vorherige fehlgeschlagen ist, wie in `ls /nonexistent || echo missing`. Deine eigenen Skripte melden ein Ergebnis mit `exit 0` für Erfolg oder `exit 1` für ein Problem, und der Aufrufer liest es mit `$?`. Ein Skript endet beim ersten `exit`, deshalb ist das übliche Muster, eine Fehlermeldung auszugeben und dann mit einem Code ungleich null zu beenden. Überwachungswerkzeuge und cron hängen von diesen Codes ab, weshalb ein Skript, das immer mit 0 endet, echte Fehler verbergen kann.",
  "la": "Omne imperium codice exitus finitur, numero qui testae dicit utrum functum sit, ubi 0 successum significat et quivis alius numerus defectum. Codicem ultimi imperii in variabili `$?` vides, itaque `grep root /etc/passwd` et deinde `echo $?` 0 ostendit, dum quaestio quae nihil invenit 1 ostendit. Operator `&&` imperium sequens tantum exsequitur si prius successit, ut in `mkdir backup && echo created`. Operator `||` imperium sequens tantum exsequitur si prius defecit, ut in `ls /nonexistent || echo missing`. Scripta tua eventum nuntiant cum `exit 0` pro successu aut `exit 1` pro problemate, et qui vocat eum cum `$?` legit. Scriptum ad primum `exit` finitur, itaque mos est nuntium erroris scribere et deinde cum codice non nullo exire. Instrumenta custodiae et cron ab his codicibus pendent, quare scriptum quod semper cum 0 exit defectus veros celare potest.",
  "th": "ทุกคำสั่งจบด้วยรหัสออก ซึ่งเป็นตัวเลขที่บอกเชลล์ว่าทำงานสำเร็จหรือไม่ โดย 0 หมายถึงสำเร็จ และตัวเลขอื่นหมายถึงล้มเหลว คุณดูรหัสของคำสั่งสุดท้ายได้ในตัวแปร `$?` ดังนั้น `grep root /etc/passwd` ตามด้วย `echo $?` จะพิมพ์ 0 ส่วนการค้นหาที่ไม่พบอะไรจะพิมพ์ 1 ตัวดำเนินการ `&&` รันคำสั่งถัดไปเฉพาะเมื่อคำสั่งก่อนหน้าสำเร็จ เช่น `mkdir backup && echo created` ตัวดำเนินการ `||` รันคำสั่งถัดไปเฉพาะเมื่อคำสั่งก่อนหน้าล้มเหลว เช่น `ls /nonexistent || echo missing` สคริปต์ของคุณรายงานผลด้วย `exit 0` เมื่อสำเร็จหรือ `exit 1` เมื่อมีปัญหา และผู้เรียกอ่านได้ด้วย `$?` สคริปต์จบที่ `exit` แรก รูปแบบปกติจึงคือพิมพ์ข้อความผิดพลาดแล้วออกด้วยรหัสที่ไม่ใช่ศูนย์ เครื่องมือเฝ้าระวังและ cron พึ่งพารหัสเหล่านี้ จึงทำให้สคริปต์ที่ออกด้วย 0 เสมออาจซ่อนความล้มเหลวจริงไว้",
  "ja": "すべてのコマンドは終了コードで終わり、これはうまくいったかどうかをシェルに伝える数字で、0 は成功、それ以外は失敗を意味します。直前のコマンドのコードは変数 `$?` で見られるので、`grep root /etc/passwd` のあとに `echo $?` を実行すると 0 が表示され、何も見つからない検索では 1 が表示されます。演算子 `&&` は前のコマンドが成功したときだけ次のコマンドを実行し、`mkdir backup && echo created` のように使います。演算子 `||` は前のコマンドが失敗したときだけ次のコマンドを実行し、`ls /nonexistent || echo missing` のように使います。自作のスクリプトは、成功なら `exit 0`、問題があれば `exit 1` で結果を伝え、呼び出し側は `$?` で読み取ります。スクリプトは最初の `exit` で終わるので、エラーメッセージを表示してからゼロ以外のコードで終了するのが定番です。監視ツールや cron はこれらのコードに頼っているため、常に 0 で終わるスクリプトは本当の失敗を隠してしまうことがあります。",
  "zh": "每个命令结束时都有一个退出码，这个数字告诉 shell 命令是否成功，0 表示成功，其他数字表示失败。你可以在变量 `$?` 里看到上一条命令的退出码，所以 `grep root /etc/passwd` 之后执行 `echo $?` 会输出 0，而什么也没找到的搜索会输出 1。运算符 `&&` 只有在前一条命令成功时才运行下一条命令，例如 `mkdir backup && echo created`。运算符 `||` 只有在前一条命令失败时才运行下一条命令，例如 `ls /nonexistent || echo missing`。你自己的脚本用 `exit 0` 表示成功，用 `exit 1` 表示出现问题，调用者通过 `$?` 读取。脚本在第一个 `exit` 处结束，所以通常的做法是先输出错误信息，再以非零代码退出。监控工具和 cron 都依赖这些退出码，所以总是以 0 退出的脚本可能会掩盖真正的故障。"
 },
 "c7-func": {
  "es": "Una función es un bloque de comandos con nombre que defines una vez y llamas tantas veces como quieras, lo que evita repetir código. La defines con `name() { commands; }` y la llamas simplemente escribiendo su nombre. Dentro de una función los argumentos funcionan como los argumentos de un script, así que `$1` es el primer valor que pasas al llamarla. Una función puede mostrar texto, que quien la llama puede capturar con `$(name arg)`, o puede terminar con `return 0` o `return 1` para indicar éxito o fallo. Las variables dentro de una función se comparten con el resto del script, a menos que las declares con `local`. La definición debe ir antes de la primera llamada, porque el shell lee un script de arriba abajo. Las funciones convierten un script largo en pequeños pasos con nombre que se leen casi como una descripción del trabajo.",
  "de": "Eine Funktion ist ein benannter Block von Befehlen, den du einmal definierst und dann beliebig oft aufrufst, wodurch du Wiederholungen im Code vermeidest. Du definierst sie mit `name() { commands; }` und rufst sie einfach auf, indem du ihren Namen schreibst. In einer Funktion funktionieren die Argumente wie Skriptargumente, sodass `$1` der erste Wert ist, den du beim Aufruf übergibst. Eine Funktion kann etwas ausgeben, was der Aufrufer mit `$(name arg)` abfangen kann, oder sie kann mit `return 0` oder `return 1` enden, um Erfolg oder Fehler zu melden. Variablen in einer Funktion werden mit dem Rest des Skripts geteilt, es sei denn, du deklarierst sie mit `local`. Die Definition muss vor dem ersten Aufruf stehen, weil die Shell ein Skript von oben nach unten liest. Funktionen machen aus einem langen Skript kleine benannte Schritte, die sich fast wie eine Beschreibung der Aufgabe lesen.",
  "la": "Functio est truncus imperiorum nominatus quem semel definis et deinde toties vocas quoties vis, quo repetitio codicis vitatur. Eam definis cum `name() { commands; }` et vocas simpliciter nomen eius scribendo. Intra functionem argumenta ut argumenta scripti agunt, itaque `$1` est primus valor quem vocans das. Functio exitum scribere potest, quem qui vocat cum `$(name arg)` capere potest, aut cum `return 0` vel `return 1` finiri potest ad successum aut defectum nuntiandum. Variabiles intra functionem cum reliquo scripto communes sunt, nisi eas cum `local` declaras. Definitio ante primam vocationem esse debet, quia testa scriptum a summo ad imum legit. Functiones scriptum longum in gradus parvos nominatos mutant, qui paene ut descriptio operis leguntur.",
  "th": "ฟังก์ชันคือบล็อกคำสั่งที่มีชื่อ ซึ่งคุณนิยามครั้งเดียวแล้วเรียกกี่ครั้งก็ได้ ทำให้ไม่ต้องเขียนโค้ดซ้ำ คุณนิยามด้วย `name() { commands; }` และเรียกใช้เพียงเขียนชื่อของมัน ภายในฟังก์ชัน อาร์กิวเมนต์ทำงานเหมือนอาร์กิวเมนต์ของสคริปต์ ดังนั้น `$1` คือค่าแรกที่คุณส่งเมื่อเรียก ฟังก์ชันพิมพ์เอาต์พุตได้ ซึ่งผู้เรียกจับได้ด้วย `$(name arg)` หรือจบด้วย `return 0` หรือ `return 1` เพื่อรายงานความสำเร็จหรือความล้มเหลว ตัวแปรภายในฟังก์ชันใช้ร่วมกับส่วนอื่นของสคริปต์ เว้นแต่คุณประกาศด้วย `local` การนิยามต้องมาก่อนการเรียกครั้งแรก เพราะเชลล์อ่านสคริปต์จากบนลงล่าง ฟังก์ชันเปลี่ยนสคริปต์ยาวให้เป็นขั้นตอนเล็กๆ ที่มีชื่อ ซึ่งอ่านแทบจะเหมือนคำอธิบายของงาน",
  "ja": "関数は名前の付いたコマンドのまとまりで、一度定義すれば何度でも呼び出せるので、コードの繰り返しを避けられます。`name() { commands; }` で定義し、名前を書くだけで呼び出します。関数の中では引数がスクリプトの引数と同じように働くので、`$1` は呼び出すときに渡す最初の値です。関数は出力を表示でき、呼び出し側は `$(name arg)` でそれを受け取れますし、`return 0` か `return 1` で終えて成功か失敗かを伝えることもできます。関数の中の変数は、`local` で宣言しない限りスクリプトの残りと共有されます。シェルはスクリプトを上から下へ読むので、定義は最初の呼び出しより前に置かなければなりません。関数を使うと、長いスクリプトが、仕事の説明のように読める小さな名前付きの手順に変わります。",
  "zh": "函数是一段有名字的命令块，你定义一次，就可以随时多次调用，从而避免重复代码。用 `name() { commands; }` 定义它，只要写出它的名字就能调用。在函数里，参数的用法和脚本参数一样，所以 `$1` 是你调用时传入的第一个值。函数可以输出内容，调用者可以用 `$(name arg)` 捕获它，也可以用 `return 0` 或 `return 1` 结束来报告成功或失败。函数里的变量与脚本的其余部分共享，除非你用 `local` 声明它们。定义必须出现在第一次调用之前，因为 shell 是从上到下读取脚本的。函数把一个长脚本变成有名字的小步骤，读起来几乎就像对这项工作的描述。"
 },
 "c7-backup": {
  "es": "Ahora puedes combinarlo todo en un script útil, y un ejemplo clásico es una copia de seguridad. El script guarda la fecha con `DATE=$(date +%F)`, que da un nombre como 2026-12-13, de modo que cada día tiene su propia carpeta. Crea la carpeta con `mkdir -p`, copia los archivos con `cp -r` e informa de lo que hizo. Las variables mantienen el script fácil de cambiar, porque el nombre de una carpeta se escribe en un solo lugar y se usa en todas partes. Un script así lo inicia cron automáticamente, usando el formato de programación del Capítulo 4. Cron se ejecuta sin tu terminal, así que la programación debe contener la ruta completa del script, y por eso `$HOME` es práctico, como en `echo \"0 2 * * * $HOME/mybackup.sh\"`. Después de instalar la programación con `crontab`, compruébala con `crontab -l`.",
  "de": "Jetzt kannst du alles zu einem nützlichen Skript verbinden, und ein klassisches Beispiel ist ein Backup. Das Skript speichert das Datum mit `DATE=$(date +%F)`, was einen Namen wie 2026-12-13 ergibt, sodass jeder Tag seinen eigenen Ordner bekommt. Es legt den Ordner mit `mkdir -p` an, kopiert die Dateien mit `cp -r` und meldet, was es getan hat. Variablen halten das Skript leicht änderbar, weil ein Ordnername an einer Stelle steht und überall verwendet wird. Ein solches Skript startet cron automatisch, und zwar mit dem Zeitplanformat aus Kapitel 4. Cron läuft ohne dein Terminal, deshalb muss der Zeitplan den vollständigen Pfad des Skripts enthalten, wofür `$HOME` praktisch ist, wie in `echo \"0 2 * * * $HOME/mybackup.sh\"`. Nachdem du den Zeitplan mit `crontab` installiert hast, prüfe ihn mit `crontab -l`.",
  "la": "Nunc omnia in scriptum utile coniungere potes, et exemplum classicum est copia tutelae. Scriptum diem servat cum `DATE=$(date +%F)`, quod nomen ut 2026-12-13 dat, ita ut quisque dies suam plicam habeat. Plicam creat cum `mkdir -p`, tabulas copiat cum `cp -r`, et nuntiat quid fecerit. Variabiles scriptum ad mutandum facile servant, quia nomen plicae uno loco scribitur et ubique adhibetur. Tale scriptum cron sponte incipit, forma horarii ex Capite 4 usus. Cron sine terminali tuo currit, itaque horarium viam plenam scripti continere debet, ad quod `$HOME` utile est, ut in `echo \"0 2 * * * $HOME/mybackup.sh\"`. Postquam horarium cum `crontab` instituisti, id proba cum `crontab -l`.",
  "th": "ตอนนี้คุณรวมทุกอย่างเป็นสคริปต์ที่มีประโยชน์ได้ และตัวอย่างคลาสสิกคือการสำรองข้อมูล สคริปต์เก็บวันที่ด้วย `DATE=$(date +%F)` ซึ่งให้ชื่ออย่าง 2026-12-13 ทำให้แต่ละวันมีโฟลเดอร์ของตัวเอง สคริปต์สร้างโฟลเดอร์ด้วย `mkdir -p` คัดลอกไฟล์ด้วย `cp -r` และรายงานสิ่งที่ทำ ตัวแปรทำให้สคริปต์แก้ไขง่าย เพราะชื่อโฟลเดอร์เขียนไว้ที่เดียวและใช้ได้ทุกที่ สคริปต์แบบนี้ cron เริ่มให้อัตโนมัติ โดยใช้รูปแบบตารางเวลาจากบทที่ 4 cron ทำงานโดยไม่มีเทอร์มินัลของคุณ ตารางเวลาจึงต้องมีเส้นทางเต็มของสคริปต์ ซึ่ง `$HOME` ช่วยได้ เช่นใน `echo \"0 2 * * * $HOME/mybackup.sh\"` หลังติดตั้งตารางเวลาด้วย `crontab` ให้ตรวจสอบด้วย `crontab -l`",
  "ja": "これですべてを組み合わせて役に立つスクリプトを作れるようになり、定番の例がバックアップです。スクリプトは `DATE=$(date +%F)` で日付を保存し、2026-12-13 のような名前になるので、毎日専用のフォルダーができます。フォルダーは `mkdir -p` で作り、ファイルは `cp -r` でコピーし、何をしたかを表示します。フォルダー名を 1 か所に書いて全体で使えるので、変数のおかげでスクリプトは変更しやすくなります。このようなスクリプトは、第 4 章のスケジュール形式を使って cron が自動的に起動します。cron はあなたのターミナルなしで動くため、スケジュールにはスクリプトのフルパスが必要で、`echo \"0 2 * * * $HOME/mybackup.sh\"` のように `$HOME` が役立ちます。`crontab` でスケジュールを登録したら、`crontab -l` で確認しましょう。",
  "zh": "现在你可以把所有知识组合成一个有用的脚本，一个经典的例子就是备份。脚本用 `DATE=$(date +%F)` 保存日期，得到类似 2026-12-13 的名字，这样每一天都有自己的文件夹。它用 `mkdir -p` 创建文件夹，用 `cp -r` 复制文件，并报告做了什么。变量让脚本很容易修改，因为文件夹名只在一个地方写一次，到处都能使用。这样的脚本由 cron 自动启动，使用第 4 章的计划格式。cron 运行时没有你的终端，所以计划里必须写脚本的完整路径，这时 `$HOME` 就很方便，例如 `echo \"0 2 * * * $HOME/mybackup.sh\"`。用 `crontab` 安装计划之后，用 `crontab -l` 检查它。"
 },
 "c7-sc-broken": {
  "es": "Un compañero te dejó el script `~/scripts/report.sh`, que debería decirle al equipo cuántos errores contiene el registro del servidor. No se ejecuta cuando lo lanzas, y cuando por fin consigues que se ejecute, la salida parece incorrecta. Mira los permisos, ejecuta el script y lee el propio archivo para descubrir qué falla. Arregla todos los problemas dentro del archivo original en lugar de escribir un script nuevo.",
  "de": "Ein Kollege hat dir das Skript `~/scripts/report.sh` hinterlassen, das dem Team sagen soll, wie viele Fehler das Serverprotokoll enthält. Es läuft nicht, wenn du es startest, und wenn du es endlich zum Laufen bringst, sieht die Ausgabe falsch aus. Sieh dir die Rechte an, starte das Skript und lies die Datei selbst, um herauszufinden, was nicht stimmt. Behebe jedes Problem in der ursprünglichen Datei, statt ein neues Skript zu schreiben.",
  "la": "Collega tibi scriptum `~/scripts/report.sh` reliquit, quod turmae dicere debet quot errores acta servitoris contineant. Non currit cum id incipis, et cum tandem id currere facis, exitus falsus videtur. Inspice permissiones, age scriptum, et lege ipsam tabulam ut invenias quid malum sit. Corrige omnes difficultates in tabula originali, non scriptum novum scribe.",
  "th": "เพื่อนร่วมงานทิ้งสคริปต์ `~/scripts/report.sh` ไว้ให้คุณ ซึ่งควรบอกทีมว่าบันทึกของเซิร์ฟเวอร์มีข้อผิดพลาดกี่รายการ มันรันไม่ได้เมื่อคุณเริ่ม และเมื่อคุณทำให้มันรันได้ในที่สุด เอาต์พุตก็ดูผิด ดูสิทธิ์ รันสคริปต์ และอ่านตัวไฟล์เองเพื่อหาว่าอะไรผิด แก้ทุกปัญหาในไฟล์ต้นฉบับแทนที่จะเขียนสคริปต์ใหม่",
  "ja": "同僚がスクリプト `~/scripts/report.sh` を残していきました。サーバーのログにエラーがいくつあるかをチームに伝えるものですが、起動しても動かず、やっと動かしても出力がおかしく見えます。権限を確認し、スクリプトを実行し、ファイル自体を読んで何が悪いのかを突き止めてください。新しいスクリプトを書くのではなく、元のファイルの中の問題をすべて直します。",
  "zh": "一位同事给你留下了脚本 `~/scripts/report.sh`，它本应告诉团队服务器日志里有多少个错误。你启动它时它跑不起来，好不容易让它运行了，输出看起来又不对。查看权限，运行脚本，并阅读文件本身，找出问题所在。把所有问题都在原文件里修好，而不是另外写一个新脚本。"
 },
 "c7-sc-health": {
  "es": "El equipo quiere una pequeña herramienta que compruebe si un servicio está en marcha, para que la monitorización pueda llamarla con el nombre de cualquier servicio. Cuando el servicio está activo debe mostrar un breve mensaje OK y terminar con el código de salida 0. Cuando el servicio no está activo debe mostrar un mensaje FAIL y terminar con el código de salida 1, porque la monitorización lee ese código. Recuerda cómo informa `systemctl is-active` de su respuesta, y prueba la herramienta con un servicio que esté en marcha y con uno que no.",
  "de": "Das Team möchte ein kleines Werkzeug, das prüft, ob ein Dienst läuft, damit die Überwachung es mit dem Namen eines beliebigen Dienstes aufrufen kann. Ist der Dienst aktiv, muss es eine kurze OK-Meldung ausgeben und mit dem Exit-Code 0 enden. Ist der Dienst nicht aktiv, muss es eine FAIL-Meldung ausgeben und mit dem Exit-Code 1 enden, weil die Überwachung diesen Code liest. Erinnere dich, wie `systemctl is-active` seine Antwort meldet, und teste das Werkzeug mit einem Dienst, der läuft, und mit einem, der nicht läuft.",
  "la": "Turma instrumentum parvum vult quod probet utrum servitium currat, ut custodia id cum nomine cuiusvis servitii vocare possit. Cum servitium activum est, breve nuntium OK scribere et cum codice exitus 0 exire debet. Cum servitium activum non est, nuntium FAIL scribere et cum codice exitus 1 exire debet, quia custodia illum codicem legit. Memento quomodo `systemctl is-active` responsum suum nuntiet, et instrumentum proba in servitio quod currit et in uno quod non currit.",
  "th": "ทีมต้องการเครื่องมือเล็กๆ ที่ตรวจว่าบริการทำงานอยู่หรือไม่ เพื่อให้ระบบเฝ้าระวังเรียกใช้ด้วยชื่อบริการใดก็ได้ เมื่อบริการทำงานอยู่ ต้องพิมพ์ข้อความ OK สั้นๆ และจบด้วยรหัสออก 0 เมื่อบริการไม่ทำงาน ต้องพิมพ์ข้อความ FAIL และจบด้วยรหัสออก 1 เพราะระบบเฝ้าระวังอ่านรหัสนั้น จำไว้ว่า `systemctl is-active` รายงานคำตอบอย่างไร แล้วทดสอบเครื่องมือกับบริการที่ทำงานอยู่และบริการที่ไม่ทำงาน",
  "ja": "チームは、サービスが動いているかを確認する小さなツールを求めていて、監視システムがどんなサービス名でも渡して呼び出せるようにしたいと考えています。サービスが active のときは短い OK メッセージを表示して終了コード 0 で終わる必要があります。active でないときは FAIL メッセージを表示して終了コード 1 で終わる必要があり、監視システムがそのコードを読むからです。`systemctl is-active` がどのように答えを返すかを思い出し、動いているサービスと動いていないサービスの両方でツールをテストしてください。",
  "zh": "团队想要一个检查服务是否在运行的小工具，让监控系统可以用任意服务的名字来调用它。服务处于 active 状态时，它必须输出一条简短的 OK 消息，并以退出码 0 结束。服务不是 active 时，它必须输出 FAIL 消息，并以退出码 1 结束，因为监控系统读取的就是这个退出码。回想一下 `systemctl is-active` 是怎样报告答案的，并分别用正在运行的服务和没有运行的服务测试这个工具。"
 },
 "c7-sc-blocker": {
  "es": "Los atacantes siguen adivinando contraseñas, y bloquearlos a mano cada mañana hace perder tiempo. El archivo `/var/log/auth.log` enumera cada inicio de sesión fallido junto con la dirección de la que vino. Escribe un script que encuentre cada dirección con tres o más inicios de sesión fallidos y bloquee cada una en el cortafuegos, pero que deje en paz las direcciones con menos fallos. Ejecútalo con sudo, porque las reglas del cortafuegos necesitan root. Ten cuidado de construir la lista de direcciones con comandos en lugar de escribirlas a mano, porque mañana el registro contendrá otras direcciones y el script debe seguir funcionando.",
  "de": "Angreifer raten immer weiter Passwörter, und sie jeden Morgen von Hand zu sperren kostet Zeit. Die Datei `/var/log/auth.log` listet jede fehlgeschlagene Anmeldung zusammen mit der Adresse auf, von der sie kam. Schreibe ein Skript, das jede Adresse mit drei oder mehr fehlgeschlagenen Anmeldungen findet und jede davon in der Firewall sperrt, Adressen mit weniger Fehlversuchen aber in Ruhe lässt. Starte es mit sudo, weil Firewall-Regeln root-Rechte brauchen. Achte darauf, die Adressliste mit Befehlen zu erzeugen, statt sie abzutippen, denn morgen enthält das Protokoll andere Adressen und das Skript muss trotzdem funktionieren.",
  "la": "Oppugnatores contrasignata coniectare non desinunt, et eos omni mane manu obstruere tempus perdit. Tabula `/var/log/auth.log` omnem ingressum falsum enumerat cum inscriptione unde venit. Scribe scriptum quod omnem inscriptionem cum tribus pluribusve ingressibus falsis inveniat et unamquamque in muro igneo obstruat, sed inscriptiones cum paucioribus defectibus intactas relinquat. Age id cum sudo, quia regulae muri ignei radice egent. Cura ut indicem inscriptionum imperiis aedifices, non scribendo, quia cras acta alias inscriptiones continebunt et scriptum tamen valere debet.",
  "th": "ผู้โจมตีคอยเดารหัสผ่านไม่หยุด และการบล็อกด้วยมือทุกเช้าเสียเวลา ไฟล์ `/var/log/auth.log` แสดงรายการการล็อกอินที่ล้มเหลวทุกครั้งพร้อมที่อยู่ที่มา เขียนสคริปต์ที่หาทุกที่อยู่ซึ่งล็อกอินล้มเหลวสามครั้งขึ้นไปและบล็อกแต่ละที่อยู่ในไฟร์วอลล์ แต่ปล่อยที่อยู่ที่ล้มเหลวน้อยกว่านั้นไว้ รันด้วย sudo เพราะกฎไฟร์วอลล์ต้องใช้สิทธิ์ root ระวังสร้างรายการที่อยู่ด้วยคำสั่งแทนการพิมพ์เอง เพราะพรุ่งนี้บันทึกจะมีที่อยู่อื่น และสคริปต์ยังต้องใช้ได้",
  "ja": "攻撃者はパスワードの推測を続けていて、毎朝手作業でブロックするのは時間の無駄です。ファイル `/var/log/auth.log` には、失敗したログインがすべて、その接続元のアドレスとともに記録されています。ログインの失敗が 3 回以上あるアドレスをすべて見つけてファイアウォールでブロックし、失敗がそれより少ないアドレスはそのままにするスクリプトを書いてください。ファイアウォールのルールには root が必要なので、sudo で実行します。明日のログには別のアドレスが載り、それでもスクリプトは動かなければならないので、アドレスの一覧は手で入力せずコマンドで作るよう気をつけてください。",
  "zh": "攻击者不停地猜密码，而每天早上手工封锁他们太浪费时间。文件 `/var/log/auth.log` 列出了每一次失败的登录以及来源地址。写一个脚本，找出登录失败三次或更多次的每个地址，并在防火墙里封锁每一个，但不去动失败次数更少的地址。用 sudo 运行它，因为防火墙规则需要 root 权限。要注意用命令生成地址列表，而不是手工输入，因为明天的日志里会有不同的地址，而脚本仍然必须正常工作。"
 },
 "exam-7": {
  "es": "Este cuestionario cubre todo el capítulo de Scripts de shell. No hay pistas y tú decides cómo escribir cada script. Cada tarea de abajo recibe una marca en cuanto el terminal coincide con ella. Completa las seis tareas para aprobar.",
  "de": "Dieses Quiz deckt alles aus dem Kapitel Shell-Skripte ab. Es gibt keine Hinweise, und du entscheidest selbst, wie du jedes Skript schreibst. Jede Aufgabe unten bekommt einen Haken, sobald das Terminal zu ihr passt. Erledige alle sechs Aufgaben, um zu bestehen.",
  "la": "Haec quaestiuncula omnia ex capite de Scriptis testae continet. Indicia non sunt, et tu decernis quomodo quodque scriptum scribas. Quodque munus infra signum accipit simul ac terminale cum eo congruit. Perfice omnia sex munera ut transeas.",
  "th": "แบบทดสอบนี้ครอบคลุมทุกอย่างในบทเชลล์สคริปต์ ไม่มีคำใบ้ และคุณเป็นผู้เลือกวิธีเขียนแต่ละสคริปต์เอง แต่ละงานด้านล่างจะได้เครื่องหมายถูกทันทีที่เทอร์มินัลตรงกับเงื่อนไข ทำให้ครบทั้งหกงานเพื่อผ่านแบบทดสอบ",
  "ja": "このクイズは「シェルスクリプト」の章のすべてを扱います。ヒントはなく、各スクリプトをどう書くかは自分で決めます。下の各課題は、ターミナルの状態が条件に合った時点でチェックマークが付きます。6つの課題をすべて完了すると合格です。",
  "zh": "这个测验涵盖「Shell 脚本」一章的全部内容。没有提示，每个脚本怎么写由你自己决定。当终端状态满足条件时，下面的每项任务会打上勾。完成全部 6 项任务即为通过。"
 }
};
export const H7 = {
 "c7-first": {
  "es": "`echo '#!/bin/bash' > hello.sh`, luego `echo 'echo Hello, world!' >> hello.sh`, luego `chmod +x hello.sh`, luego `./hello.sh`",
  "de": "`echo '#!/bin/bash' > hello.sh`, dann `echo 'echo Hello, world!' >> hello.sh`, dann `chmod +x hello.sh`, dann `./hello.sh`",
  "la": "`echo '#!/bin/bash' > hello.sh`, deinde `echo 'echo Hello, world!' >> hello.sh`, deinde `chmod +x hello.sh`, deinde `./hello.sh`",
  "th": "`echo '#!/bin/bash' > hello.sh` จากนั้น `echo 'echo Hello, world!' >> hello.sh` จากนั้น `chmod +x hello.sh` จากนั้น `./hello.sh`",
  "ja": "`echo '#!/bin/bash' > hello.sh`、次に `echo 'echo Hello, world!' >> hello.sh`、次に `chmod +x hello.sh`、次に `./hello.sh`",
  "zh": "`echo '#!/bin/bash' > hello.sh`，然后 `echo 'echo Hello, world!' >> hello.sh`，然后 `chmod +x hello.sh`，然后 `./hello.sh`"
 },
 "c7-vars": {
  "es": "`echo 'SERVER=web01' > vars.sh`, luego `echo 'echo \"Server: $SERVER\"' >> vars.sh`, luego `chmod +x vars.sh`, luego `./vars.sh`",
  "de": "`echo 'SERVER=web01' > vars.sh`, dann `echo 'echo \"Server: $SERVER\"' >> vars.sh`, dann `chmod +x vars.sh`, dann `./vars.sh`",
  "la": "`echo 'SERVER=web01' > vars.sh`, deinde `echo 'echo \"Server: $SERVER\"' >> vars.sh`, deinde `chmod +x vars.sh`, deinde `./vars.sh`",
  "th": "`echo 'SERVER=web01' > vars.sh` จากนั้น `echo 'echo \"Server: $SERVER\"' >> vars.sh` จากนั้น `chmod +x vars.sh` จากนั้น `./vars.sh`",
  "ja": "`echo 'SERVER=web01' > vars.sh`、次に `echo 'echo \"Server: $SERVER\"' >> vars.sh`、次に `chmod +x vars.sh`、次に `./vars.sh`",
  "zh": "`echo 'SERVER=web01' > vars.sh`，然后 `echo 'echo \"Server: $SERVER\"' >> vars.sh`，然后 `chmod +x vars.sh`，然后 `./vars.sh`"
 },
 "c7-args": {
  "es": "`echo 'echo \"Hello, $1\"' > greet.sh`, luego `chmod +x greet.sh`, luego `./greet.sh Maria`",
  "de": "`echo 'echo \"Hello, $1\"' > greet.sh`, dann `chmod +x greet.sh`, dann `./greet.sh Maria`",
  "la": "`echo 'echo \"Hello, $1\"' > greet.sh`, deinde `chmod +x greet.sh`, deinde `./greet.sh Maria`",
  "th": "`echo 'echo \"Hello, $1\"' > greet.sh` จากนั้น `chmod +x greet.sh` จากนั้น `./greet.sh Maria`",
  "ja": "`echo 'echo \"Hello, $1\"' > greet.sh`、次に `chmod +x greet.sh`、次に `./greet.sh Maria`",
  "zh": "`echo 'echo \"Hello, $1\"' > greet.sh`，然后 `chmod +x greet.sh`，然后 `./greet.sh Maria`"
 },
 "c7-if": {
  "es": "`echo 'if [ -f \"$1\" ]; then echo exists; else echo missing; fi' > check.sh`, luego `chmod +x check.sh`, luego `./check.sh ~/readme.txt`, luego `./check.sh ~/nothing.txt`",
  "de": "`echo 'if [ -f \"$1\" ]; then echo exists; else echo missing; fi' > check.sh`, dann `chmod +x check.sh`, dann `./check.sh ~/readme.txt`, dann `./check.sh ~/nothing.txt`",
  "la": "`echo 'if [ -f \"$1\" ]; then echo exists; else echo missing; fi' > check.sh`, deinde `chmod +x check.sh`, deinde `./check.sh ~/readme.txt`, deinde `./check.sh ~/nothing.txt`",
  "th": "`echo 'if [ -f \"$1\" ]; then echo exists; else echo missing; fi' > check.sh` จากนั้น `chmod +x check.sh` จากนั้น `./check.sh ~/readme.txt` จากนั้น `./check.sh ~/nothing.txt`",
  "ja": "`echo 'if [ -f \"$1\" ]; then echo exists; else echo missing; fi' > check.sh`、次に `chmod +x check.sh`、次に `./check.sh ~/readme.txt`、次に `./check.sh ~/nothing.txt`",
  "zh": "`echo 'if [ -f \"$1\" ]; then echo exists; else echo missing; fi' > check.sh`，然后 `chmod +x check.sh`，然后 `./check.sh ~/readme.txt`，然后 `./check.sh ~/nothing.txt`"
 },
 "c7-for": {
  "es": "`echo 'for h in web01 db01 web02; do echo \"Host: $h\"; done' > hosts.sh`, luego `chmod +x hosts.sh`, luego `./hosts.sh`",
  "de": "`echo 'for h in web01 db01 web02; do echo \"Host: $h\"; done' > hosts.sh`, dann `chmod +x hosts.sh`, dann `./hosts.sh`",
  "la": "`echo 'for h in web01 db01 web02; do echo \"Host: $h\"; done' > hosts.sh`, deinde `chmod +x hosts.sh`, deinde `./hosts.sh`",
  "th": "`echo 'for h in web01 db01 web02; do echo \"Host: $h\"; done' > hosts.sh` จากนั้น `chmod +x hosts.sh` จากนั้น `./hosts.sh`",
  "ja": "`echo 'for h in web01 db01 web02; do echo \"Host: $h\"; done' > hosts.sh`、次に `chmod +x hosts.sh`、次に `./hosts.sh`",
  "zh": "`echo 'for h in web01 db01 web02; do echo \"Host: $h\"; done' > hosts.sh`，然后 `chmod +x hosts.sh`，然后 `./hosts.sh`"
 },
 "c7-exit": {
  "es": "`echo 'echo Something broke; exit 3' > fail.sh`, luego `chmod +x fail.sh`, luego `./fail.sh`, luego `echo $?`, luego `ls /nonexistent || echo missing`",
  "de": "`echo 'echo Something broke; exit 3' > fail.sh`, dann `chmod +x fail.sh`, dann `./fail.sh`, dann `echo $?`, dann `ls /nonexistent || echo missing`",
  "la": "`echo 'echo Something broke; exit 3' > fail.sh`, deinde `chmod +x fail.sh`, deinde `./fail.sh`, deinde `echo $?`, deinde `ls /nonexistent || echo missing`",
  "th": "`echo 'echo Something broke; exit 3' > fail.sh` จากนั้น `chmod +x fail.sh` จากนั้น `./fail.sh` จากนั้น `echo $?` จากนั้น `ls /nonexistent || echo missing`",
  "ja": "`echo 'echo Something broke; exit 3' > fail.sh`、次に `chmod +x fail.sh`、次に `./fail.sh`、次に `echo $?`、次に `ls /nonexistent || echo missing`",
  "zh": "`echo 'echo Something broke; exit 3' > fail.sh`，然后 `chmod +x fail.sh`，然后 `./fail.sh`，然后 `echo $?`，然后 `ls /nonexistent || echo missing`"
 },
 "c7-func": {
  "es": "`echo 'welcome() { echo \"Welcome, $1!\"; }' > funcs.sh`, luego `echo 'welcome Ann' >> funcs.sh`, luego `echo 'welcome Bo' >> funcs.sh`, luego `chmod +x funcs.sh`, luego `./funcs.sh`",
  "de": "`echo 'welcome() { echo \"Welcome, $1!\"; }' > funcs.sh`, dann `echo 'welcome Ann' >> funcs.sh`, dann `echo 'welcome Bo' >> funcs.sh`, dann `chmod +x funcs.sh`, dann `./funcs.sh`",
  "la": "`echo 'welcome() { echo \"Welcome, $1!\"; }' > funcs.sh`, deinde `echo 'welcome Ann' >> funcs.sh`, deinde `echo 'welcome Bo' >> funcs.sh`, deinde `chmod +x funcs.sh`, deinde `./funcs.sh`",
  "th": "`echo 'welcome() { echo \"Welcome, $1!\"; }' > funcs.sh` จากนั้น `echo 'welcome Ann' >> funcs.sh` จากนั้น `echo 'welcome Bo' >> funcs.sh` จากนั้น `chmod +x funcs.sh` จากนั้น `./funcs.sh`",
  "ja": "`echo 'welcome() { echo \"Welcome, $1!\"; }' > funcs.sh`、次に `echo 'welcome Ann' >> funcs.sh`、次に `echo 'welcome Bo' >> funcs.sh`、次に `chmod +x funcs.sh`、次に `./funcs.sh`",
  "zh": "`echo 'welcome() { echo \"Welcome, $1!\"; }' > funcs.sh`，然后 `echo 'welcome Ann' >> funcs.sh`，然后 `echo 'welcome Bo' >> funcs.sh`，然后 `chmod +x funcs.sh`，然后 `./funcs.sh`"
 },
 "c7-backup": {
  "es": "`echo 'DATE=$(date +%F)' > mybackup.sh`, luego `echo 'mkdir -p ~/backup-$DATE' >> mybackup.sh`, luego `echo 'cp -r ~/projects ~/backup-$DATE' >> mybackup.sh`, luego `echo 'echo Backup finished' >> mybackup.sh`, luego `chmod +x mybackup.sh`, luego `./mybackup.sh`, luego `echo \"0 2 * * * $HOME/mybackup.sh\" > mycron`, luego `crontab mycron`, luego `crontab -l`",
  "de": "`echo 'DATE=$(date +%F)' > mybackup.sh`, dann `echo 'mkdir -p ~/backup-$DATE' >> mybackup.sh`, dann `echo 'cp -r ~/projects ~/backup-$DATE' >> mybackup.sh`, dann `echo 'echo Backup finished' >> mybackup.sh`, dann `chmod +x mybackup.sh`, dann `./mybackup.sh`, dann `echo \"0 2 * * * $HOME/mybackup.sh\" > mycron`, dann `crontab mycron`, dann `crontab -l`",
  "la": "`echo 'DATE=$(date +%F)' > mybackup.sh`, deinde `echo 'mkdir -p ~/backup-$DATE' >> mybackup.sh`, deinde `echo 'cp -r ~/projects ~/backup-$DATE' >> mybackup.sh`, deinde `echo 'echo Backup finished' >> mybackup.sh`, deinde `chmod +x mybackup.sh`, deinde `./mybackup.sh`, deinde `echo \"0 2 * * * $HOME/mybackup.sh\" > mycron`, deinde `crontab mycron`, deinde `crontab -l`",
  "th": "`echo 'DATE=$(date +%F)' > mybackup.sh` จากนั้น `echo 'mkdir -p ~/backup-$DATE' >> mybackup.sh` จากนั้น `echo 'cp -r ~/projects ~/backup-$DATE' >> mybackup.sh` จากนั้น `echo 'echo Backup finished' >> mybackup.sh` จากนั้น `chmod +x mybackup.sh` จากนั้น `./mybackup.sh` จากนั้น `echo \"0 2 * * * $HOME/mybackup.sh\" > mycron` จากนั้น `crontab mycron` จากนั้น `crontab -l`",
  "ja": "`echo 'DATE=$(date +%F)' > mybackup.sh`、次に `echo 'mkdir -p ~/backup-$DATE' >> mybackup.sh`、次に `echo 'cp -r ~/projects ~/backup-$DATE' >> mybackup.sh`、次に `echo 'echo Backup finished' >> mybackup.sh`、次に `chmod +x mybackup.sh`、次に `./mybackup.sh`、次に `echo \"0 2 * * * $HOME/mybackup.sh\" > mycron`、次に `crontab mycron`、次に `crontab -l`",
  "zh": "`echo 'DATE=$(date +%F)' > mybackup.sh`，然后 `echo 'mkdir -p ~/backup-$DATE' >> mybackup.sh`，然后 `echo 'cp -r ~/projects ~/backup-$DATE' >> mybackup.sh`，然后 `echo 'echo Backup finished' >> mybackup.sh`，然后 `chmod +x mybackup.sh`，然后 `./mybackup.sh`，然后 `echo \"0 2 * * * $HOME/mybackup.sh\" > mycron`，然后 `crontab mycron`，然后 `crontab -l`"
 },
 "c7-sc-broken": {
  "es": "cd ~/scripts, `./report.sh` (rechazado), ls -l, `chmod +x report.sh`, `./report.sh` (falta el número), cat report.sh (el nombre de una variable tiene una errata), `sed -i 's/COUNTT/COUNT/' report.sh`, luego `./report.sh` otra vez",
  "de": "cd ~/scripts, `./report.sh` (abgelehnt), ls -l, `chmod +x report.sh`, `./report.sh` (die Zahl fehlt), cat report.sh (ein Variablenname hat einen Tippfehler), `sed -i 's/COUNTT/COUNT/' report.sh`, dann noch einmal `./report.sh`",
  "la": "cd ~/scripts, `./report.sh` (recusatum), ls -l, `chmod +x report.sh`, `./report.sh` (numerus deest), cat report.sh (nomen variabilis mendum habet), `sed -i 's/COUNTT/COUNT/' report.sh`, deinde iterum `./report.sh`",
  "th": "cd ~/scripts, `./report.sh` (ถูกปฏิเสธ), ls -l, `chmod +x report.sh`, `./report.sh` (ไม่มีตัวเลข), cat report.sh (ชื่อตัวแปรพิมพ์ผิด), `sed -i 's/COUNTT/COUNT/' report.sh` จากนั้น `./report.sh` อีกครั้ง",
  "ja": "cd ~/scripts、`./report.sh`（拒否される）、ls -l、`chmod +x report.sh`、`./report.sh`（数字がない）、cat report.sh（変数名にタイプミスがある）、`sed -i 's/COUNTT/COUNT/' report.sh`、そのあともう一度 `./report.sh`",
  "zh": "cd ~/scripts，`./report.sh`（被拒绝），ls -l，`chmod +x report.sh`，`./report.sh`（缺少数字），cat report.sh（变量名有拼写错误），`sed -i 's/COUNTT/COUNT/' report.sh`，然后再次 `./report.sh`"
 },
 "c7-sc-health": {
  "es": "systemctl is-active ssh, luego `echo 'if [ \"$(systemctl is-active $1)\" = \"active\" ]; then echo \"OK: $1 is running\"; exit 0; else echo \"FAIL: $1 is down\"; exit 1; fi' > healthcheck.sh`, luego `chmod +x healthcheck.sh`, luego `./healthcheck.sh ssh`, luego `./healthcheck.sh nginx`, luego `echo $?`",
  "de": "systemctl is-active ssh, dann `echo 'if [ \"$(systemctl is-active $1)\" = \"active\" ]; then echo \"OK: $1 is running\"; exit 0; else echo \"FAIL: $1 is down\"; exit 1; fi' > healthcheck.sh`, dann `chmod +x healthcheck.sh`, dann `./healthcheck.sh ssh`, dann `./healthcheck.sh nginx`, dann `echo $?`",
  "la": "systemctl is-active ssh, deinde `echo 'if [ \"$(systemctl is-active $1)\" = \"active\" ]; then echo \"OK: $1 is running\"; exit 0; else echo \"FAIL: $1 is down\"; exit 1; fi' > healthcheck.sh`, deinde `chmod +x healthcheck.sh`, deinde `./healthcheck.sh ssh`, deinde `./healthcheck.sh nginx`, deinde `echo $?`",
  "th": "systemctl is-active ssh จากนั้น `echo 'if [ \"$(systemctl is-active $1)\" = \"active\" ]; then echo \"OK: $1 is running\"; exit 0; else echo \"FAIL: $1 is down\"; exit 1; fi' > healthcheck.sh` จากนั้น `chmod +x healthcheck.sh` จากนั้น `./healthcheck.sh ssh` จากนั้น `./healthcheck.sh nginx` จากนั้น `echo $?`",
  "ja": "systemctl is-active ssh、次に `echo 'if [ \"$(systemctl is-active $1)\" = \"active\" ]; then echo \"OK: $1 is running\"; exit 0; else echo \"FAIL: $1 is down\"; exit 1; fi' > healthcheck.sh`、次に `chmod +x healthcheck.sh`、次に `./healthcheck.sh ssh`、次に `./healthcheck.sh nginx`、次に `echo $?`",
  "zh": "systemctl is-active ssh，然后 `echo 'if [ \"$(systemctl is-active $1)\" = \"active\" ]; then echo \"OK: $1 is running\"; exit 0; else echo \"FAIL: $1 is down\"; exit 1; fi' > healthcheck.sh`，然后 `chmod +x healthcheck.sh`，然后 `./healthcheck.sh ssh`，然后 `./healthcheck.sh nginx`，然后 `echo $?`"
 },
 "c7-sc-blocker": {
  "es": "`grep 'Failed password' /var/log/auth.log | cut -d ' ' -f 10 | sort | uniq` da las direcciones, grep -c cuenta por dirección y un bucle for con un if lo une todo: `echo 'for ip in $(grep \"Failed password\" /var/log/auth.log | cut -d \" \" -f 10 | sort | uniq); do' > blocker.sh`, luego `echo 'n=$(grep \"Failed password\" /var/log/auth.log | grep -c \"$ip\")' >> blocker.sh`, luego `echo 'if [ \"$n\" -ge 3 ]; then ufw deny from $ip; fi' >> blocker.sh`, luego `echo 'done' >> blocker.sh`, luego `chmod +x blocker.sh`, luego `sudo ./blocker.sh`",
  "de": "`grep 'Failed password' /var/log/auth.log | cut -d ' ' -f 10 | sort | uniq` liefert die Adressen, grep -c zählt pro Adresse, und eine for-Schleife mit einem if verbindet alles: `echo 'for ip in $(grep \"Failed password\" /var/log/auth.log | cut -d \" \" -f 10 | sort | uniq); do' > blocker.sh`, dann `echo 'n=$(grep \"Failed password\" /var/log/auth.log | grep -c \"$ip\")' >> blocker.sh`, dann `echo 'if [ \"$n\" -ge 3 ]; then ufw deny from $ip; fi' >> blocker.sh`, dann `echo 'done' >> blocker.sh`, dann `chmod +x blocker.sh`, dann `sudo ./blocker.sh`",
  "la": "`grep 'Failed password' /var/log/auth.log | cut -d ' ' -f 10 | sort | uniq` inscriptiones dat, grep -c per inscriptionem numerat, et circuitus for cum if omnia coniungit: `echo 'for ip in $(grep \"Failed password\" /var/log/auth.log | cut -d \" \" -f 10 | sort | uniq); do' > blocker.sh`, deinde `echo 'n=$(grep \"Failed password\" /var/log/auth.log | grep -c \"$ip\")' >> blocker.sh`, deinde `echo 'if [ \"$n\" -ge 3 ]; then ufw deny from $ip; fi' >> blocker.sh`, deinde `echo 'done' >> blocker.sh`, deinde `chmod +x blocker.sh`, deinde `sudo ./blocker.sh`",
  "th": "`grep 'Failed password' /var/log/auth.log | cut -d ' ' -f 10 | sort | uniq` ให้รายการที่อยู่ grep -c นับต่อที่อยู่ และลูป for ร่วมกับ if ผูกทุกอย่างเข้าด้วยกัน: `echo 'for ip in $(grep \"Failed password\" /var/log/auth.log | cut -d \" \" -f 10 | sort | uniq); do' > blocker.sh` จากนั้น `echo 'n=$(grep \"Failed password\" /var/log/auth.log | grep -c \"$ip\")' >> blocker.sh` จากนั้น `echo 'if [ \"$n\" -ge 3 ]; then ufw deny from $ip; fi' >> blocker.sh` จากนั้น `echo 'done' >> blocker.sh` จากนั้น `chmod +x blocker.sh` จากนั้น `sudo ./blocker.sh`",
  "ja": "`grep 'Failed password' /var/log/auth.log | cut -d ' ' -f 10 | sort | uniq` でアドレスが得られ、grep -c でアドレスごとに数え、if を含む for ループですべてをつなぎます: `echo 'for ip in $(grep \"Failed password\" /var/log/auth.log | cut -d \" \" -f 10 | sort | uniq); do' > blocker.sh`、次に `echo 'n=$(grep \"Failed password\" /var/log/auth.log | grep -c \"$ip\")' >> blocker.sh`、次に `echo 'if [ \"$n\" -ge 3 ]; then ufw deny from $ip; fi' >> blocker.sh`、次に `echo 'done' >> blocker.sh`、次に `chmod +x blocker.sh`、次に `sudo ./blocker.sh`",
  "zh": "`grep 'Failed password' /var/log/auth.log | cut -d ' ' -f 10 | sort | uniq` 得到地址，grep -c 按地址计数，带 if 的 for 循环把它们串起来：`echo 'for ip in $(grep \"Failed password\" /var/log/auth.log | cut -d \" \" -f 10 | sort | uniq); do' > blocker.sh`，然后 `echo 'n=$(grep \"Failed password\" /var/log/auth.log | grep -c \"$ip\")' >> blocker.sh`，然后 `echo 'if [ \"$n\" -ge 3 ]; then ufw deny from $ip; fi' >> blocker.sh`，然后 `echo 'done' >> blocker.sh`，然后 `chmod +x blocker.sh`，然后 `sudo ./blocker.sh`"
 }
};
export const X7 = {
 "exam-7": {
  "es": [
   "Crea el script ejecutable `~/sum.sh` que escriba la suma de sus dos primeros argumentos.",
   "Crea el script ejecutable `~/countdown.sh` que escriba `3`, `2`, `1` y `Go!`, cada uno en su propia línea.",
   "Crea el script ejecutable `~/exists.sh` que termine con el código 0 cuando exista el archivo indicado como primer argumento, y con el código 1 cuando no exista.",
   "Crea el script ejecutable `~/count.sh` que escriba solo el número de líneas del archivo indicado como primer argumento.",
   "Crea `~/lib.sh` con una función `double` que escriba el doble de su primer argumento, y haz que el script la llame con `21` para que escriba `42`.",
   "Programa con cron tu script `~/countdown.sh` para que se ejecute cada lunes a las 06:15."
  ],
  "de": [
   "Erstelle das ausführbare Skript `~/sum.sh`, das die Summe seiner ersten beiden Argumente ausgibt.",
   "Erstelle das ausführbare Skript `~/countdown.sh`, das `3`, `2`, `1` und `Go!` ausgibt, jeweils in einer eigenen Zeile.",
   "Erstelle das ausführbare Skript `~/exists.sh`, das mit dem Code 0 endet, wenn die als erstes Argument angegebene Datei existiert, und mit dem Code 1, wenn nicht.",
   "Erstelle das ausführbare Skript `~/count.sh`, das nur die Zeilenanzahl der als erstes Argument angegebenen Datei ausgibt.",
   "Erstelle `~/lib.sh` mit einer Funktion `double`, die das Doppelte ihres ersten Arguments ausgibt, und lass das Skript sie mit `21` aufrufen, sodass es `42` ausgibt.",
   "Plane dein Skript `~/countdown.sh` mit cron so ein, dass es jeden Montag um 06:15 läuft."
  ],
  "la": [
   "Crea scriptum exsecutabile `~/sum.sh` quod summam duorum primorum argumentorum suorum scribat.",
   "Crea scriptum exsecutabile `~/countdown.sh` quod `3`, `2`, `1` et `Go!` scribat, singula in sua linea.",
   "Crea scriptum exsecutabile `~/exists.sh` quod cum codice 0 exeat si tabula pro primo argumento data exstat, et cum codice 1 si non exstat.",
   "Crea scriptum exsecutabile `~/count.sh` quod solum numerum linearum tabulae pro primo argumento datae scribat.",
   "Crea `~/lib.sh` cum functione `double` quae duplum primi argumenti sui scribat, et fac ut scriptum eam pro `21` vocet ut `42` scribat.",
   "Constitue cum cron ut scriptum tuum `~/countdown.sh` omni die Lunae hora 06:15 currat."
  ],
  "th": [
   "สร้างสคริปต์ที่รันได้ `~/sum.sh` ที่พิมพ์ผลรวมของอาร์กิวเมนต์สองตัวแรก",
   "สร้างสคริปต์ที่รันได้ `~/countdown.sh` ที่พิมพ์ `3` `2` `1` และ `Go!` อย่างละบรรทัด",
   "สร้างสคริปต์ที่รันได้ `~/exists.sh` ที่ออกด้วยรหัส 0 เมื่อไฟล์ที่ระบุเป็นอาร์กิวเมนต์แรกมีอยู่ และออกด้วยรหัส 1 เมื่อไม่มี",
   "สร้างสคริปต์ที่รันได้ `~/count.sh` ที่พิมพ์เฉพาะจำนวนบรรทัดของไฟล์ที่ระบุเป็นอาร์กิวเมนต์แรก",
   "สร้าง `~/lib.sh` ที่มีฟังก์ชัน `double` ซึ่งพิมพ์สองเท่าของอาร์กิวเมนต์แรก แล้วให้สคริปต์เรียกมันกับ `21` เพื่อให้พิมพ์ `42`",
   "ตั้งเวลาให้สคริปต์ `~/countdown.sh` ของคุณรันด้วย cron ทุกวันจันทร์เวลา 06:15"
  ],
  "ja": [
   "最初の 2 つの引数の合計を表示する実行可能なスクリプト `~/sum.sh` を作ってください。",
   "`3`、`2`、`1`、`Go!` を 1 行ずつ表示する実行可能なスクリプト `~/countdown.sh` を作ってください。",
   "最初の引数で指定したファイルが存在すればコード 0、存在しなければコード 1 で終了する実行可能なスクリプト `~/exists.sh` を作ってください。",
   "最初の引数で指定したファイルの行数だけを表示する実行可能なスクリプト `~/count.sh` を作ってください。",
   "最初の引数の 2 倍を表示する関数 `double` を持つ `~/lib.sh` を作り、スクリプトがそれを `21` で呼び出して `42` を表示するようにしてください。",
   "自分のスクリプト `~/countdown.sh` を、cron で毎週月曜日の 06:15 に実行するよう設定してください。"
  ],
  "zh": [
   "创建可执行脚本 `~/sum.sh`，输出它前两个参数的和。",
   "创建可执行脚本 `~/countdown.sh`，输出 `3`、`2`、`1` 和 `Go!`，各占一行。",
   "创建可执行脚本 `~/exists.sh`，当作为第一个参数给出的文件存在时以代码 0 退出，不存在时以代码 1 退出。",
   "创建可执行脚本 `~/count.sh`，只输出作为第一个参数给出的文件的行数。",
   "创建 `~/lib.sh`，其中有一个函数 `double`，输出它第一个参数的两倍，并让脚本用 `21` 调用它，从而输出 `42`。",
   "用 cron 安排你的脚本 `~/countdown.sh` 在每周一 06:15 运行。"
  ]
 }
};
