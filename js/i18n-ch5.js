/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 5 and exam translations (es, de, la, th, ja, zh). Merged by i18n.js and i18n-body.js.
export const T5 = {
 "c5-keygen": {
  "es": [
   "Las contraseñas no bastan",
   "Crea un par de claves con `ssh-keygen -t ed25519`, lista la carpeta con `ls ~/.ssh` y muestra la clave pública con `cat ~/.ssh/id_ed25519.pub`."
  ],
  "de": [
   "Passwörter reichen nicht",
   "Erstelle ein Schlüsselpaar mit `ssh-keygen -t ed25519`, liste den Ordner mit `ls ~/.ssh` auf und zeige den öffentlichen Schlüssel mit `cat ~/.ssh/id_ed25519.pub` an."
  ],
  "la": [
   "Signa arcana non sufficiunt",
   "Crea par clavium per `ssh-keygen -t ed25519`, plicam enumera per `ls ~/.ssh`, et clavem publicam ostende per `cat ~/.ssh/id_ed25519.pub`."
  ],
  "th": [
   "รหัสผ่านไม่เพียงพอ",
   "สร้างคู่คีย์ด้วย `ssh-keygen -t ed25519` แสดงรายการโฟลเดอร์ด้วย `ls ~/.ssh` และแสดงคีย์สาธารณะด้วย `cat ~/.ssh/id_ed25519.pub`"
  ],
  "ja": [
   "パスワードだけでは足りない",
   "`ssh-keygen -t ed25519` で鍵ペアを作り、`ls ~/.ssh` でフォルダを一覧し、`cat ~/.ssh/id_ed25519.pub` で公開鍵を表示してください。"
  ],
  "zh": [
   "只有密码是不够的",
   "用 `ssh-keygen -t ed25519` 创建密钥对，用 `ls ~/.ssh` 列出文件夹，并用 `cat ~/.ssh/id_ed25519.pub` 显示公钥。"
  ]
 },
 "c5-copy-id": {
  "es": [
   "Instalar tu clave en un servidor",
   "Instala tu clave pública en el servidor con `ssh-copy-id deploy@web01`."
  ],
  "de": [
   "Deinen Schlüssel auf einem Server installieren",
   "Installiere deinen öffentlichen Schlüssel auf dem Server mit `ssh-copy-id deploy@web01`."
  ],
  "la": [
   "Clavem tuam in servatore instruere",
   "Instrue clavem tuam publicam in servatore per `ssh-copy-id deploy@web01`."
  ],
  "th": [
   "ติดตั้งคีย์ของคุณบนเซิร์ฟเวอร์",
   "ติดตั้งคีย์สาธารณะของคุณบนเซิร์ฟเวอร์ด้วย `ssh-copy-id deploy@web01`"
  ],
  "ja": [
   "サーバーに鍵をインストールする",
   "`ssh-copy-id deploy@web01` で公開鍵をサーバーにインストールしてください。"
  ],
  "zh": [
   "在服务器上安装你的密钥",
   "用 `ssh-copy-id deploy@web01` 把你的公钥安装到服务器上。"
  ]
 },
 "c5-remote": {
  "es": [
   "Ejecutar comandos en otra máquina",
   "Ejecuta `ssh deploy@web01 hostname`, luego `ssh deploy@web01 ls /var/www` y después lee las notas con `ssh deploy@web01 cat /var/www/notes.txt`."
  ],
  "de": [
   "Befehle auf einem anderen Rechner ausführen",
   "Führe `ssh deploy@web01 hostname` aus, dann `ssh deploy@web01 ls /var/www` und lies danach die Notizen mit `ssh deploy@web01 cat /var/www/notes.txt`."
  ],
  "la": [
   "Imperia in alia machina exsequi",
   "Age `ssh deploy@web01 hostname`, deinde `ssh deploy@web01 ls /var/www`, et postea notas lege per `ssh deploy@web01 cat /var/www/notes.txt`."
  ],
  "th": [
   "รันคำสั่งบนเครื่องอื่น",
   "รัน `ssh deploy@web01 hostname` แล้ว `ssh deploy@web01 ls /var/www` จากนั้นอ่านบันทึกด้วย `ssh deploy@web01 cat /var/www/notes.txt`"
  ],
  "ja": [
   "別のマシンでコマンドを実行する",
   "`ssh deploy@web01 hostname` を実行し、次に `ssh deploy@web01 ls /var/www` を実行して、`ssh deploy@web01 cat /var/www/notes.txt` でメモを読んでください。"
  ],
  "zh": [
   "在另一台机器上运行命令",
   "运行 `ssh deploy@web01 hostname`，然后运行 `ssh deploy@web01 ls /var/www`，再用 `ssh deploy@web01 cat /var/www/notes.txt` 读取笔记。"
  ]
 },
 "c5-scp": {
  "es": [
   "Copiar archivos con scp",
   "Sube `~/projects/report.txt` con `scp ~/projects/report.txt deploy@web01:/home/deploy/` y descarga el archivo `server-notes.txt` de la misma carpeta con `scp deploy@web01:/home/deploy/server-notes.txt ~/`."
  ],
  "de": [
   "Dateien mit scp kopieren",
   "Lade `~/projects/report.txt` mit `scp ~/projects/report.txt deploy@web01:/home/deploy/` hoch und lade die Datei `server-notes.txt` aus demselben Ordner mit `scp deploy@web01:/home/deploy/server-notes.txt ~/` herunter."
  ],
  "la": [
   "Fasciculos cum scp copiare",
   "Impone `~/projects/report.txt` per `scp ~/projects/report.txt deploy@web01:/home/deploy/` et fasciculum `server-notes.txt` ex eadem plica depone per `scp deploy@web01:/home/deploy/server-notes.txt ~/`."
  ],
  "th": [
   "คัดลอกไฟล์ด้วย scp",
   "อัปโหลด `~/projects/report.txt` ด้วย `scp ~/projects/report.txt deploy@web01:/home/deploy/` แล้วดาวน์โหลดไฟล์ `server-notes.txt` จากโฟลเดอร์เดียวกันด้วย `scp deploy@web01:/home/deploy/server-notes.txt ~/`"
  ],
  "ja": [
   "scp でファイルをコピーする",
   "`scp ~/projects/report.txt deploy@web01:/home/deploy/` で `~/projects/report.txt` をアップロードし、`scp deploy@web01:/home/deploy/server-notes.txt ~/` で同じフォルダの `server-notes.txt` をダウンロードしてください。"
  ],
  "zh": [
   "用 scp 复制文件",
   "用 `scp ~/projects/report.txt deploy@web01:/home/deploy/` 上传 `~/projects/report.txt`，再用 `scp deploy@web01:/home/deploy/server-notes.txt ~/` 从同一文件夹下载文件 `server-notes.txt`。"
  ]
 },
 "c5-config": {
  "es": [
   "Atajos con el archivo de configuración de SSH",
   "Crea `~/.ssh/config` que defina el nombre corto `web` para `web01` con el usuario `deploy` (constrúyelo con `echo` y redirecciones) y luego ejecuta `ssh web hostname`."
  ],
  "de": [
   "Abkürzungen mit der SSH-Konfigurationsdatei",
   "Erstelle `~/.ssh/config`, die den Kurznamen `web` für `web01` mit dem Benutzer `deploy` festlegt (baue sie mit `echo` und Umleitungen) und führe dann `ssh web hostname` aus."
  ],
  "la": [
   "Compendia cum fasciculo configurationis SSH",
   "Crea `~/.ssh/config` quod nomen breve `web` pro `web01` cum usore `deploy` definiat (fac eum per `echo` et redirectiones), deinde age `ssh web hostname`."
  ],
  "th": [
   "ทางลัดด้วยไฟล์ตั้งค่า SSH",
   "สร้าง `~/.ssh/config` ที่กำหนดชื่อสั้น `web` ให้ `web01` โดยใช้ผู้ใช้ `deploy` (สร้างด้วย `echo` และการเปลี่ยนเส้นทาง) แล้วรัน `ssh web hostname`"
  ],
  "ja": [
   "SSH 設定ファイルでショートカットを作る",
   "ユーザー `deploy` の `web01` に短い名前 `web` を付ける `~/.ssh/config` を作り（`echo` とリダイレクトで作ります）、`ssh web hostname` を実行してください。"
  ],
  "zh": [
   "用 SSH 配置文件创建快捷方式",
   "创建 `~/.ssh/config`，为 `web01` 定义短名称 `web`，用户为 `deploy`（用 `echo` 和重定向来创建），然后运行 `ssh web hostname`。"
  ]
 },
 "c5-apt": {
  "es": [
   "Instalar software con apt",
   "Actualiza las listas con `sudo apt update`, instala el paquete con `sudo apt install tree` y pruébalo con `tree ~/projects`."
  ],
  "de": [
   "Software mit apt installieren",
   "Aktualisiere die Listen mit `sudo apt update`, installiere das Paket mit `sudo apt install tree` und probiere es mit `tree ~/projects` aus."
  ],
  "la": [
   "Programmata cum apt instruere",
   "Indices renova per `sudo apt update`, fasciculum instrue per `sudo apt install tree`, et experire per `tree ~/projects`."
  ],
  "th": [
   "ติดตั้งซอฟต์แวร์ด้วย apt",
   "รีเฟรชรายการด้วย `sudo apt update` ติดตั้งแพ็กเกจด้วย `sudo apt install tree` และลองใช้ด้วย `tree ~/projects`"
  ],
  "ja": [
   "apt でソフトウェアをインストールする",
   "`sudo apt update` でリストを更新し、`sudo apt install tree` でパッケージをインストールして、`tree ~/projects` で試してください。"
  ],
  "zh": [
   "用 apt 安装软件",
   "用 `sudo apt update` 刷新列表，用 `sudo apt install tree` 安装软件包，然后用 `tree ~/projects` 试用它。"
  ]
 },
 "c5-apt-manage": {
  "es": [
   "Gestionar los paquetes instalados",
   "Encuentra nginx con `apt list --installed | grep nginx`, encuentra curl con `dpkg -l | grep curl` y elimina el paquete tree con `sudo apt remove tree`."
  ],
  "de": [
   "Installierte Pakete verwalten",
   "Finde nginx mit `apt list --installed | grep nginx`, finde curl mit `dpkg -l | grep curl` und entferne das Paket tree mit `sudo apt remove tree`."
  ],
  "la": [
   "Fasciculos instructos administrare",
   "Inveni nginx per `apt list --installed | grep nginx`, inveni curl per `dpkg -l | grep curl`, et fasciculum tree remove per `sudo apt remove tree`."
  ],
  "th": [
   "จัดการแพ็กเกจที่ติดตั้งแล้ว",
   "ค้นหา nginx ด้วย `apt list --installed | grep nginx` ค้นหา curl ด้วย `dpkg -l | grep curl` และลบแพ็กเกจ tree ด้วย `sudo apt remove tree`"
  ],
  "ja": [
   "インストール済みパッケージを管理する",
   "`apt list --installed | grep nginx` で nginx を探し、`dpkg -l | grep curl` で curl を探して、`sudo apt remove tree` でパッケージ tree を削除してください。"
  ],
  "zh": [
   "管理已安装的软件包",
   "用 `apt list --installed | grep nginx` 找到 nginx，用 `dpkg -l | grep curl` 找到 curl，再用 `sudo apt remove tree` 删除软件包 tree。"
  ]
 },
 "c5-sshd": {
  "es": [
   "Reforzar el servidor SSH",
   "Lee la configuración con `cat /etc/ssh/sshd_config`, desactiva el acceso de root con `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` y aplícalo con `sudo systemctl restart ssh`."
  ],
  "de": [
   "Den SSH-Server härten",
   "Lies die Einstellungen mit `cat /etc/ssh/sshd_config`, schalte den Root-Login mit `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` ab und wende ihn mit `sudo systemctl restart ssh` an."
  ],
  "la": [
   "Servatorem SSH munire",
   "Lege optiones per `cat /etc/ssh/sshd_config`, aditum root exstingue per `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`, et applica per `sudo systemctl restart ssh`."
  ],
  "th": [
   "เสริมความแข็งแกร่งให้เซิร์ฟเวอร์ SSH",
   "อ่านการตั้งค่าด้วย `cat /etc/ssh/sshd_config` ปิดการเข้าสู่ระบบ root ด้วย `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` และใช้ผลด้วย `sudo systemctl restart ssh`"
  ],
  "ja": [
   "SSH サーバーを堅牢にする",
   "`cat /etc/ssh/sshd_config` で設定を読み、`sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` で root ログインを無効にし、`sudo systemctl restart ssh` で反映してください。"
  ],
  "zh": [
   "加固 SSH 服务器",
   "用 `cat /etc/ssh/sshd_config` 读取设置，用 `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` 关闭 root 登录，并用 `sudo systemctl restart ssh` 使其生效。"
  ]
 },
 "c5-sc-deploy": {
  "es": [
   "Escenario 1: La primera entrega",
   "Entrega `~/projects/report.txt` en la carpeta `/home/deploy/incoming/` de web01 y confirma con un comando ejecutado en el servidor que el archivo está allí. Todavía no tienes ninguna clave."
  ],
  "de": [
   "Szenario 1: Die erste Lieferung",
   "Liefere `~/projects/report.txt` in den Ordner `/home/deploy/incoming/` auf web01 und bestätige mit einem auf dem Server ausgeführten Befehl, dass die Datei dort liegt. Du hast noch keinen Schlüssel."
  ],
  "la": [
   "Casus 1: Prima traditio",
   "Trade `~/projects/report.txt` in plicam `/home/deploy/incoming/` in web01, et deinde imperio in servatore acto confirma fasciculum ibi esse. Nondum clavem habes."
  ],
  "th": [
   "สถานการณ์ที่ 1: การส่งมอบครั้งแรก",
   "ส่งมอบ `~/projects/report.txt` ไปยังโฟลเดอร์ `/home/deploy/incoming/` บน web01 แล้วยืนยันด้วยคำสั่งที่รันบนเซิร์ฟเวอร์ว่าไฟล์อยู่ที่นั่น คุณยังไม่มีคีย์"
  ],
  "ja": [
   "シナリオ 1: 初めての納品",
   "`~/projects/report.txt` を web01 のフォルダ `/home/deploy/incoming/` に届け、サーバー上で実行したコマンドでファイルがそこにあることを確認してください。まだ鍵はありません。"
  ],
  "zh": [
   "场景 1：第一次交付",
   "把 `~/projects/report.txt` 送到 web01 上的文件夹 `/home/deploy/incoming/`，然后用在服务器上运行的命令确认文件已在那里。你还没有密钥。"
  ]
 },
 "c5-sc-fetch": {
  "es": [
   "Escenario 2: La dirección equivocada",
   "Descarga solo la copia de seguridad más reciente de `/home/deploy/backups` en db01 a `~/archive`. El nombre corto `db` de tu configuración SSH está roto."
  ],
  "de": [
   "Szenario 2: Die falsche Adresse",
   "Lade nur die neueste Sicherung aus `/home/deploy/backups` auf db01 nach `~/archive` herunter. Der Kurzname `db` in deiner SSH-Konfiguration ist defekt."
  ],
  "la": [
   "Casus 2: Inscriptio erronea",
   "Depone solum recentissimum exemplar ex `/home/deploy/backups` in db01 in `~/archive`. Nomen breve `db` in configuratione SSH tua fractum est."
  ],
  "th": [
   "สถานการณ์ที่ 2: ที่อยู่ผิด",
   "ดาวน์โหลดเฉพาะข้อมูลสำรองล่าสุดจาก `/home/deploy/backups` บน db01 ไปยัง `~/archive` ชื่อสั้น `db` ในการตั้งค่า SSH ของคุณใช้ไม่ได้"
  ],
  "ja": [
   "シナリオ 2: 間違ったアドレス",
   "db01 の `/home/deploy/backups` から最新のバックアップだけを `~/archive` にダウンロードしてください。SSH 設定の短い名前 `db` は壊れています。"
  ],
  "zh": [
   "场景 2：错误的地址",
   "只把 db01 上 `/home/deploy/backups` 里最新的备份下载到 `~/archive`。你的 SSH 配置中的短名称 `db` 是坏的。"
  ]
 },
 "c5-sc-harden": {
  "es": [
   "Escenario 3: Después del ataque",
   "Refuerza SSH: desactiva el acceso de root y por contraseña en `/etc/ssh/sshd_config` y aplica el cambio, bloquea la IP con más inicios de sesión fallidos en `/var/log/auth.log` e instala `fail2ban`. Mantén ssh en marcha."
  ],
  "de": [
   "Szenario 3: Nach dem Einbruch",
   "Härte SSH: Schalte Root-Login und Passwort-Logins in `/etc/ssh/sshd_config` ab und wende die Änderung an, sperre die IP-Adresse mit den meisten fehlgeschlagenen Anmeldungen in `/var/log/auth.log` und installiere `fail2ban`. Lass ssh weiterlaufen."
  ],
  "la": [
   "Casus 3: Post irruptionem",
   "Muni SSH: exstingue aditum root et aditus per signum arcanum in `/etc/ssh/sshd_config` et applica mutationem, impedi inscriptionem IP cum plurimis aditibus frustratis in `/var/log/auth.log`, et instrue `fail2ban`. ssh currere sine."
  ],
  "th": [
   "สถานการณ์ที่ 3: หลังการบุกรุก",
   "เสริมความแข็งแกร่งให้ SSH: ปิดการเข้าสู่ระบบ root และการเข้าสู่ระบบด้วยรหัสผ่านใน `/etc/ssh/sshd_config` และใช้การเปลี่ยนแปลง บล็อกที่อยู่ IP ที่เข้าสู่ระบบล้มเหลวมากที่สุดใน `/var/log/auth.log` และติดตั้ง `fail2ban` ให้ ssh ทำงานต่อไป"
  ],
  "ja": [
   "シナリオ 3: 侵入のあとで",
   "SSH を堅牢にしてください。`/etc/ssh/sshd_config` で root ログインとパスワードログインを無効にして反映し、`/var/log/auth.log` で失敗したログインが最も多い IP アドレスをブロックし、`fail2ban` をインストールします。ssh は動かし続けてください。"
  ],
  "zh": [
   "场景 3：入侵之后",
   "加固 SSH：在 `/etc/ssh/sshd_config` 中关闭 root 登录和密码登录并使更改生效，封锁 `/var/log/auth.log` 中登录失败次数最多的 IP 地址，并安装 `fail2ban`。保持 ssh 运行。"
  ]
 },
 "exam-5": {
  "es": [
   "Cuestionario: Acceso remoto y paquetes",
   ""
  ],
  "de": [
   "Quiz: Fernzugriff und Pakete",
   ""
  ],
  "la": [
   "Quaestiuncula: Accessus remotus et fasciculi",
   ""
  ],
  "th": [
   "แบบทดสอบ: การเข้าถึงระยะไกลและแพ็กเกจ",
   ""
  ],
  "ja": [
   "クイズ：リモートアクセスとパッケージ",
   ""
  ],
  "zh": [
   "测验：远程访问与软件包",
   ""
  ]
 }
};
export const B5 = {
 "c5-keygen": {
  "es": "Iniciar sesión en un servidor remoto con contraseña tiene una debilidad seria, porque las contraseñas pueden adivinarse, robarse o probarse millones de veces con un bot. Las claves SSH lo resuelven dándote un par de archivos que funcionan juntos: una clave privada que nunca sale de tu máquina y una clave pública que puedes compartir libremente. El comando `ssh-keygen -t ed25519` crea ese par, donde `-t` elige el tipo de clave y ed25519 es una opción moderna, rápida y segura. Las claves se guardan en la carpeta oculta `~/.ssh`, como `id_ed25519` la privada y `id_ed25519.pub` la pública. Un servidor que tiene tu clave pública puede comprobar que un acceso viene realmente del dueño de la clave privada, sin que ningún secreto viaje por la red. Puedes mostrar la clave pública con `cat ~/.ssh/id_ed25519.pub`, pero nunca debes compartir la privada, por eso solo tú puedes leerla. Las herramientas reales piden una frase de contraseña al crear la clave, pero este laboratorio se salta esa pregunta para ir más rápido.",
  "de": "Die Anmeldung an einem entfernten Server mit Passwort hat eine ernste Schwäche, denn Passwörter lassen sich erraten, stehlen oder von einem Bot millionenfach durchprobieren. SSH-Schlüssel lösen das, indem sie dir ein Paar zusammenarbeitender Dateien geben: einen privaten Schlüssel, der deinen Rechner nie verlässt, und einen öffentlichen Schlüssel, den du frei weitergeben kannst. Der Befehl `ssh-keygen -t ed25519` erzeugt so ein Paar, wobei `-t` den Schlüsseltyp wählt und ed25519 eine moderne, schnelle und sichere Wahl ist. Die Schlüssel werden im versteckten Ordner `~/.ssh` gespeichert, als `id_ed25519` der private und als `id_ed25519.pub` der öffentliche. Ein Server mit deinem öffentlichen Schlüssel kann beweisen, dass eine Anmeldung wirklich vom Besitzer des privaten Schlüssels kommt, ohne dass ein Geheimnis über das Netz geht. Du kannst den öffentlichen Schlüssel mit `cat ~/.ssh/id_ed25519.pub` ausgeben, doch den privaten darfst du nie weitergeben, weshalb nur du ihn lesen kannst. Echte Werkzeuge fragen beim Erstellen nach einer Passphrase, doch dieses Labor überspringt die Frage, um es kurz zu halten.",
  "la": "Aditus ad servatorem remotum per signum arcanum gravem infirmitatem habet, quia signa arcana coniectari, furari aut a bot milliones vices temptari possunt. Claves SSH hoc solvunt, dum tibi par fasciculorum dant qui una operantur: clavem privatam quae machinam tuam numquam relinquit, et clavem publicam quam libere communicare potes. Imperium `ssh-keygen -t ed25519` tale par creat, ubi `-t` genus clavis eligit et ed25519 electio recens, celeris et tuta est. Claves in plica occulta `~/.ssh` servantur, `id_ed25519` pro privata et `id_ed25519.pub` pro publica. Servator qui clavem tuam publicam habet probare potest aditum vere a possessore clavis privatae venire, sine ullo secreto per rete transeunte. Clavem publicam imprimere potes per `cat ~/.ssh/id_ed25519.pub`, sed privatam numquam communicare debes, quapropter a te solo legi potest. Instrumenta vera, cum clavem creant, locutionem arcanam petunt, sed hoc laboratorium illam quaestionem omittit ut breve sit.",
  "th": "การเข้าสู่เซิร์ฟเวอร์ระยะไกลด้วยรหัสผ่านมีจุดอ่อนร้ายแรง เพราะรหัสผ่านอาจถูกเดา ถูกขโมย หรือถูกบอทลองซ้ำหลายล้านครั้ง คีย์ SSH แก้ปัญหานี้ด้วยการให้ไฟล์หนึ่งคู่ที่ทำงานร่วมกัน คือคีย์ส่วนตัวที่ไม่เคยออกจากเครื่องของคุณ และคีย์สาธารณะที่แบ่งปันได้อย่างอิสระ คำสั่ง `ssh-keygen -t ed25519` สร้างคู่คีย์เช่นนี้ โดย `-t` เลือกชนิดของคีย์ และ ed25519 เป็นตัวเลือกที่ทันสมัย เร็ว และปลอดภัย คีย์ถูกบันทึกในโฟลเดอร์ซ่อน `~/.ssh` โดยใช้ชื่อ `id_ed25519` สำหรับคีย์ส่วนตัว และ `id_ed25519.pub` สำหรับคีย์สาธารณะ เซิร์ฟเวอร์ที่มีคีย์สาธารณะของคุณพิสูจน์ได้ว่าการเข้าสู่ระบบมาจากเจ้าของคีย์ส่วนตัวจริง โดยไม่มีความลับใดเดินทางผ่านเครือข่าย คุณพิมพ์คีย์สาธารณะได้ด้วย `cat ~/.ssh/id_ed25519.pub` แต่ห้ามแบ่งปันคีย์ส่วนตัวเด็ดขาด จึงให้อ่านได้เฉพาะคุณคนเดียว เครื่องมือจริงจะถามวลีรหัสผ่านตอนสร้างคีย์ แต่ห้องทดลองนี้ข้ามคำถามนั้นเพื่อให้กระชับ",
  "ja": "パスワードでリモートサーバーにログインすることには深刻な弱点があり、パスワードは推測されたり盗まれたり、ボットに何百万回も試されたりします。SSH 鍵は、連携して働く 1 組のファイルを与えることでこれを解決します。1 つはマシンの外に出ない秘密鍵、もう 1 つは自由に共有できる公開鍵です。`ssh-keygen -t ed25519` コマンドはそのペアを作成し、`-t` は鍵の種類を選び、ed25519 は現代的で高速かつ安全な選択です。鍵は隠しフォルダ `~/.ssh` に保存され、秘密鍵は `id_ed25519`、公開鍵は `id_ed25519.pub` になります。あなたの公開鍵を持つサーバーは、秘密鍵の持ち主からのログインだと証明でき、秘密がネットワークを流れることもありません。公開鍵は `cat ~/.ssh/id_ed25519.pub` で表示できますが、秘密鍵は絶対に共有してはならず、そのため自分だけが読めるようになっています。実際のツールは鍵の作成時にパスフレーズを尋ねますが、このラボでは簡潔にするためその質問を省いています。",
  "zh": "用密码登录远程服务器有一个严重的弱点，因为密码可能被猜到、被窃取，或被机器人尝试几百万次。SSH 密钥通过给你一对协同工作的文件来解决这个问题：一个永远不离开你机器的私钥，和一个可以自由分享的公钥。命令 `ssh-keygen -t ed25519` 会创建这样一对密钥，其中 `-t` 选择密钥类型，ed25519 是现代、快速又安全的选择。密钥保存在隐藏文件夹 `~/.ssh` 中，私钥叫 `id_ed25519`，公钥叫 `id_ed25519.pub`。持有你公钥的服务器可以证明登录确实来自私钥的持有者，而且没有任何秘密在网络上传输。你可以用 `cat ~/.ssh/id_ed25519.pub` 打印公钥，但绝不能分享私钥，所以它只有你自己能读取。真实的工具在创建密钥时会询问口令短语，但这个实验室为了简短跳过了这个问题。"
 },
 "c5-copy-id": {
  "es": "Una clave pública no sirve de nada hasta que el servidor la conoce, así que el siguiente paso es colocarla en la máquina a la que quieres llegar. En el servidor, las claves que pueden iniciar sesión se listan en el archivo `~/.ssh/authorized_keys` de la cuenta con la que entras. El comando `ssh-copy-id deploy@web01` añade tu clave pública a ese archivo, donde `deploy` es el nombre de la cuenta y `web01` es el nombre del servidor. La parte anterior a la arroba es el usuario de la máquina remota, que puede ser distinto de tu nombre de usuario local. Un servidor real pide una vez la contraseña de la cuenta en este paso, y el laboratorio supone que la escribiste bien. Después, los accesos a esa cuenta ya no necesitan contraseña, porque la clave demuestra quién eres. Si ejecutas el comando sin haber creado antes una clave, se detiene con un error, así que el orden importa.",
  "de": "Ein öffentlicher Schlüssel bewirkt nichts, solange der Server ihn nicht kennt, deshalb ist der nächste Schritt, ihn auf dem Rechner abzulegen, den du erreichen willst. Auf dem Server stehen die Schlüssel, die sich anmelden dürfen, in der Datei `~/.ssh/authorized_keys` des Kontos, mit dem du dich anmeldest. Der Befehl `ssh-copy-id deploy@web01` hängt deinen öffentlichen Schlüssel an diese Datei an, wobei `deploy` der Kontoname und `web01` der Name des Servers ist. Der Teil vor dem At-Zeichen ist der Benutzer auf dem entfernten Rechner, der sich von deinem lokalen Benutzernamen unterscheiden kann. Ein echter Server fragt bei diesem Schritt einmal nach dem Kontopasswort, und das Labor nimmt an, du hättest es richtig eingegeben. Danach brauchen Anmeldungen an dieses Konto kein Passwort mehr, weil der Schlüssel beweist, wer du bist. Führst du den Befehl aus, ohne vorher einen Schlüssel erstellt zu haben, bricht er mit einem Fehler ab, die Reihenfolge ist also wichtig.",
  "la": "Clavis publica nihil agit donec servator eam cognoscit, itaque proximus gradus est eam in machina ponere quam attingere vis. In servatore claves quae aditum habent in fasciculo `~/.ssh/authorized_keys` rationis qua intras enumerantur. Imperium `ssh-copy-id deploy@web01` clavem tuam publicam ad illum fasciculum adicit, ubi `deploy` nomen rationis et `web01` nomen servatoris est. Pars ante signum \"at\" est usor in machina remota, qui a nomine usoris locali differre potest. Servator verus hoc gradu semel signum arcanum rationis petit, et laboratorium te id recte scripsisse putat. Postea aditus ad illam rationem signo arcano non iam egent, quia clavis probat quis sis. Si imperium agis antequam clavem creavisti, cum errore sistit, itaque ordo magni refert.",
  "th": "คีย์สาธารณะไม่มีประโยชน์จนกว่าเซิร์ฟเวอร์จะรู้จักมัน ขั้นต่อไปจึงคือการวางคีย์สาธารณะไว้บนเครื่องที่คุณต้องการเข้าถึง บนเซิร์ฟเวอร์ คีย์ที่ได้รับอนุญาตให้เข้าสู่ระบบจะอยู่ในไฟล์ `~/.ssh/authorized_keys` ของบัญชีที่คุณใช้เข้าสู่ระบบ คำสั่ง `ssh-copy-id deploy@web01` ต่อคีย์สาธารณะของคุณลงในไฟล์นั้น โดย `deploy` คือชื่อบัญชี และ `web01` คือชื่อเซิร์ฟเวอร์ ส่วนที่อยู่หน้าเครื่องหมายแอตคือผู้ใช้บนเครื่องระยะไกล ซึ่งอาจต่างจากชื่อผู้ใช้ในเครื่องของคุณ เซิร์ฟเวอร์จริงจะถามรหัสผ่านของบัญชีหนึ่งครั้งในขั้นตอนนี้ และห้องทดลองสมมติว่าคุณพิมพ์ถูกต้อง หลังจากนั้น การเข้าสู่บัญชีนั้นไม่ต้องใช้รหัสผ่านอีก เพราะคีย์พิสูจน์ตัวตนของคุณ หากรันคำสั่งโดยยังไม่ได้สร้างคีย์ มันจะหยุดพร้อมข้อผิดพลาด ลำดับจึงสำคัญ",
  "ja": "公開鍵は、サーバーがそれを知るまで何の役にも立たないので、次の手順は、接続したいマシンに公開鍵を置くことです。サーバー上では、ログインを許可された鍵は、ログインするアカウントの `~/.ssh/authorized_keys` ファイルに並んでいます。`ssh-copy-id deploy@web01` コマンドは、そのファイルにあなたの公開鍵を追加します。ここで `deploy` はアカウント名、`web01` はサーバーの名前です。アットマークの前はリモートマシン上のユーザーで、手元のユーザー名と異なることがあります。実際のサーバーではこの手順で一度だけアカウントのパスワードを尋ねられ、ラボでは正しく入力したものとみなします。その後は、そのアカウントへのログインにパスワードは要らなくなります、鍵があなたが誰かを証明するからです。先に鍵を作らずにこのコマンドを実行するとエラーで止まるので、順序が大切です。",
  "zh": "公钥在服务器知道它之前毫无作用，所以下一步是把你的公钥放到你想访问的机器上。在服务器上，允许登录的密钥列在你所登录账户的 `~/.ssh/authorized_keys` 文件中。命令 `ssh-copy-id deploy@web01` 会把你的公钥追加到该文件，其中 `deploy` 是账户名，`web01` 是服务器的名称。@ 符号前面的部分是远程机器上的用户，它可能与你本地的用户名不同。真实服务器在这一步会询问一次账户密码，而实验室假定你输入正确。之后登录该账户不再需要密码，因为密钥证明了你的身份。如果你没有先创建密钥就运行这个命令，它会报错停止，所以顺序很重要。"
 },
 "c5-remote": {
  "es": "Una vez instalada tu clave, `ssh deploy@web01` seguido de un comando ejecuta ese comando en la máquina remota y muestra su salida en tu pantalla. Por ejemplo, `ssh deploy@web01 hostname` imprime el nombre del servidor, lo que demuestra que el comando se ejecutó allí y no en tu propia máquina. El mismo patrón sirve para `uptime`, `df -h`, `ls /var/www` y `cat /var/www/notes.txt`, así que puedes inspeccionar un servidor sin abrir una sesión completa. En una terminal real, ejecutar `ssh deploy@web01` sin comando abre un shell interactivo en el servidor, pero este laboratorio solo admite comandos sueltos. Las tuberías y redirecciones se ejecutan en tu lado, de modo que `ssh deploy@web01 hostname > ~/host.txt` guarda la salida remota en un archivo local. Esto facilita reunir información de muchos servidores con un script corto. Comprueba siempre primero el nombre del equipo cuando trabajes con varias máquinas parecidas, porque ejecutar un comando en el servidor equivocado es un error clásico.",
  "de": "Sobald dein Schlüssel installiert ist, führt `ssh deploy@web01` mit einem Befehl dahinter diesen Befehl auf dem entfernten Rechner aus und zeigt die Ausgabe auf deinem Bildschirm. Zum Beispiel gibt `ssh deploy@web01 hostname` den Namen des Servers aus, was beweist, dass der Befehl dort lief und nicht auf deinem eigenen Rechner. Dasselbe Muster funktioniert für `uptime`, `df -h`, `ls /var/www` und `cat /var/www/notes.txt`, sodass du einen Server prüfen kannst, ohne eine volle Sitzung zu öffnen. In einem echten Terminal öffnet `ssh deploy@web01` ohne Befehl eine interaktive Shell auf dem Server, doch dieses Labor unterstützt nur einzelne Befehle. Pipes und Umleitungen laufen weiterhin bei dir, sodass `ssh deploy@web01 hostname > ~/host.txt` die entfernte Ausgabe in einer lokalen Datei speichert. So lassen sich mit einem kurzen Skript leicht Informationen von vielen Servern sammeln. Prüfe immer zuerst den Hostnamen, wenn du an mehreren ähnlichen Rechnern arbeitest, denn ein Befehl auf dem falschen Server ist ein klassischer Fehler.",
  "la": "Cum clavis tua instructa est, `ssh deploy@web01` cum imperio sequente id imperium in machina remota exsequitur et exitum in tuo velo ostendit. Exempli gratia, `ssh deploy@web01 hostname` nomen servatoris imprimit, quod probat imperium illic actum esse et non in tua machina. Eadem forma valet pro `uptime`, `df -h`, `ls /var/www` et `cat /var/www/notes.txt`, itaque servatorem inspicere potes sine sessione plena aperienda. In termino vero `ssh deploy@web01` sine imperio testam interactivam in servatore aperit, sed hoc laboratorium singula tantum imperia sustinet. Fistulae et redirectiones adhuc in parte tua aguntur, itaque `ssh deploy@web01 hostname > ~/host.txt` exitum remotum in fasciculo locali servat. Hoc facile reddit informationes a multis servatoribus cum brevi scripto colligere. Semper nomen machinae primum inspice cum in pluribus similibus laboras, quia imperium in servatore errato agere error classicus est.",
  "th": "เมื่อติดตั้งคีย์แล้ว `ssh deploy@web01` ตามด้วยคำสั่งจะรันคำสั่งนั้นบนเครื่องระยะไกลและพิมพ์ผลลัพธ์บนหน้าจอของคุณ ตัวอย่างเช่น `ssh deploy@web01 hostname` พิมพ์ชื่อเซิร์ฟเวอร์ ซึ่งพิสูจน์ว่าคำสั่งรันที่นั่นไม่ใช่บนเครื่องของคุณเอง รูปแบบเดียวกันใช้ได้กับ `uptime` `df -h` `ls /var/www` และ `cat /var/www/notes.txt` คุณจึงตรวจเซิร์ฟเวอร์ได้โดยไม่ต้องเปิดเซสชันเต็มรูปแบบ ในเทอร์มินัลจริง การรัน `ssh deploy@web01` โดยไม่มีคำสั่งจะเปิดเชลล์แบบโต้ตอบบนเซิร์ฟเวอร์ แต่ห้องทดลองนี้รองรับเฉพาะคำสั่งเดี่ยว ไปป์และการเปลี่ยนเส้นทางยังรันที่ฝั่งคุณ ดังนั้น `ssh deploy@web01 hostname > ~/host.txt` จึงบันทึกผลลัพธ์ระยะไกลลงไฟล์ในเครื่อง วิธีนี้ทำให้รวบรวมข้อมูลจากเซิร์ฟเวอร์จำนวนมากด้วยสคริปต์สั้น ๆ ได้ง่าย ควรตรวจชื่อโฮสต์ก่อนเสมอเมื่อทำงานกับเครื่องที่คล้ายกันหลายเครื่อง เพราะการรันคำสั่งบนเซิร์ฟเวอร์ผิดตัวเป็นความผิดพลาดคลาสสิก",
  "ja": "鍵をインストールしたら、`ssh deploy@web01` の後ろにコマンドを付けると、そのコマンドがリモートマシンで実行され、出力があなたの画面に表示されます。たとえば `ssh deploy@web01 hostname` はサーバーの名前を表示し、コマンドが自分のマシンではなくそこで実行されたことを証明します。同じ形は `uptime`、`df -h`、`ls /var/www`、`cat /var/www/notes.txt` でも使えるので、完全なセッションを開かずにサーバーを調べられます。実際のターミナルでは、コマンドなしで `ssh deploy@web01` を実行するとサーバー上の対話シェルが開きますが、このラボは単発のコマンドだけに対応しています。パイプとリダイレクトは手元側で実行されるので、`ssh deploy@web01 hostname > ~/host.txt` はリモートの出力をローカルのファイルに保存します。これにより、短いスクリプトで多数のサーバーから情報を集めるのが簡単になります。似たマシンが複数あるときは、まずホスト名を確認しましょう。間違ったサーバーでコマンドを実行するのは典型的な失敗だからです。",
  "zh": "安装好密钥之后，在 `ssh deploy@web01` 后面加一个命令，就会在远程机器上运行该命令，并把输出显示在你的屏幕上。例如，`ssh deploy@web01 hostname` 会打印服务器的名称，这证明命令是在那里运行的，而不是在你自己的机器上。同样的写法也适用于 `uptime`、`df -h`、`ls /var/www` 和 `cat /var/www/notes.txt`，所以你无需打开完整会话就能检查服务器。在真实终端中，不带命令运行 `ssh deploy@web01` 会在服务器上打开交互式 shell，但这个实验室只支持单个命令。管道和重定向仍然在你这一侧运行，所以 `ssh deploy@web01 hostname > ~/host.txt` 会把远程输出保存到本地文件中。这让你可以用一个简短的脚本轻松地从许多服务器收集信息。在操作多台相似的机器时，请先检查主机名，因为在错误的服务器上运行命令是一个经典的失误。"
 },
 "c5-scp": {
  "es": "A menudo necesitas mover un archivo entre tu máquina y un servidor, y el comando para eso es `scp`, que significa copia segura. Funciona como `cp`, salvo que un lugar remoto se escribe como `user@host:path`, con dos puntos entre el host y la ruta. Para subir, pon primero el archivo local y al final el destino remoto, como en `scp ~/projects/report.txt deploy@web01:/home/deploy/`. Para descargar, invierte el orden, como en `scp deploy@web01:/home/deploy/server-notes.txt ~/`, donde `~/` significa tu carpeta personal. Cuando el destino termina en una barra o es una carpeta existente, el archivo conserva su nombre dentro de ella. La transferencia usa la misma clave que `ssh`, así que no hace falta contraseña una vez instalada tu clave. Después de copiar, confirma el resultado listando la carpeta, por ejemplo con `ssh deploy@web01 ls /home/deploy`.",
  "de": "Oft musst du eine Datei zwischen deinem Rechner und einem Server verschieben, und dafür dient der Befehl `scp`, die Abkürzung für Secure Copy. Er funktioniert wie `cp`, nur dass ein entfernter Ort als `user@host:path` geschrieben wird, mit einem Doppelpunkt zwischen Host und Pfad. Zum Hochladen steht die lokale Datei zuerst und der entfernte Ort zuletzt, wie in `scp ~/projects/report.txt deploy@web01:/home/deploy/`. Zum Herunterladen kehrst du die Reihenfolge um, wie in `scp deploy@web01:/home/deploy/server-notes.txt ~/`, wobei `~/` deinen Home-Ordner bedeutet. Endet das Ziel mit einem Schrägstrich oder ist ein vorhandener Ordner, behält die Datei darin ihren Namen. Die Übertragung nutzt denselben Schlüssel wie `ssh`, daher ist kein Passwort nötig, sobald dein Schlüssel installiert ist. Bestätige das Ergebnis nach dem Kopieren, indem du den Ordner auflistest, zum Beispiel mit `ssh deploy@web01 ls /home/deploy`.",
  "la": "Saepe fasciculum inter machinam tuam et servatorem movere debes, et imperium ad hoc est `scp`, quod significat copiam tutam. Operatur ut `cp`, nisi quod locus remotus scribitur ut `user@host:path`, cum duobus punctis inter hospitem et viam. Ad imponendum, fasciculum localem primum et locum remotum ultimum pone, ut in `scp ~/projects/report.txt deploy@web01:/home/deploy/`. Ad deponendum, ordinem inverte, ut in `scp deploy@web01:/home/deploy/server-notes.txt ~/`, ubi `~/` plicam domesticam tuam significat. Cum destinatio in obliquam lineam desinit aut plica exstans est, fasciculus nomen suum in ea servat. Translatio eadem clavi utitur qua `ssh`, itaque signum arcanum non opus est ubi clavis tua instructa est. Post copiam eventum confirma plicam enumerando, exempli gratia per `ssh deploy@web01 ls /home/deploy`.",
  "th": "บ่อยครั้งที่คุณต้องย้ายไฟล์ระหว่างเครื่องของคุณกับเซิร์ฟเวอร์ และคำสั่งสำหรับงานนี้คือ `scp` ซึ่งย่อมาจากการคัดลอกอย่างปลอดภัย มันทำงานเหมือน `cp` เว้นแต่ตำแหน่งระยะไกลเขียนเป็น `user@host:path` โดยมีเครื่องหมายทวิภาคคั่นระหว่างโฮสต์กับพาธ การอัปโหลดให้วางไฟล์ในเครื่องไว้ก่อนและปลายทางระยะไกลไว้ท้าย เช่น `scp ~/projects/report.txt deploy@web01:/home/deploy/` การดาวน์โหลดให้สลับลำดับ เช่น `scp deploy@web01:/home/deploy/server-notes.txt ~/` โดย `~/` หมายถึงโฟลเดอร์โฮมของคุณ เมื่อปลายทางลงท้ายด้วยเครื่องหมายทับหรือเป็นโฟลเดอร์ที่มีอยู่ ไฟล์จะคงชื่อเดิมไว้ในนั้น การโอนใช้คีย์เดียวกับ `ssh` จึงไม่ต้องใช้รหัสผ่านเมื่อติดตั้งคีย์แล้ว หลังคัดลอก ให้ยืนยันผลด้วยการแสดงรายการโฟลเดอร์ เช่น `ssh deploy@web01 ls /home/deploy`",
  "ja": "自分のマシンとサーバーの間でファイルを移したいことはよくあり、そのためのコマンドが、安全なコピーを意味する `scp` です。`cp` と同じように動きますが、リモートの場所は `user@host:path` と書き、ホストとパスの間にコロンを入れます。アップロードでは、ローカルのファイルを先に、リモートの場所を最後に置きます、例は `scp ~/projects/report.txt deploy@web01:/home/deploy/` です。ダウンロードでは順序を逆にします。例は `scp deploy@web01:/home/deploy/server-notes.txt ~/` で、`~/` は自分のホームフォルダを表します。宛先がスラッシュで終わるか既存のフォルダであれば、ファイルはその中で元の名前を保ちます。転送には `ssh` と同じ鍵が使われるので、鍵をインストールしたあとはパスワードが要りません。コピーのあとは、たとえば `ssh deploy@web01 ls /home/deploy` のようにフォルダを一覧して結果を確かめましょう。",
  "zh": "你经常需要在自己的机器和服务器之间移动文件，用于此的命令是 `scp`，意思是安全复制。它的用法和 `cp` 类似，只是远程位置写成 `user@host:path`，主机和路径之间有一个冒号。上传时，把本地文件放在前面，远程位置放在最后，例如 `scp ~/projects/report.txt deploy@web01:/home/deploy/`。下载时顺序相反，例如 `scp deploy@web01:/home/deploy/server-notes.txt ~/`，其中 `~/` 表示你的主目录。当目的地以斜杠结尾或是已有的文件夹时，文件会在其中保留原来的名字。传输使用与 `ssh` 相同的密钥，所以安装好密钥后不需要密码。复制之后，请列出文件夹来确认结果，例如用 `ssh deploy@web01 ls /home/deploy`。"
 },
 "c5-config": {
  "es": "Escribir cada vez un usuario y un nombre de host largos es tedioso, y el archivo `~/.ssh/config` te permite definir nombres cortos. Un bloque empieza con una línea `Host web`, seguida de líneas con sangría como `HostName web01` y `User deploy`. Después, `ssh web hostname` significa exactamente lo mismo que `ssh deploy@web01 hostname`. El mismo nombre corto funciona con `scp` y `ssh-copy-id`, por ejemplo `scp web:/home/deploy/server-notes.txt ~/`. Puedes tener un bloque por servidor, de modo que toda una flota se convierte en una lista de nombres fáciles. El archivo es texto plano, así que puedes crearlo con `echo` y las redirecciones del Capítulo 2, usando `>` para la primera línea y `>>` para añadir las demás. Un error de escritura en una línea `HostName` es una causa común de que una conexión deje de funcionar de repente, algo que conviene recordar cuando diagnostiques problemas.",
  "de": "Jedes Mal einen langen Benutzer- und Hostnamen zu tippen ist mühsam, und die Datei `~/.ssh/config` erlaubt dir stattdessen kurze Namen. Ein Block beginnt mit einer Zeile `Host web`, gefolgt von eingerückten Zeilen wie `HostName web01` und `User deploy`. Danach bedeutet `ssh web hostname` genau dasselbe wie `ssh deploy@web01 hostname`. Derselbe Kurzname funktioniert mit `scp` und `ssh-copy-id`, zum Beispiel `scp web:/home/deploy/server-notes.txt ~/`. Du kannst pro Server einen Block anlegen, sodass eine ganze Flotte zu einer Liste einfacher Namen wird. Die Datei ist reiner Text, du kannst sie also mit `echo` und den Umleitungen aus Kapitel 2 erstellen, mit `>` für die erste Zeile und `>>` für die weiteren. Ein Tippfehler in einer `HostName`-Zeile ist ein häufiger Grund, warum eine Verbindung plötzlich nicht mehr funktioniert, was bei der Fehlersuche gut zu wissen ist.",
  "la": "Singulis vicibus longum nomen usoris et hospitis scribere taediosum est, et fasciculus `~/.ssh/config` tibi nomina brevia definire sinit. Frustum incipit a linea `Host web`, quam sequuntur lineae indentatae ut `HostName web01` et `User deploy`. Postea `ssh web hostname` idem prorsus significat quod `ssh deploy@web01 hostname`. Idem nomen breve cum `scp` et `ssh-copy-id` valet, exempli gratia `scp web:/home/deploy/server-notes.txt ~/`. Unum frustum per servatorem habere potes, ita ut tota classis index nominum facilium fiat. Fasciculus textus simplex est, itaque eum cum `echo` et redirectionibus ex Capite 2 creare potes, utens `>` pro prima linea et `>>` ad ceteras addendas. Error scribendi in linea `HostName` causa frequens est cur nexus subito cesset, quod memoria dignum est cum difficultates solvis.",
  "th": "การพิมพ์ชื่อผู้ใช้และชื่อโฮสต์ยาว ๆ ทุกครั้งเป็นเรื่องน่าเบื่อ และไฟล์ `~/.ssh/config` ให้คุณกำหนดชื่อสั้นแทนได้ บล็อกเริ่มด้วยบรรทัด `Host web` ตามด้วยบรรทัดที่ย่อหน้า เช่น `HostName web01` และ `User deploy` หลังจากนั้น `ssh web hostname` มีความหมายเหมือน `ssh deploy@web01 hostname` ทุกประการ ชื่อสั้นเดียวกันใช้ได้กับ `scp` และ `ssh-copy-id` เช่น `scp web:/home/deploy/server-notes.txt ~/` คุณเก็บหนึ่งบล็อกต่อเซิร์ฟเวอร์ได้ ทำให้ทั้งกลุ่มเครื่องกลายเป็นรายการชื่อที่จำง่าย ไฟล์นี้เป็นข้อความธรรมดา คุณจึงสร้างด้วย `echo` และการเปลี่ยนเส้นทางจากบทที่ 2 โดยใช้ `>` สำหรับบรรทัดแรก และ `>>` เพื่อเพิ่มบรรทัดอื่น การพิมพ์ผิดในบรรทัด `HostName` เป็นสาเหตุที่พบบ่อยที่ทำให้การเชื่อมต่อหยุดทำงานกะทันหัน ซึ่งควรจำไว้เมื่อแก้ปัญหา",
  "ja": "長いユーザー名とホスト名を毎回入力するのは面倒ですが、`~/.ssh/config` ファイルを使うと短い名前を定義できます。ブロックは `Host web` という行で始まり、そのあとに `HostName web01` や `User deploy` のようなインデントされた行が続きます。そうすると、`ssh web hostname` は `ssh deploy@web01 hostname` とまったく同じ意味になります。同じ短い名前は `scp` や `ssh-copy-id` でも使え、たとえば `scp web:/home/deploy/server-notes.txt ~/` と書けます。サーバーごとに 1 ブロックを持てるので、多数のマシンが覚えやすい名前の一覧になります。ファイルは単なるテキストなので、第 2 章のリダイレクトと `echo` で作れ、最初の行には `>` を、残りの行を足すには `>>` を使います。`HostName` の行の打ち間違いは、接続が突然つながらなくなるよくある原因なので、トラブルシューティングのときに思い出してください。",
  "zh": "每次都输入很长的用户名和主机名很麻烦，而文件 `~/.ssh/config` 可以让你定义短名称。一个配置块以 `Host web` 这一行开头，后面是缩进的行，例如 `HostName web01` 和 `User deploy`。之后，`ssh web hostname` 的含义与 `ssh deploy@web01 hostname` 完全相同。同一个短名称也适用于 `scp` 和 `ssh-copy-id`，例如 `scp web:/home/deploy/server-notes.txt ~/`。你可以为每台服务器保留一个配置块，这样整个服务器群就变成一份好记的名称列表。这个文件是纯文本，所以你可以用 `echo` 和第 2 章的重定向来创建它，第一行用 `>`，后面的行用 `>>` 追加。`HostName` 行里的拼写错误是连接突然失效的常见原因，排查问题时值得记住。"
 },
 "c5-apt": {
  "es": "El software de Debian y Ubuntu viene en paquetes, y la herramienta que los instala es `apt`. Los paquetes proceden de repositorios en línea, y tu máquina guarda una lista local de lo que contienen, que se actualiza con `sudo apt update`. Hasta que ejecutes esa actualización, la lista puede estar vacía u obsoleta, así que un paquete puede parecer inexistente aunque exista. Después, `sudo apt install tree` descarga el paquete con sus dependencias y lo deja todo configurado. Instalar y eliminar software cambia todo el sistema, por eso estos comandos necesitan `sudo`. Tras la instalación hay un comando nuevo disponible, y `which tree` muestra dónde está. Pruébalo con `tree ~/projects`, que dibuja una carpeta como un árbol con sangrías y es ideal para tener una visión general.",
  "de": "Software unter Debian und Ubuntu kommt in Paketen, und das Werkzeug, das sie installiert, heißt `apt`. Die Pakete stammen aus Online-Repositories, und dein Rechner führt eine lokale Liste ihres Inhalts, die du mit `sudo apt update` auffrischst. Bis du dieses Update ausführst, kann die Liste leer oder veraltet sein, sodass ein Paket zu fehlen scheint, obwohl es existiert. Danach lädt `sudo apt install tree` das Paket samt Abhängigkeiten herunter und richtet alles ein. Software zu installieren und zu entfernen verändert das ganze System, deshalb brauchen diese Befehle `sudo`. Nach der Installation steht ein neuer Befehl bereit, und `which tree` zeigt, wo er liegt. Probiere ihn mit `tree ~/projects` aus, das einen Ordner als eingerückten Baum zeichnet und sich gut für einen Überblick eignet.",
  "la": "Programmata in Debian et Ubuntu in fasciculis veniunt, et instrumentum quod ea instruit est `apt`. Fasciculi ex repositoriis interretialibus veniunt, et machina tua indicem localem eorum quae continent servat, quem per `sudo apt update` renovas. Donec hanc renovationem agis, index vacuus aut vetus esse potest, itaque fasciculus deesse videri potest quamvis exstet. Tum `sudo apt install tree` fasciculum cum dependentiis suis deponit et omnia instruit. Programmata instruere et removere totum systema mutat, quapropter haec imperia `sudo` requirunt. Post instructionem novum imperium praesto est, et `which tree` ostendit ubi sit. Experire per `tree ~/projects`, quod plicam ut arborem indentatam delineat et ad summam visionem optimum est.",
  "th": "ซอฟต์แวร์บน Debian และ Ubuntu มาในรูปแพ็กเกจ และเครื่องมือที่ติดตั้งมันคือ `apt` แพ็กเกจมาจากคลังออนไลน์ และเครื่องของคุณเก็บรายการในเครื่องว่ามีอะไรบ้าง ซึ่งรีเฟรชด้วย `sudo apt update` จนกว่าคุณจะรันการอัปเดตนั้น รายการอาจว่างหรือล้าสมัย ทำให้แพ็กเกจดูเหมือนไม่มีทั้งที่มีอยู่ จากนั้น `sudo apt install tree` ดาวน์โหลดแพ็กเกจพร้อมส่วนที่ต้องพึ่งพา และตั้งค่าทุกอย่างให้ การติดตั้งและลบซอฟต์แวร์เปลี่ยนทั้งระบบ คำสั่งเหล่านี้จึงต้องใช้ `sudo` หลังติดตั้งจะมีคำสั่งใหม่ให้ใช้ และ `which tree` พิมพ์ที่อยู่ของมัน ลองใช้ด้วย `tree ~/projects` ซึ่งวาดโฟลเดอร์เป็นต้นไม้แบบย่อหน้า เหมาะสำหรับดูภาพรวม",
  "ja": "Debian や Ubuntu のソフトウェアはパッケージの形で提供され、それをインストールするツールが `apt` です。パッケージはオンラインのリポジトリから届き、マシンはその内容のローカルな一覧を持っていて、`sudo apt update` で更新します。この更新を実行するまで、一覧は空か古いままのことがあり、存在するパッケージが見つからないように見えることがあります。そのうえで `sudo apt install tree` がパッケージと依存するものをダウンロードし、すべてを設定します。ソフトウェアのインストールと削除はシステム全体を変えるので、これらのコマンドには `sudo` が必要です。インストール後は新しいコマンドが使えるようになり、`which tree` はその場所を表示します。`tree ~/projects` で試してみましょう。フォルダをインデント付きの木として描くので、全体像をつかむのに最適です。",
  "zh": "Debian 和 Ubuntu 上的软件以软件包的形式提供，安装它们的工具是 `apt`。软件包来自在线仓库，你的机器保存着其内容的本地列表，用 `sudo apt update` 刷新。在运行这个更新之前，列表可能是空的或已过期，所以软件包可能明明存在却看起来缺失。接着，`sudo apt install tree` 会下载软件包及其依赖，并完成所有设置。安装和删除软件会改变整个系统，所以这些命令需要 `sudo`。安装完成后会多出一个新命令，`which tree` 会打印它所在的位置。用 `tree ~/projects` 试一试，它把文件夹画成缩进的树，非常适合快速了解整体结构。"
 },
 "c5-apt-manage": {
  "es": "Un buen administrador siempre sabe qué hay instalado en un servidor, porque cada paquete adicional puede traer nuevos errores y agujeros de seguridad. El comando `apt list --installed` muestra todos los paquetes instalados, y puedes filtrarlo con `grep`, por ejemplo `apt list --installed | grep nginx`. El más antiguo `dpkg -l` muestra una tabla parecida donde cada línea empieza con `ii` cuando el paquete está totalmente instalado. Para buscar software que aún no tienes, usa `apt search` seguido de una palabra clave, como `apt search nmap`. Cuando un paquete ya no hace falta, `sudo apt remove tree` lo quita de nuevo. Eliminar el software que no se usa mantiene el sistema más pequeño y seguro, una regla básica del refuerzo de servidores. Recuerda que la máquina solo cambia cuando ejecutas estos comandos con `sudo`.",
  "de": "Ein guter Administrator weiß immer, was auf einem Server installiert ist, denn jedes zusätzliche Paket kann neue Fehler und Sicherheitslücken mitbringen. Der Befehl `apt list --installed` gibt jedes installierte Paket aus, und du kannst ihn mit `grep` filtern, zum Beispiel `apt list --installed | grep nginx`. Der ältere Befehl `dpkg -l` zeigt eine ähnliche Tabelle, in der jede Zeile mit `ii` beginnt, wenn das Paket vollständig installiert ist. Um nach Software zu suchen, die du noch nicht hast, nutze `apt search` mit einem Stichwort, etwa `apt search nmap`. Wird ein Paket nicht mehr gebraucht, nimmt `sudo apt remove tree` es wieder weg. Ungenutzte Software zu entfernen hält das System kleiner und sicherer, eine Grundregel der Server-Härtung. Denke daran, dass sich der Rechner nur ändert, wenn du diese Befehle mit `sudo` ausführst.",
  "la": "Bonus administrator semper scit quid in servatore instructum sit, quia omnis fasciculus additus novos errores et foramina securitatis afferre potest. Imperium `apt list --installed` omnem fasciculum instructum imprimit, et eum per `grep` colare potes, exempli gratia `apt list --installed | grep nginx`. Vetustius `dpkg -l` tabulam similem ostendit ubi quaeque linea a `ii` incipit cum fasciculus plene instructus est. Ad programmata quaerenda quae nondum habes, utere `apt search` cum verbo clave, ut `apt search nmap`. Cum fasciculus non iam opus est, `sudo apt remove tree` eum iterum aufert. Programmata non usitata removere systema minus et tutius servat, quod regula fundamentalis munitionis servatoris est. Memento machinam tantum mutari cum haec imperia cum `sudo` agis.",
  "th": "ผู้ดูแลที่ดีรู้เสมอว่ามีอะไรติดตั้งบนเซิร์ฟเวอร์ เพราะแพ็กเกจที่เพิ่มมาทุกตัวอาจนำข้อบกพร่องและช่องโหว่ด้านความปลอดภัยใหม่ ๆ มาด้วย คำสั่ง `apt list --installed` พิมพ์ทุกแพ็กเกจที่ติดตั้ง และคุณกรองมันด้วย `grep` ได้ เช่น `apt list --installed | grep nginx` คำสั่งรุ่นเก่ากว่าอย่าง `dpkg -l` แสดงตารางคล้ายกัน โดยแต่ละบรรทัดขึ้นต้นด้วย `ii` เมื่อแพ็กเกจติดตั้งสมบูรณ์ หากต้องการค้นหาซอฟต์แวร์ที่ยังไม่มี ให้ใช้ `apt search` ตามด้วยคำค้น เช่น `apt search nmap` เมื่อแพ็กเกจไม่จำเป็นอีกต่อไป `sudo apt remove tree` จะนำมันออก การลบซอฟต์แวร์ที่ไม่ได้ใช้ทำให้ระบบเล็กลงและปลอดภัยขึ้น ซึ่งเป็นกฎพื้นฐานของการเสริมความแข็งแกร่งให้เซิร์ฟเวอร์ โปรดจำไว้ว่าเครื่องจะเปลี่ยนก็ต่อเมื่อคุณรันคำสั่งเหล่านี้ด้วย `sudo`",
  "ja": "優れた管理者は、サーバーに何がインストールされているかを常に把握しています。余分なパッケージはすべて、新しいバグやセキュリティホールを持ち込む可能性があるからです。`apt list --installed` コマンドはインストール済みのすべてのパッケージを表示し、`grep` で絞り込めます。たとえば `apt list --installed | grep nginx` です。古い `dpkg -l` も似た表を表示し、パッケージが完全にインストールされている行は `ii` で始まります。まだ持っていないソフトウェアを探すには、`apt search` にキーワードを続けて使い、たとえば `apt search nmap` とします。パッケージが不要になったら、`sudo apt remove tree` で再び取り除けます、使わないソフトウェアを削除するとシステムが小さく安全になり、これはサーバー堅牢化の基本ルールです。マシンが変わるのは、これらのコマンドを `sudo` で実行したときだけだと覚えておきましょう。",
  "zh": "优秀的管理员总是清楚服务器上安装了什么，因为每多一个软件包都可能带来新的漏洞和安全隐患。命令 `apt list --installed` 打印所有已安装的软件包，你可以用 `grep` 过滤它，例如 `apt list --installed | grep nginx`。较老的 `dpkg -l` 显示类似的表格，软件包完全安装时每一行都以 `ii` 开头。要查找你还没有的软件，请使用 `apt search` 加关键词，例如 `apt search nmap`。当某个软件包不再需要时，`sudo apt remove tree` 会再次把它移除。删除不用的软件能让系统更小更安全，这是服务器加固的基本规则。请记住，只有用 `sudo` 运行这些命令，机器才会发生变化。"
 },
 "c5-sshd": {
  "es": "El servidor SSH lee su configuración de `/etc/ssh/sshd_config`, y esos ajustes deciden quién puede entrar y cómo. La línea `PermitRootLogin yes` permite que cualquiera intente entrar como la todopoderosa cuenta root, que es justo lo que hacen primero los atacantes. Ponerla en `no` obliga a entrar como usuario normal y usar `sudo`, lo que además deja un rastro más claro en los registros. La línea `PasswordAuthentication` controla si se aceptan contraseñas, y desactivarla deja solo las claves, que no se pueden adivinar. Puedes cambiar una línea con `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`, usando lo que aprendiste sobre `sed` en el Capítulo 2. El servidor lee este archivo solo al arrancar, así que el cambio surte efecto tras `sudo systemctl restart ssh`. Ten cuidado de no dejarte fuera: comprueba que el acceso con clave funciona antes de desactivar las contraseñas.",
  "de": "Der SSH-Server liest seine Einstellungen aus `/etc/ssh/sshd_config`, und diese Einstellungen entscheiden, wer sich wie anmelden darf. Die Zeile `PermitRootLogin yes` erlaubt es jedem, sich als das allmächtige root-Konto zu versuchen, und genau das tun Angreifer zuerst. Setzt du sie auf `no`, müssen sich Leute als normaler Benutzer anmelden und `sudo` verwenden, was zudem eine klarere Spur in den Protokollen hinterlässt. Die Zeile `PasswordAuthentication` steuert, ob Passwörter überhaupt akzeptiert werden, und schaltest du sie ab, bleiben nur Schlüssel übrig, die man nicht erraten kann. Eine Zeile änderst du mit `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` und nutzt dabei, was du in Kapitel 2 über `sed` gelernt hast. Der Server liest diese Datei nur beim Start, daher gilt die Änderung nach `sudo systemctl restart ssh`. Sperre dich nie selbst aus und stelle deshalb sicher, dass der Schlüssel-Login funktioniert, bevor du Passwörter abschaltest.",
  "la": "Servator SSH optiones suas ex `/etc/ssh/sshd_config` legit, et hae optiones decernunt quis et quomodo intrare possit. Linea `PermitRootLogin yes` omnibus permittit ut ratione omnipotenti root intrare temptent, quod primum faciunt oppugnatores. Eam ad `no` ponere homines cogit ut usores normales intrent et `sudo` utantur, quod etiam vestigium clarius in actis relinquit. Linea `PasswordAuthentication` regit utrum signa arcana omnino accipiantur, eamque exstinguere solas claves relinquit, quae coniectari non possunt. Lineam mutare potes per `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`, utens eo quod de `sed` in Capite 2 didicisti. Servator hunc fasciculum tantum cum incipit legit, itaque mutatio post `sudo systemctl restart ssh` valet. Cave ne te ipsum excludas, itaque cura ut aditus per clavem valeat antequam signa arcana exstinguis.",
  "th": "เซิร์ฟเวอร์ SSH อ่านการตั้งค่าจาก `/etc/ssh/sshd_config` และการตั้งค่าเหล่านี้กำหนดว่าใครเข้าสู่ระบบได้และอย่างไร บรรทัด `PermitRootLogin yes` ให้ใครก็ได้พยายามเข้าสู่ระบบด้วยบัญชี root ผู้มีอำนาจสูงสุด ซึ่งเป็นสิ่งแรกที่ผู้โจมตีทำ การตั้งเป็น `no` บังคับให้ทุกคนเข้าสู่ระบบด้วยผู้ใช้ธรรมดาแล้วใช้ `sudo` ซึ่งยังทิ้งร่องรอยในบันทึกที่ชัดเจนกว่าด้วย บรรทัด `PasswordAuthentication` ควบคุมว่ารับรหัสผ่านหรือไม่ และการปิดมันเหลือเพียงคีย์ ซึ่งเดาไม่ได้ คุณเปลี่ยนบรรทัดได้ด้วย `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` โดยใช้สิ่งที่เรียนเรื่อง `sed` ในบทที่ 2 เซิร์ฟเวอร์อ่านไฟล์นี้เฉพาะตอนเริ่มทำงาน การเปลี่ยนแปลงจึงมีผลหลัง `sudo systemctl restart ssh` ระวังอย่าล็อกตัวเองออกจากระบบ จึงควรตรวจให้แน่ใจว่าการเข้าสู่ระบบด้วยคีย์ใช้ได้ก่อนปิดรหัสผ่าน",
  "ja": "SSH サーバーは設定を `/etc/ssh/sshd_config` から読み込み、この設定が誰がどのようにログインできるかを決めます。`PermitRootLogin yes` という行は、全能の root アカウントとして誰でもログインを試せるようにしてしまい、攻撃者がまず試すのがまさにそれです。これを `no` にすると、通常のユーザーとしてログインして `sudo` を使うことになり、ログにもより明確な記録が残ります。`PasswordAuthentication` の行はパスワードをそもそも受け付けるかどうかを制御し、これを無効にすると、推測できない鍵だけが残ります。行は `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` で変更でき、第 2 章で学んだ `sed` を使います。サーバーはこのファイルを起動時にしか読まないので、変更は `sudo systemctl restart ssh` のあとに有効になります。自分を締め出さないよう、パスワードを無効にする前に鍵でのログインが機能することを確認してください。",
  "zh": "SSH 服务器从 `/etc/ssh/sshd_config` 读取设置，这些设置决定了谁能以什么方式登录。`PermitRootLogin yes` 这一行允许任何人尝试以无所不能的 root 账户登录，而这正是攻击者首先要做的事。把它设为 `no` 会迫使人们以普通用户登录并使用 `sudo`，这也会在日志中留下更清晰的痕迹。`PasswordAuthentication` 这一行控制是否接受密码，关闭它就只剩下无法猜到的密钥。你可以用 `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` 修改一行，用到的是你在第 2 章学到的 `sed`。服务器只在启动时读取这个文件，所以更改要在 `sudo systemctl restart ssh` 之后才会生效。千万小心不要把自己锁在外面，所以在关闭密码之前，请确认密钥登录可以使用。"
 },
 "c5-sc-deploy": {
  "es": "El equipo web espera el informe trimestral en el servidor web01. Tu cuenta nunca se ha conectado a esa máquina, así que todavía no hay clave ni acceso. Configura el acceso sin contraseña, entrega el archivo en la carpeta incoming y comprueba en el propio servidor que de verdad llegó. Todo lo que necesitas se explicó en este capítulo.",
  "de": "Das Web-Team wartet auf dem Server web01 auf den Quartalsbericht. Dein Konto hat sich noch nie mit diesem Rechner verbunden, also gibt es weder Schlüssel noch Zugang. Richte die passwortlose Anmeldung ein, liefere die Datei in den Ordner incoming und prüfe auf dem Server selbst, dass sie wirklich angekommen ist. Alles, was du brauchst, wurde in diesem Kapitel behandelt.",
  "la": "Grex interretialis relationem quartalem in servatore web01 exspectat. Ratio tua numquam ad illam machinam nexa est, itaque nondum clavis neque aditus est. Para aditum sine signo arcano, trade fasciculum in plicam incoming, et in ipso servatore proba eum vere advenisse. Omnia quae opus sunt in hoc capite tractata sunt.",
  "th": "ทีมเว็บกำลังรอรายงานรายไตรมาสบนเซิร์ฟเวอร์ web01 บัญชีของคุณไม่เคยเชื่อมต่อกับเครื่องนั้นมาก่อน จึงยังไม่มีคีย์และยังไม่มีสิทธิ์เข้าถึง ตั้งค่าการเข้าสู่ระบบโดยไม่ใช้รหัสผ่าน ส่งไฟล์เข้าโฟลเดอร์ incoming และตรวจบนเซิร์ฟเวอร์เองว่าไฟล์มาถึงจริง ทุกอย่างที่ต้องใช้ครอบคลุมอยู่ในบทนี้แล้ว",
  "ja": "ウェブチームは、サーバー web01 に置かれる四半期レポートを待っています。あなたのアカウントはそのマシンに一度も接続したことがなく、まだ鍵もアクセス権もありません。パスワードなしのログインを設定し、incoming フォルダにファイルを届け、本当に着いたことをサーバー上で確認してください。必要なことはすべてこの章で扱いました。",
  "zh": "网站团队正在等待服务器 web01 上的季度报告。你的账户从未连接过那台机器，所以还没有密钥，也没有访问权限。设置免密码登录，把文件送到 incoming 文件夹，并在服务器本身上确认它确实到了。你需要的一切都已在本章讲过。"
 },
 "c5-sc-fetch": {
  "es": "Las copias nocturnas de la base de datos están en el servidor db01, y el mes pasado creaste un nombre corto para él. Hoy ese nombre corto agota el tiempo de espera, y el jefe necesita la copia más reciente en tu carpeta de archivo antes del mediodía. En el servidor hay tres copias con fecha, y solo se quiere la última. Compara tu configuración con la dirección de `/etc/hosts`, repara el problema y copia exactamente un archivo.",
  "de": "Die nächtlichen Datenbanksicherungen liegen auf dem Server db01, und du hast dafür letzten Monat einen Kurznamen angelegt. Heute läuft dieser Kurzname in eine Zeitüberschreitung, und der Chef braucht die neueste Sicherung bis Mittag in deinem Archivordner. Auf dem Server liegen drei Sicherungen mit Datum, und nur die letzte wird gebraucht. Vergleiche deine Konfiguration mit der Adresse in `/etc/hosts`, behebe das Problem und kopiere genau eine Datei.",
  "la": "Exempla nocturna basis datorum in servatore db01 sunt, et ei mense proximo nomen breve fecisti. Hodie illud nomen breve tempus exigit, et moderator recentissimum exemplar in plica tua archivi ante meridiem desiderat. In servatore tria exempla cum data servantur, et solum ultimum desideratur. Compara configurationem tuam cum inscriptione in `/etc/hosts`, repara difficultatem, et unum tantum fasciculum copia.",
  "th": "ข้อมูลสำรองฐานข้อมูลรายคืนอยู่บนเซิร์ฟเวอร์ db01 และเดือนที่แล้วคุณสร้างชื่อสั้นสำหรับมันไว้ วันนี้ชื่อสั้นนั้นหมดเวลา และผู้จัดการต้องการข้อมูลสำรองล่าสุดในโฟลเดอร์เก็บถาวรของคุณก่อนเที่ยง บนเซิร์ฟเวอร์มีข้อมูลสำรองสามไฟล์ที่ระบุวันที่ และต้องการเพียงไฟล์ล่าสุด เปรียบเทียบการตั้งค่าของคุณกับที่อยู่ใน `/etc/hosts` แก้ปัญหา และคัดลอกเพียงหนึ่งไฟล์",
  "ja": "夜間のデータベースバックアップはサーバー db01 にあり、先月あなたがその短い名前を作りました。今日はその短い名前がタイムアウトし、マネージャーは正午までに最新のバックアップをあなたのアーカイブフォルダに必要としています。サーバーには日付付きのバックアップが 3 つあり、欲しいのは最新の 1 つだけです。設定を `/etc/hosts` のアドレスと比べて問題を直し、ちょうど 1 つのファイルをコピーしてください。",
  "zh": "每晚的数据库备份存放在服务器 db01 上，上个月你为它建了一个短名称。今天这个短名称超时了，而经理需要在中午前把最新的备份放进你的归档文件夹。服务器上存有三个带日期的备份，只需要最新的那个。把你的配置与 `/etc/hosts` 中的地址对照一下，修复问题，并且恰好只复制一个文件。"
 },
 "c5-sc-harden": {
  "es": "El equipo de seguridad encontró cientos de inicios de sesión fallidos en el registro de tu servidor, y algunos incluso probaron la cuenta root. El servidor SSH sigue con su configuración más débil de fábrica, y nada vigila los ataques repetidos. Mira el registro, encuentra la dirección que más veces falló y cuida de no bloquear a un usuario inofensivo. Después refuerza los ajustes de SSH y añade una herramienta que bloquee atacantes automáticamente, manteniendo el servicio en marcha para tu propio equipo.",
  "de": "Das Sicherheitsteam hat im Protokoll deines Servers Hunderte fehlgeschlagener Anmeldungen gefunden, und einige versuchten es sogar mit dem root-Konto. Der SSH-Server läuft noch mit seinen schwächsten Standardeinstellungen, und nichts achtet auf wiederholte Angriffe. Sieh dir das Protokoll an, finde die Adresse mit den meisten Fehlversuchen und achte darauf, keinen harmlosen Benutzer zu sperren. Härte dann die SSH-Einstellungen und füge ein Werkzeug hinzu, das Angreifer automatisch sperrt, während der Dienst für dein eigenes Team weiterläuft.",
  "la": "Grex securitatis centena aditus frustrata in actis servatoris tui invenit, et aliqui etiam rationem root temptaverunt. Servator SSH adhuc cum infirmissimis optionibus praefinitis configuratur, et nihil repetitas oppugnationes observat. Acta inspice, inveni inscriptionem quae saepissime defecit, et cave ne usorem innocuum impedias. Deinde optiones SSH muni et instrumentum adde quod oppugnatores sponte excludat, dum ministerium pro tuo grege currit.",
  "th": "ทีมความปลอดภัยพบการเข้าสู่ระบบล้มเหลวหลายร้อยครั้งในบันทึกของเซิร์ฟเวอร์ของคุณ และบางครั้งถึงกับลองบัญชี root เซิร์ฟเวอร์ SSH ยังตั้งค่าด้วยค่าเริ่มต้นที่อ่อนแอที่สุด และไม่มีอะไรคอยเฝ้าดูการโจมตีซ้ำ ๆ ดูบันทึก หาที่อยู่ที่ล้มเหลวบ่อยที่สุด และระวังอย่าบล็อกผู้ใช้ที่ไม่มีพิษภัย จากนั้นเสริมการตั้งค่า SSH และเพิ่มเครื่องมือที่แบนผู้โจมตีโดยอัตโนมัติ พร้อมให้บริการทำงานต่อสำหรับทีมของคุณเอง",
  "ja": "セキュリティチームは、サーバーのログに何百もの失敗したログインを見つけ、その一部は root アカウントまで試していました。SSH サーバーはまだ最も弱い既定の設定のままで、繰り返される攻撃を見張るものは何もありません。ログを見て最も多く失敗したアドレスを探し、無害なユーザーをブロックしないよう気をつけてください。そのうえで SSH の設定を堅牢にし、攻撃者を自動で締め出すツールを追加し、自分のチームのためにサービスは動かし続けてください。",
  "zh": "安全团队在你服务器的日志中发现了数百次失败的登录，其中一些甚至尝试了 root 账户。SSH 服务器仍然使用最薄弱的默认配置，也没有任何东西监视重复的攻击。查看日志，找出失败次数最多的地址，并小心不要封锁无害的用户。然后加固 SSH 设置，添加一个自动封禁攻击者的工具，同时让服务继续为你自己的团队运行。"
 },
 "exam-5": {
  "es": "Este cuestionario cubre todo el capítulo de Acceso remoto y paquetes. No hay pistas y tú decides qué herramientas usar. Cada tarea de abajo recibe una marca en cuanto el terminal coincide con ella. Completa las seis tareas para aprobar.",
  "de": "Dieses Quiz deckt alles aus dem Kapitel Fernzugriff und Pakete ab. Es gibt keine Hinweise, und du entscheidest, welche Werkzeuge du benutzt. Jede Aufgabe unten bekommt ein Häkchen, sobald das Terminal ihr entspricht. Erledige alle sechs Aufgaben, um zu bestehen.",
  "la": "Haec quaestiuncula omnia ex capite Accessus remotus et fasciculi complectitur. Indicia non sunt et tu eligis quibus instrumentis utaris. Quodque opus infra notam accipit simulac terminus ei congruit. Perfice omnia sex opera ut transeas.",
  "th": "แบบทดสอบนี้ครอบคลุมทุกอย่างจากบทการเข้าถึงระยะไกลและแพ็กเกจ ไม่มีคำใบ้ และคุณเป็นผู้เลือกเองว่าจะใช้เครื่องมือใด แต่ละงานด้านล่างจะได้เครื่องหมายถูกทันทีที่เทอร์มินัลตรงตามเงื่อนไข ทำทั้งหกงานให้เสร็จเพื่อผ่าน",
  "ja": "このクイズは「リモートアクセスとパッケージ」の章のすべてを扱います。ヒントはなく、どのツールを使うかは自分で決めます。下の各課題は、ターミナルの状態が条件に合った時点でチェックマークが付きます。6つの課題をすべて完了すると合格です。",
  "zh": "这个测验涵盖“远程访问与软件包”一章的全部内容。没有提示，使用哪些工具由你自己决定。下面的每项任务在终端状态符合要求时会立即打上对勾。完成全部六项任务即可通过。"
 }
};
export const H5 = {
 "c5-keygen": {
  "es": "`ssh-keygen -t ed25519`, luego `ls ~/.ssh`, luego `cat ~/.ssh/id_ed25519.pub`",
  "de": "`ssh-keygen -t ed25519`, dann `ls ~/.ssh`, dann `cat ~/.ssh/id_ed25519.pub`",
  "la": "`ssh-keygen -t ed25519`, deinde `ls ~/.ssh`, deinde `cat ~/.ssh/id_ed25519.pub`",
  "th": "`ssh-keygen -t ed25519` แล้ว `ls ~/.ssh` แล้ว `cat ~/.ssh/id_ed25519.pub`",
  "ja": "`ssh-keygen -t ed25519`、次に `ls ~/.ssh`、次に `cat ~/.ssh/id_ed25519.pub`",
  "zh": "`ssh-keygen -t ed25519`，然后 `ls ~/.ssh`，然后 `cat ~/.ssh/id_ed25519.pub`"
 },
 "c5-copy-id": {
  "es": "`ssh-copy-id deploy@web01`",
  "de": "`ssh-copy-id deploy@web01`",
  "la": "`ssh-copy-id deploy@web01`",
  "th": "`ssh-copy-id deploy@web01`",
  "ja": "`ssh-copy-id deploy@web01`",
  "zh": "`ssh-copy-id deploy@web01`"
 },
 "c5-remote": {
  "es": "`ssh deploy@web01 hostname`, luego `ssh deploy@web01 ls /var/www`, luego `ssh deploy@web01 cat /var/www/notes.txt`",
  "de": "`ssh deploy@web01 hostname`, dann `ssh deploy@web01 ls /var/www`, dann `ssh deploy@web01 cat /var/www/notes.txt`",
  "la": "`ssh deploy@web01 hostname`, deinde `ssh deploy@web01 ls /var/www`, deinde `ssh deploy@web01 cat /var/www/notes.txt`",
  "th": "`ssh deploy@web01 hostname` แล้ว `ssh deploy@web01 ls /var/www` แล้ว `ssh deploy@web01 cat /var/www/notes.txt`",
  "ja": "`ssh deploy@web01 hostname`、次に `ssh deploy@web01 ls /var/www`、次に `ssh deploy@web01 cat /var/www/notes.txt`",
  "zh": "`ssh deploy@web01 hostname`，然后 `ssh deploy@web01 ls /var/www`，然后 `ssh deploy@web01 cat /var/www/notes.txt`"
 },
 "c5-scp": {
  "es": "`scp ~/projects/report.txt deploy@web01:/home/deploy/`, luego `scp deploy@web01:/home/deploy/server-notes.txt ~/`",
  "de": "`scp ~/projects/report.txt deploy@web01:/home/deploy/`, dann `scp deploy@web01:/home/deploy/server-notes.txt ~/`",
  "la": "`scp ~/projects/report.txt deploy@web01:/home/deploy/`, deinde `scp deploy@web01:/home/deploy/server-notes.txt ~/`",
  "th": "`scp ~/projects/report.txt deploy@web01:/home/deploy/` แล้ว `scp deploy@web01:/home/deploy/server-notes.txt ~/`",
  "ja": "`scp ~/projects/report.txt deploy@web01:/home/deploy/`、次に `scp deploy@web01:/home/deploy/server-notes.txt ~/`",
  "zh": "`scp ~/projects/report.txt deploy@web01:/home/deploy/`，然后 `scp deploy@web01:/home/deploy/server-notes.txt ~/`"
 },
 "c5-config": {
  "es": "`echo \"Host web\" > ~/.ssh/config`, luego `echo \"HostName web01\" >> ~/.ssh/config`, luego `echo \"User deploy\" >> ~/.ssh/config`, luego `ssh web hostname`",
  "de": "`echo \"Host web\" > ~/.ssh/config`, dann `echo \"HostName web01\" >> ~/.ssh/config`, dann `echo \"User deploy\" >> ~/.ssh/config`, dann `ssh web hostname`",
  "la": "`echo \"Host web\" > ~/.ssh/config`, deinde `echo \"HostName web01\" >> ~/.ssh/config`, deinde `echo \"User deploy\" >> ~/.ssh/config`, deinde `ssh web hostname`",
  "th": "`echo \"Host web\" > ~/.ssh/config` แล้ว `echo \"HostName web01\" >> ~/.ssh/config` แล้ว `echo \"User deploy\" >> ~/.ssh/config` แล้ว `ssh web hostname`",
  "ja": "`echo \"Host web\" > ~/.ssh/config`、次に `echo \"HostName web01\" >> ~/.ssh/config`、次に `echo \"User deploy\" >> ~/.ssh/config`、次に `ssh web hostname`",
  "zh": "`echo \"Host web\" > ~/.ssh/config`，然后 `echo \"HostName web01\" >> ~/.ssh/config`，然后 `echo \"User deploy\" >> ~/.ssh/config`，然后 `ssh web hostname`"
 },
 "c5-apt": {
  "es": "`sudo apt update`, luego `sudo apt install tree`, luego `tree ~/projects`",
  "de": "`sudo apt update`, dann `sudo apt install tree`, dann `tree ~/projects`",
  "la": "`sudo apt update`, deinde `sudo apt install tree`, deinde `tree ~/projects`",
  "th": "`sudo apt update` แล้ว `sudo apt install tree` แล้ว `tree ~/projects`",
  "ja": "`sudo apt update`、次に `sudo apt install tree`、次に `tree ~/projects`",
  "zh": "`sudo apt update`，然后 `sudo apt install tree`，然后 `tree ~/projects`"
 },
 "c5-apt-manage": {
  "es": "`apt list --installed | grep nginx`, luego `dpkg -l | grep curl`, luego `sudo apt remove tree`",
  "de": "`apt list --installed | grep nginx`, dann `dpkg -l | grep curl`, dann `sudo apt remove tree`",
  "la": "`apt list --installed | grep nginx`, deinde `dpkg -l | grep curl`, deinde `sudo apt remove tree`",
  "th": "`apt list --installed | grep nginx` แล้ว `dpkg -l | grep curl` แล้ว `sudo apt remove tree`",
  "ja": "`apt list --installed | grep nginx`、次に `dpkg -l | grep curl`、次に `sudo apt remove tree`",
  "zh": "`apt list --installed | grep nginx`，然后 `dpkg -l | grep curl`，然后 `sudo apt remove tree`"
 },
 "c5-sshd": {
  "es": "`cat /etc/ssh/sshd_config`, luego `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`, luego `sudo systemctl restart ssh`",
  "de": "`cat /etc/ssh/sshd_config`, dann `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`, dann `sudo systemctl restart ssh`",
  "la": "`cat /etc/ssh/sshd_config`, deinde `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`, deinde `sudo systemctl restart ssh`",
  "th": "`cat /etc/ssh/sshd_config` แล้ว `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config` แล้ว `sudo systemctl restart ssh`",
  "ja": "`cat /etc/ssh/sshd_config`、次に `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`、次に `sudo systemctl restart ssh`",
  "zh": "`cat /etc/ssh/sshd_config`，然后 `sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`，然后 `sudo systemctl restart ssh`"
 },
 "c5-sc-deploy": {
  "es": "`ssh-keygen -t ed25519`, luego `ssh-copy-id deploy@web01`, luego `scp ~/projects/report.txt deploy@web01:/home/deploy/incoming/`, luego `ssh deploy@web01 ls /home/deploy/incoming`",
  "de": "`ssh-keygen -t ed25519`, dann `ssh-copy-id deploy@web01`, dann `scp ~/projects/report.txt deploy@web01:/home/deploy/incoming/`, dann `ssh deploy@web01 ls /home/deploy/incoming`",
  "la": "`ssh-keygen -t ed25519`, deinde `ssh-copy-id deploy@web01`, deinde `scp ~/projects/report.txt deploy@web01:/home/deploy/incoming/`, deinde `ssh deploy@web01 ls /home/deploy/incoming`",
  "th": "`ssh-keygen -t ed25519` แล้ว `ssh-copy-id deploy@web01` แล้ว `scp ~/projects/report.txt deploy@web01:/home/deploy/incoming/` แล้ว `ssh deploy@web01 ls /home/deploy/incoming`",
  "ja": "`ssh-keygen -t ed25519`、次に `ssh-copy-id deploy@web01`、次に `scp ~/projects/report.txt deploy@web01:/home/deploy/incoming/`、次に `ssh deploy@web01 ls /home/deploy/incoming`",
  "zh": "`ssh-keygen -t ed25519`，然后 `ssh-copy-id deploy@web01`，然后 `scp ~/projects/report.txt deploy@web01:/home/deploy/incoming/`，然后 `ssh deploy@web01 ls /home/deploy/incoming`"
 },
 "c5-sc-fetch": {
  "es": "`cat ~/.ssh/config`, `cat /etc/hosts` muestra la dirección real de db01, corrige la línea HostName, `ssh db ls /home/deploy/backups`, luego `scp db:/home/deploy/backups/NEWEST ~/archive/`",
  "de": "`cat ~/.ssh/config`, `cat /etc/hosts` zeigt die echte Adresse von db01, korrigiere die Zeile HostName, `ssh db ls /home/deploy/backups`, dann `scp db:/home/deploy/backups/NEWEST ~/archive/`",
  "la": "`cat ~/.ssh/config`, `cat /etc/hosts` veram inscriptionem db01 ostendit, lineam HostName corrige, `ssh db ls /home/deploy/backups`, deinde `scp db:/home/deploy/backups/NEWEST ~/archive/`",
  "th": "`cat ~/.ssh/config` และ `cat /etc/hosts` แสดงที่อยู่จริงของ db01 แก้บรรทัด HostName แล้ว `ssh db ls /home/deploy/backups` จากนั้น `scp db:/home/deploy/backups/NEWEST ~/archive/`",
  "ja": "`cat ~/.ssh/config`、`cat /etc/hosts` で db01 の本当のアドレスがわかります、HostName の行を直し、`ssh db ls /home/deploy/backups`、次に `scp db:/home/deploy/backups/NEWEST ~/archive/`",
  "zh": "`cat ~/.ssh/config`，`cat /etc/hosts` 会显示 db01 的真实地址，修正 HostName 那一行，`ssh db ls /home/deploy/backups`，然后 `scp db:/home/deploy/backups/NEWEST ~/archive/`"
 },
 "c5-sc-harden": {
  "es": "`grep Failed /var/log/auth.log`, luego `sudo sed -i` sobre sshd_config para ambos ajustes, `sudo systemctl restart ssh`, `sudo ufw deny from IP`, `sudo apt update`, luego `sudo apt install fail2ban`",
  "de": "`grep Failed /var/log/auth.log`, dann `sudo sed -i` auf sshd_config für beide Einstellungen, `sudo systemctl restart ssh`, `sudo ufw deny from IP`, `sudo apt update`, dann `sudo apt install fail2ban`",
  "la": "`grep Failed /var/log/auth.log`, deinde `sudo sed -i` in sshd_config pro utraque optione, `sudo systemctl restart ssh`, `sudo ufw deny from IP`, `sudo apt update`, deinde `sudo apt install fail2ban`",
  "th": "`grep Failed /var/log/auth.log` แล้ว `sudo sed -i` กับ sshd_config สำหรับทั้งสองการตั้งค่า `sudo systemctl restart ssh` `sudo ufw deny from IP` `sudo apt update` แล้ว `sudo apt install fail2ban`",
  "ja": "`grep Failed /var/log/auth.log`、次に両方の設定について sshd_config に `sudo sed -i`、`sudo systemctl restart ssh`、`sudo ufw deny from IP`、`sudo apt update`、次に `sudo apt install fail2ban`",
  "zh": "`grep Failed /var/log/auth.log`，然后对 sshd_config 的两项设置使用 `sudo sed -i`，`sudo systemctl restart ssh`，`sudo ufw deny from IP`，`sudo apt update`，然后 `sudo apt install fail2ban`"
 }
};
export const X5 = {
 "exam-5": {
  "es": [
   "Crea un par de claves ed25519 para tu cuenta.",
   "Instala tu clave pública en el servidor `web01` para el usuario `deploy`.",
   "Guarda el nombre de host de `web01` en `~/host.txt` preguntándoselo al servidor.",
   "Instala el paquete `nmap`.",
   "Desactiva el acceso por contraseña del servidor SSH y aplica el cambio.",
   "Copia `~/projects/todo.txt` en la carpeta `/home/deploy/` de web01."
  ],
  "de": [
   "Erstelle ein ed25519-Schlüsselpaar für dein Konto.",
   "Installiere deinen öffentlichen Schlüssel auf dem Server `web01` für den Benutzer `deploy`.",
   "Speichere den Hostnamen von `web01` in `~/host.txt`, indem du den Server danach fragst.",
   "Installiere das Paket `nmap`.",
   "Schalte Passwort-Logins für den SSH-Server ab und wende die Änderung an.",
   "Kopiere `~/projects/todo.txt` in den Ordner `/home/deploy/` auf web01."
  ],
  "la": [
   "Crea par clavium ed25519 pro ratione tua.",
   "Instrue clavem tuam publicam in servatore `web01` pro usore `deploy`.",
   "Serva nomen hospitis `web01` in `~/host.txt` servatorem interrogando.",
   "Instrue fasciculum `nmap`.",
   "Exstingue aditus per signum arcanum pro servatore SSH et applica mutationem.",
   "Copia `~/projects/todo.txt` in plicam `/home/deploy/` in web01."
  ],
  "th": [
   "สร้างคู่คีย์ ed25519 สำหรับบัญชีของคุณ",
   "ติดตั้งคีย์สาธารณะของคุณบนเซิร์ฟเวอร์ `web01` สำหรับผู้ใช้ `deploy`",
   "บันทึกชื่อโฮสต์ของ `web01` ลงใน `~/host.txt` โดยถามจากเซิร์ฟเวอร์",
   "ติดตั้งแพ็กเกจ `nmap`",
   "ปิดการเข้าสู่ระบบด้วยรหัสผ่านของเซิร์ฟเวอร์ SSH และใช้การเปลี่ยนแปลง",
   "คัดลอก `~/projects/todo.txt` ไปยังโฟลเดอร์ `/home/deploy/` บน web01"
  ],
  "ja": [
   "自分のアカウント用に ed25519 の鍵ペアを作成してください。",
   "サーバー `web01` のユーザー `deploy` に自分の公開鍵をインストールしてください。",
   "サーバーに尋ねて、`web01` のホスト名を `~/host.txt` に保存してください。",
   "パッケージ `nmap` をインストールしてください。",
   "SSH サーバーのパスワードログインを無効にし、変更を反映してください。",
   "`~/projects/todo.txt` を web01 のフォルダ `/home/deploy/` にコピーしてください。"
  ],
  "zh": [
   "为你的账户创建一个 ed25519 密钥对。",
   "把你的公钥安装到服务器 `web01` 的用户 `deploy` 上。",
   "向服务器询问 `web01` 的主机名，并保存到 `~/host.txt`。",
   "安装软件包 `nmap`。",
   "关闭 SSH 服务器的密码登录并使更改生效。",
   "把 `~/projects/todo.txt` 复制到 web01 上的文件夹 `/home/deploy/`。"
  ]
 }
};
