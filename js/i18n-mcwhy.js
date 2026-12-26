/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Translated "why" explanations for the exam questions (see mcwhy.js). Order: correct answer, then the three wrong options.
export const WHYT = {
 "es": {
  "m01": [
   "`pwd` significa \"print working directory\": imprime la ruta completa de la carpeta en la que estás.",
   "`ls` muestra lo que hay dentro de una carpeta, pero no te dice la ruta de la propia carpeta.",
   "`cd` te mueve a otra carpeta y no imprime nada.",
   "`whoami` imprime tu nombre de usuario, no una carpeta."
  ],
  "m02": [
   "`>` envía la salida de `echo` al archivo en lugar de la pantalla y reemplaza lo que el archivo contenía antes.",
   "Por el `>`, no se imprime nada en pantalla; el texto va al archivo y el contenido anterior se pierde.",
   "Añadir al final de un archivo conservando las líneas antiguas requiere `>>`. Un solo `>` sobrescribe.",
   "`echo` nunca borra archivos. Solo escribe texto, aquí en notes.txt, que se crea o se sobrescribe."
  ],
  "m03": [
   "Cuando responde una dirección IP pero no un nombre, la red funciona y solo falla la traducción de nombres a direcciones (DNS).",
   "Un cable roto también detendría el ping a `8.8.8.8`, y ese ping funciona.",
   "La puerta de enlace tiene que funcionar, si no tampoco se podría llegar a `8.8.8.8`.",
   "SSH es un servicio de acceso remoto y no interviene en el ping ni en las consultas de nombres."
  ],
  "m04": [
   "`ufw allow 443/tcp` añade una regla que deja pasar el tráfico TCP al puerto 443, y hace falta `sudo` para cambiar el cortafuegos.",
   "`ufw deny` hace lo contrario: bloquea el puerto.",
   "`ufw status` solo muestra las reglas; no cambia nada (y además le falta `sudo`).",
   "`ufw delete` elimina una regla existente. No puede abrir un puerto que no tiene regla."
  ],
  "m05": [
   "`grep` imprime solo las líneas de un archivo que contienen el texto indicado, así que `grep Failed /var/log/auth.log` muestra solo los intentos fallidos.",
   "`cat` imprime archivos enteros y trataría Failed como un nombre de archivo.",
   "`ls` lista archivos y nunca lee su contenido.",
   "`find` busca archivos por nombre y no busca texto dentro de un archivo."
  ],
  "m06": [
   "`cp` copia, y el comodín `*.csv` se expande a todos los archivos que terminan en .csv, así que todos acaban en `~/archive`.",
   "`mv` mueve los archivos, de modo que ya no estarían en la carpeta actual. Una copia conserva los originales.",
   "`rm` borra archivos y no copia nada; aquí incluso intentaría borrar `~/archive`.",
   "`ls *.csv > ~/archive` solo escribe una lista de nombres en un archivo llamado archive; no copia nada."
  ],
  "m07": [
   "`grep ERROR server.log` selecciona las líneas con ERROR y la tubería se las pasa a `wc -l`, que cuenta las líneas.",
   "`wc -l ERROR server.log` trataría ERROR como un nombre de archivo y nunca buscaría la palabra.",
   "`cat ERROR` intentaría leer un archivo llamado ERROR, y los argumentos están en el lugar equivocado.",
   "`sort` ordena líneas. No filtra por ERROR ni cuenta."
  ],
  "m08": [
   "La tubería conecta dos comandos: la salida del comando de la izquierda se convierte en la entrada del de la derecha.",
   "Guardar la salida en un archivo se hace con `>` o `>>`, no con la tubería.",
   "Una tubería forma una cadena de comandos que trabajan sobre el mismo flujo de datos; no ejecuta comandos sobre archivos distintos.",
   "Una tubería no vigila los fallos. Simplemente pasa la salida."
  ],
  "m09": [
   "`sort` agrupa las líneas iguales, `uniq -c` cuenta cada grupo y `sort -rn` ordena los conteos de mayor a menor.",
   "La salida también muestra los conteos por `uniq -c`, y los duplicados se cuentan, no se eliminan en silencio.",
   "Contar las líneas de un archivo requeriría `wc -l`, que no forma parte de esta tubería.",
   "`uniq -c` muestra cada nombre con su conteo, incluidos los nombres que aparecen más de una vez."
  ],
  "m10": [
   "`find` busca nombres en las carpetas, y las comillas evitan que el shell expanda `*.log` demasiado pronto.",
   "`grep -r` busca el texto .log dentro del contenido de los archivos, no nombres de archivo.",
   "`ls /var/log *.log` lista la carpeta y además busca archivos .log en la carpeta actual; no busca por debajo de `/var/log`.",
   "`cat` imprime un archivo, y `/var/log/.log` no es un archivo que exista."
  ],
  "m11": [
   "`id` imprime tu nombre de usuario, tu ID de usuario, tu ID de grupo y todos los grupos a los que perteneces.",
   "`pwd` imprime la carpeta actual.",
   "`ls -l` muestra propietarios y permisos de archivos, no información de tu propia cuenta.",
   "`chown` cambia el propietario de un archivo y no muestra nada sobre ti."
  ],
  "m12": [
   "Las nueve letras se dividen en tres: `rw-` para el propietario, `r--` para el grupo y `---` para los demás, así que pueden leer el propietario y el grupo.",
   "Los demás tienen `---`, así que casi todos los usuarios del sistema no tienen ningún acceso.",
   "El grupo tiene `r--`, así que el grupo también puede leer; el propietario no es el único lector.",
   "El propietario tiene `rw-`, así que también puede leer; no es solo el grupo."
  ],
  "m13": [
   "`chmod u+x` añade (+) el permiso de ejecución (x) para el usuario (u), que es el propietario.",
   "`chmod 600` da al propietario lectura y escritura, pero no ejecución.",
   "`chown` cambia el propietario de un archivo; `u+x` no es un nombre de propietario.",
   "`sudo script.sh` intenta ejecutar el archivo como comando y no cambia ningún permiso."
  ],
  "m14": [
   "Cada dígito es la suma de lectura 4, escritura 2 y ejecución 1. Así, 6 es lectura y escritura para el propietario, 4 es lectura para el grupo y 0 es nada para los demás.",
   "Eso describe 664 con lectura para los demás; el último dígito de 640 es 0, que significa nada.",
   "Eso describe 460: el primer dígito es el propietario, y 6 significa lectura y escritura, no solo lectura.",
   "Eso describe 750; 640 no da permiso de ejecución a nadie."
  ],
  "m15": [
   "`usermod -aG` añade un usuario existente a un grupo adicional, y la `-a` (append) conserva los grupos que ya tiene.",
   "`useradd` crea una cuenta nueva; no sirve para un usuario existente.",
   "`groupadd` crea un grupo nuevo y no añade miembros.",
   "`chown` cambia el propietario de archivos y no puede cambiar la pertenencia de usuarios a grupos."
  ],
  "m16": [
   "`ps aux` lista todos los procesos de todos los usuarios del sistema.",
   "`ls -l` lista archivos, no procesos.",
   "`df -h` muestra el uso de disco.",
   "`uptime` muestra cuánto tiempo lleva encendida la máquina y su carga, no una lista de procesos."
  ],
  "m17": [
   "`df -h` muestra cada sistema de archivos con su tamaño y porcentaje usado, y `-h` hace los tamaños legibles.",
   "`free` muestra la memoria, no los discos.",
   "`top` muestra procesos en vivo y su uso de procesador y memoria.",
   "`ps aux` lista procesos."
  ],
  "m18": [
   "`kill -9` envía la señal SIGKILL, que un proceso no puede ignorar, así que se ve obligado a terminar.",
   "`chmod` cambia permisos de archivos y no detiene procesos.",
   "`rm 4321` intentaría borrar un archivo llamado 4321, no un proceso.",
   "`ls 4321` solo busca un archivo o carpeta llamado 4321."
  ],
  "m19": [
   "`systemctl enable` hace que el servicio arranque automáticamente en cada inicio.",
   "`start` ejecuta el servicio ahora, pero no cambia lo que ocurre al arrancar.",
   "`status` solo muestra el estado actual del servicio.",
   "`restart` detiene y arranca el servicio ahora, y tampoco cambia el comportamiento en el arranque."
  ],
  "m20": [
   "Los cinco campos de tiempo son minuto, hora, día del mes, mes y día de la semana, así que `0 2 * * *` significa minuto 0 de la hora 2, todos los días: cada día a las 02:00.",
   "Cada 2 minutos se escribiría `*/2 * * * *`.",
   "Cada 2 horas se escribiría `0 */2 * * *`.",
   "Una vez al mes a las 14:00 se escribiría `0 14 1 * *`."
  ],
  "f01": [
   "`ss -tuln` lista los sockets que escuchan (l) en TCP (t) y UDP (u), con números de puerto (n).",
   "`ip route` muestra la tabla de rutas, no puertos.",
   "`df -h` muestra el uso de disco.",
   "`ps aux` lista procesos, no puertos en escucha."
  ],
  "f02": [
   "Si la puerta de enlace responde, tu propia red está bien, así que el fallo está más allá: en la ruta por defecto o en la conexión a internet.",
   "El DNS solo se usa para nombres, y hacer ping a una dirección IP no lo utiliza.",
   "SSH no interviene en absoluto en el ping.",
   "Los permisos de archivos de una carpeta personal no afectan al tráfico de red."
  ],
  "f03": [
   "`systemctl stop` pide al gestor de servicios que detenga el servicio de forma limpia, y necesita `sudo`.",
   "`kill` necesita un ID de proceso, no un nombre, y termina el proceso de golpe en lugar de detenerlo correctamente.",
   "`rm nginx` intentaría borrar un archivo llamado nginx y no detiene nada.",
   "`ufw` gestiona el cortafuegos y no tiene ningún comando para detener servicios."
  ],
  "f04": [
   "`tail -n 3` imprime las últimas 3 líneas de un archivo.",
   "`head` imprime las primeras líneas, no las últimas.",
   "`wc -l` cuenta las líneas y no imprime contenido.",
   "`cat -3` no es una opción válida, y `cat` imprimiría el archivo entero de todos modos."
  ],
  "f05": [
   "`sed -i` edita el propio archivo (en el sitio), y `s/GET/POST/` sustituye el primer GET de cada línea por POST.",
   "Sin `-i`, sed solo imprime el resultado en pantalla y deja el archivo sin cambios.",
   "`cut` extrae columnas; no reemplaza palabras, y `-d GET` no es un delimitador válido de un solo carácter.",
   "`grep POST` solo muestra las líneas que ya contienen POST y no cambia nada."
  ],
  "f06": [
   "`*.csv` coincide con todo nombre que termina en .csv, así que data1.csv y data2.csv encajan y report.txt no.",
   "`*.log` coincide con nombres que terminan en .log, lo que no cumple ninguno de los dos archivos de datos.",
   "`r*` coincide con nombres que empiezan por r, que es report.txt, el archivo que no debe coincidir.",
   "`?.txt` coincide con nombres con exactamente un carácter antes de .txt, y ni siquiera coincide con report.txt."
  ],
  "f07": [
   "`>` crea el archivo o reemplaza su contenido, mientras que `>>` añade al final del archivo.",
   "Está al revés: `>>` es el que añade y `>` el que reemplaza.",
   "Ambos operadores escriben en archivos; ninguno escribe en la pantalla.",
   "Son distintos: uno destruye el contenido antiguo y el otro lo conserva."
  ],
  "f08": [
   "`sudo` ejecuta `cat` con derechos de administrador, que hacen falta para leer `/etc/shadow`.",
   "Sin `sudo`, un usuario normal recibe \"Permission denied\" en este archivo.",
   "`chmod /etc/shadow` no tiene modo y no leería nada.",
   "`ls` muestra la entrada del archivo, pero no su contenido."
  ],
  "f09": [
   "`chgrp` cambia solo el grupo de un archivo y deja el propietario como está.",
   "`chown ops file.txt` haría de ops el propietario, pero ops es un grupo y el propietario debe quedar sin cambios. (Un grupo requiere `chown :ops` o `chgrp ops`.)",
   "`chmod` cambia permisos, no la propiedad.",
   "`usermod` cambia cuentas de usuario y no puede tratar archivos."
  ],
  "f10": [
   "El primer carácter de una línea de `ls -l` muestra el tipo del elemento, y d significa directorio.",
   "Los elementos borrados no aparecen en un listado.",
   "Los archivos de dispositivo se marcan con c o b, no con d.",
   "La protección se muestra con las letras de permisos, no con el primer carácter."
  ],
  "f11": [
   "Al archivo le falta el permiso de ejecución, y `chmod u+x` se lo añade al propietario.",
   "Borrar el script no hace que se ejecute.",
   "`ufw` es una herramienta de cortafuegos y no tiene nada que ver con los permisos de archivos.",
   "`kill` termina procesos y no cambia un archivo."
  ],
  "f12": [
   "`pgrep nginx` imprime los ID de los procesos llamados nginx.",
   "`ls nginx` lista un archivo o carpeta llamado nginx.",
   "`id nginx` muestra los ID de usuario y grupo de una cuenta, no un ID de proceso.",
   "`df nginx` trata del espacio en disco de un sistema de archivos."
  ],
  "f13": [
   "`journalctl -u ssh -n 5` muestra las últimas 5 líneas del diario (-n 5) de la unidad (-u) ssh.",
   "`cat ssh -n 5` intentaría leer archivos llamados ssh y 5, y el registro del servicio no está en un archivo llamado ssh.",
   "`ss` muestra sockets, y su opción `-u` significa UDP, no unidad.",
   "`ps` lista procesos y no tiene registros."
  ],
  "f14": [
   "La carga media cuenta el trabajo que se ejecuta o espera al procesador, así que un valor mucho mayor que el número de núcleos significa una cola: la máquina está sobrecargada.",
   "Un disco lleno se ve en `df -h`, no en la carga media.",
   "Una caída de red no sube por sí sola la carga media.",
   "Un reinicio reciente muestra una carga baja, no alta."
  ],
  "f15": [
   "`du -sh /var/log/*` imprime el tamaño total de cada elemento dentro de esa carpeta, así que es fácil encontrar el mayor.",
   "`df -h` muestra sistemas de archivos enteros, no elementos sueltos dentro de una carpeta.",
   "`free` muestra memoria, no tamaños de archivos.",
   "`ps` lista procesos, no archivos."
  ],
  "f16": [
   "`ssh-keygen -t ed25519` crea un nuevo par de claves del tipo moderno ed25519.",
   "`ssh-copy-id` instala una clave pública existente en un servidor; no crea claves.",
   "`scp` copia archivos y no tiene la opción `-t` de tipo de clave.",
   "`ssh -k` no es un generador de claves."
  ],
  "f17": [
   "`scp ARCHIVO usuario@host:RUTA` copia un archivo a otra máquina por SSH.",
   "`ssh report.txt ...` intentaría conectarse a una máquina llamada report.txt.",
   "`cp` solo copia en la máquina local, así que `deploy@web01` sería solo un nombre de archivo local.",
   "`ssh-copy-id` instala una clave pública; no copia archivos normales."
  ],
  "f18": [
   "`PermitRootLogin no` en `sshd_config` prohíbe iniciar sesión como root por SSH.",
   "`DenyRoot` no es un ajuste de sshd.",
   "`RootLogin` no es un ajuste de sshd.",
   "`PasswordAuthentication` activa o desactiva el inicio con contraseña para todos, y root no es un valor válido para él."
  ],
  "f19": [
   "`sudo apt install tree` instala un paquete, y hace falta `sudo` porque cambia el sistema.",
   "No existe `apt get`; los comandos son `apt install` o `apt-get install`.",
   "`install` solo no es un comando de gestor de paquetes.",
   "`dpkg tree` no es válido, porque dpkg necesita una opción como `-i` para instalar un archivo de paquete."
  ],
  "f20": [
   "Rechazada significa que la máquina respondió pero ningún programa escucha en ese puerto, mientras que un tiempo agotado significa que los paquetes se descartan, normalmente por un cortafuegos.",
   "Eso está al revés: un tiempo agotado apunta a un cortafuegos, y rechazada significa que nada escucha.",
   "Un servidor apagado no puede responder en absoluto, y un rechazo demuestra que la máquina está encendida.",
   "Un puerto abierto da un mensaje de \"succeeded\"; rechazada y tiempo agotado son ambos fallos."
  ],
  "f21": [
   "`traceroute` lista cada router (salto) en el camino hacia el destino.",
   "`ping` solo muestra si el destino responde y cuánto tarda.",
   "`dig` consulta el DNS y no traza rutas.",
   "`nc` prueba una conexión a un solo puerto."
  ],
  "f22": [
   "`dig MX example.com` pregunta al DNS por los registros MX, que nombran los servidores de correo del dominio.",
   "A `nslookup MX` le falta el dominio, así que MX se tomaría como el nombre de host a buscar.",
   "`curl` descarga páginas web y no consulta tipos de registro DNS.",
   "`ping` prueba la accesibilidad y no consulta tipos de registro DNS."
  ],
  "f23": [
   "`sudo netplan apply` lee los archivos YAML de `/etc/netplan` y aplica los ajustes.",
   "Netplan es una herramienta que se llama, no un servicio que se reinicia.",
   "`ufw reload` solo recarga las reglas del cortafuegos.",
   "`ip apply` no es un subcomando válido de `ip`."
  ],
  "f24": [
   "`#!/bin/bash`, el shebang, nombra el programa que ejecuta el script.",
   "`#bash` es solo un comentario.",
   "`//bin/bash` no es un shebang, que tiene que empezar con `#!`.",
   "`!#` tiene los dos caracteres en el orden equivocado."
  ],
  "f25": [
   "`$1` es el primer argumento que se da al script.",
   "`$0` es el nombre del propio script.",
   "`$#` es el número de argumentos.",
   "`$@` contiene todos los argumentos juntos."
  ],
  "f26": [
   "Por convención, el código de salida 0 significa que el comando tuvo éxito.",
   "Los fallos usan un código distinto de cero, a menudo 1.",
   "Permission denied normalmente da un código distinto de cero, como 1 o 126.",
   "Command not found normalmente da el código 127."
  ],
  "f27": [
   "Bash necesita `for NOMBRE in LISTA; do ...; done`, y esta línea sigue exactamente esa forma.",
   "Los paréntesis pertenecen a otros lenguajes como C y no son válidos en un bucle `for` de bash.",
   "`foreach` es sintaxis de otros shells, no de bash.",
   "El `=` en lugar de `in`, el punto y coma que falta y la falta del `$` antes de `h` hacen que esto sea inválido."
  ],
  "f28": [
   "Probar de abajo hacia arriba (dirección, ruta, internet, nombre) encuentra la primera capa que falla.",
   "Ese orden es exactamente el inverso, así que un fallo de nombres podría ocultar la causa real que está debajo.",
   "Empezar con ping y la prueba de nombres antes de tu propia dirección y ruta dificulta saber dónde está el problema.",
   "Comprobar el servicio de nombres antes de la dirección y de internet se salta las capas inferiores."
  ],
  "f29": [
   "Una copia de seguridad te permite volver al estado que funcionaba si la edición rompe algo.",
   "Reiniciar no protege el archivo, y el servidor puede fallar si la configuración es mala.",
   "Borrar el archivo antiguo elimina la única versión que funciona.",
   "Cambiar el propietario a nobody podría hacer el archivo ilegible para el servidor web."
  ],
  "f30": [
   "Si el servicio funciona y escucha, el servicio está bien, así que lo primero que se sospecha es un cortafuegos que bloquea el puerto.",
   "Un problema de disco aparecería en los registros y en `df -h`, no como visitantes bloqueados.",
   "El reloj no decide si se permiten las conexiones.",
   "La distribución del teclado solo afecta a la escritura."
  ]
 },
 "de": {
  "m01": [
   "`pwd` heißt \"print working directory\": Es gibt den vollständigen Pfad des Ordners aus, in dem du dich befindest.",
   "`ls` zeigt, was in einem Ordner liegt, nennt aber nicht den Pfad des Ordners selbst.",
   "`cd` wechselt in einen anderen Ordner und gibt nichts aus.",
   "`whoami` gibt deinen Benutzernamen aus, keinen Ordner."
  ],
  "m02": [
   "`>` leitet die Ausgabe von `echo` in die Datei statt auf den Bildschirm und ersetzt, was vorher in der Datei stand.",
   "Wegen des `>` erscheint nichts auf dem Bildschirm; der Text geht in die Datei, und der alte Inhalt geht verloren.",
   "Anhängen an das Ende einer Datei unter Beibehaltung der alten Zeilen braucht `>>`. Ein einzelnes `>` überschreibt.",
   "`echo` löscht nie Dateien. Es schreibt nur Text, hier in notes.txt, die neu angelegt oder überschrieben wird."
  ],
  "m03": [
   "Wenn eine IP-Adresse antwortet, ein Name aber nicht, funktioniert das Netzwerk selbst, und nur die Übersetzung von Namen in Adressen (DNS) ist gestört.",
   "Ein defektes Kabel würde auch den Ping an `8.8.8.8` stoppen, und dieser Ping funktioniert.",
   "Das Gateway muss funktionieren, sonst wäre `8.8.8.8` ebenfalls nicht erreichbar.",
   "SSH ist ein Fernzugriffsdienst und spielt bei Ping und Namensabfragen keine Rolle."
  ],
  "m04": [
   "`ufw allow 443/tcp` fügt eine Regel hinzu, die TCP-Verkehr zu Port 443 durchlässt, und `sudo` ist nötig, um die Firewall zu ändern.",
   "`ufw deny` bewirkt das Gegenteil: Es sperrt den Port.",
   "`ufw status` zeigt nur die Regeln an und ändert nichts (und es fehlt auch `sudo`).",
   "`ufw delete` entfernt eine vorhandene Regel. Einen Port ohne Regel kann es nicht öffnen."
  ],
  "m05": [
   "`grep` gibt nur die Zeilen einer Datei aus, die den angegebenen Text enthalten, also zeigt `grep Failed /var/log/auth.log` nur die fehlgeschlagenen Versuche.",
   "`cat` gibt ganze Dateien aus und würde Failed als Dateinamen behandeln.",
   "`ls` listet Dateien auf und liest nie deren Inhalt.",
   "`find` sucht Dateien nach Namen und nicht nach Text in einer Datei."
  ],
  "m06": [
   "`cp` kopiert, und der Platzhalter `*.csv` wird zu allen Dateien, die auf .csv enden, also landen alle in `~/archive`.",
   "`mv` verschiebt die Dateien, sie lägen dann nicht mehr im aktuellen Ordner. Eine Kopie behält die Originale.",
   "`rm` löscht Dateien und kopiert nichts; hier würde es sogar versuchen, `~/archive` zu löschen.",
   "`ls *.csv > ~/archive` schreibt nur eine Liste von Namen in eine Datei namens archive; es kopiert nichts."
  ],
  "m07": [
   "`grep ERROR server.log` wählt die ERROR-Zeilen aus, und die Pipe reicht sie an `wc -l` weiter, das die Zeilen zählt.",
   "`wc -l ERROR server.log` würde ERROR als Dateinamen behandeln und nie nach dem Wort suchen.",
   "`cat ERROR` würde versuchen, eine Datei namens ERROR zu lesen, und die Argumente stehen an der falschen Stelle.",
   "`sort` sortiert Zeilen. Es filtert nicht nach ERROR und zählt nicht."
  ],
  "m08": [
   "Die Pipe verbindet zwei Befehle: Die Ausgabe des linken Befehls wird zur Eingabe des rechten.",
   "Ausgaben in eine Datei zu speichern geht mit `>` oder `>>`, nicht mit der Pipe.",
   "Eine Pipe bildet eine Kette von Befehlen, die denselben Datenstrom bearbeiten; sie führt keine Befehle auf verschiedenen Dateien aus.",
   "Eine Pipe überwacht keine Fehler. Sie reicht die Ausgabe einfach weiter."
  ],
  "m09": [
   "`sort` gruppiert gleiche Zeilen, `uniq -c` zählt jede Gruppe, und `sort -rn` ordnet die Zahlen vom größten zum kleinsten Wert.",
   "Die Ausgabe zeigt wegen `uniq -c` auch die Zahlen, und Duplikate werden gezählt, nicht stillschweigend entfernt.",
   "Die Zeilen einer Datei zu zählen bräuchte `wc -l`, das nicht Teil dieser Pipeline ist.",
   "`uniq -c` zeigt jeden Namen mit seiner Anzahl, auch Namen, die mehrfach vorkommen."
  ],
  "m10": [
   "`find` sucht in Ordnern nach Namen, und die Anführungszeichen verhindern, dass die Shell `*.log` zu früh auflöst.",
   "`grep -r` sucht den Text .log im Inhalt von Dateien, nicht nach Dateinamen.",
   "`ls /var/log *.log` listet den Ordner und sucht außerdem .log-Dateien im aktuellen Ordner; es durchsucht nicht das Verzeichnis unterhalb von `/var/log`.",
   "`cat` gibt eine Datei aus, und `/var/log/.log` ist keine existierende Datei."
  ],
  "m11": [
   "`id` gibt deinen Benutzernamen, deine Benutzer-ID, deine Gruppen-ID und alle Gruppen aus, denen du angehörst.",
   "`pwd` gibt den aktuellen Ordner aus.",
   "`ls -l` zeigt Besitzer und Rechte von Dateien, keine Angaben zu deinem eigenen Konto.",
   "`chown` ändert den Besitzer einer Datei und zeigt nichts über dich an."
  ],
  "m12": [
   "Die neun Buchstaben teilen sich in drei Gruppen: `rw-` für den Besitzer, `r--` für die Gruppe und `---` für alle anderen, also dürfen Besitzer und Gruppe lesen.",
   "Andere haben `---`, also haben die meisten Benutzer des Systems überhaupt keinen Zugriff.",
   "Die Gruppe hat `r--`, darf also auch lesen; der Besitzer ist nicht der einzige Leser.",
   "Der Besitzer hat `rw-`, kann also ebenfalls lesen; es ist nicht nur die Gruppe."
  ],
  "m13": [
   "`chmod u+x` fügt (+) das Ausführungsrecht (x) für den Benutzer (u) hinzu, also den Besitzer.",
   "`chmod 600` gibt dem Besitzer Lesen und Schreiben, aber kein Ausführungsrecht.",
   "`chown` ändert den Besitzer einer Datei; `u+x` ist kein Besitzername.",
   "`sudo script.sh` versucht, die Datei als Befehl auszuführen, und ändert keine Rechte."
  ],
  "m14": [
   "Jede Ziffer ist die Summe aus Lesen 4, Schreiben 2 und Ausführen 1. Also ist 6 Lesen und Schreiben für den Besitzer, 4 Lesen für die Gruppe und 0 nichts für andere.",
   "Das beschreibt 664 mit Lesen für andere; die letzte Ziffer von 640 ist 0, also nichts.",
   "Das beschreibt 460: Die erste Ziffer gehört dem Besitzer, und 6 bedeutet Lesen und Schreiben, nicht nur Lesen.",
   "Das beschreibt 750; 640 gibt niemandem das Ausführungsrecht."
  ],
  "m15": [
   "`usermod -aG` fügt einen vorhandenen Benutzer einer zusätzlichen Gruppe hinzu, und das `-a` (append) behält die Gruppen, die sie schon hat.",
   "`useradd` legt ein neues Konto an; für einen vorhandenen Benutzer funktioniert es nicht.",
   "`groupadd` legt eine neue Gruppe an und fügt keine Mitglieder hinzu.",
   "`chown` ändert den Besitzer von Dateien und kann die Gruppenzugehörigkeit von Benutzern nicht ändern."
  ],
  "m16": [
   "`ps aux` listet alle Prozesse aller Benutzer im System auf.",
   "`ls -l` listet Dateien auf, keine Prozesse.",
   "`df -h` zeigt die Festplattenbelegung.",
   "`uptime` zeigt, wie lange die Maschine läuft, und ihre Last, keine Prozessliste."
  ],
  "m17": [
   "`df -h` zeigt jedes Dateisystem mit Größe und belegtem Prozentsatz, und `-h` macht die Größen lesbar.",
   "`free` zeigt den Speicher, nicht die Festplatten.",
   "`top` zeigt laufende Prozesse und ihren Prozessor- und Speicherverbrauch.",
   "`ps aux` listet Prozesse auf."
  ],
  "m18": [
   "`kill -9` sendet das Signal SIGKILL, das ein Prozess nicht ignorieren kann, sodass er beendet wird.",
   "`chmod` ändert Dateirechte und stoppt keine Prozesse.",
   "`rm 4321` würde versuchen, eine Datei namens 4321 zu löschen, keinen Prozess.",
   "`ls 4321` sucht nur nach einer Datei oder einem Ordner namens 4321."
  ],
  "m19": [
   "`systemctl enable` sorgt dafür, dass der Dienst bei jedem Systemstart automatisch startet.",
   "`start` startet den Dienst jetzt, ändert aber nichts am Verhalten beim Booten.",
   "`status` zeigt nur den aktuellen Zustand des Dienstes.",
   "`restart` stoppt und startet den Dienst jetzt und lässt das Verhalten beim Booten ebenfalls unverändert."
  ],
  "m20": [
   "Die fünf Zeitfelder sind Minute, Stunde, Tag des Monats, Monat und Wochentag, also bedeutet `0 2 * * *` Minute 0 der Stunde 2, jeden Tag: täglich um 02:00 Uhr.",
   "Alle 2 Minuten würde man `*/2 * * * *` schreiben.",
   "Alle 2 Stunden würde man `0 */2 * * *` schreiben.",
   "Einmal im Monat um 14 Uhr würde man `0 14 1 * *` schreiben."
  ],
  "f01": [
   "`ss -tuln` listet die Sockets auf, die auf TCP (t) und UDP (u) lauschen (l), mit numerischen (n) Portnummern.",
   "`ip route` zeigt die Routing-Tabelle, keine Ports.",
   "`df -h` zeigt die Festplattenbelegung.",
   "`ps aux` listet Prozesse auf, keine lauschenden Ports."
  ],
  "f02": [
   "Wenn das Gateway antwortet, ist dein eigenes Netz in Ordnung, also liegt der Fehler dahinter: in der Standardroute oder der Internetverbindung.",
   "DNS wird nur für Namen benutzt, und ein Ping an eine IP-Adresse braucht es nicht.",
   "SSH spielt beim Ping überhaupt keine Rolle.",
   "Dateirechte in einem Home-Ordner haben keinen Einfluss auf den Netzwerkverkehr."
  ],
  "f03": [
   "`systemctl stop` bittet den Dienstmanager, den Dienst sauber zu beenden, und braucht `sudo`.",
   "`kill` braucht eine Prozess-ID, keinen Namen, und beendet den Prozess abrupt statt ordentlich.",
   "`rm nginx` würde versuchen, eine Datei namens nginx zu löschen, und stoppt nichts.",
   "`ufw` verwaltet die Firewall und hat keinen Befehl, um Dienste zu stoppen."
  ],
  "f04": [
   "`tail -n 3` gibt die letzten 3 Zeilen einer Datei aus.",
   "`head` gibt die ersten Zeilen aus, nicht die letzten.",
   "`wc -l` zählt die Zeilen und gibt keinen Inhalt aus.",
   "`cat -3` ist keine gültige Option, und `cat` würde ohnehin die ganze Datei ausgeben."
  ],
  "f05": [
   "`sed -i` bearbeitet die Datei selbst (direkt), und `s/GET/POST/` ersetzt das erste GET jeder Zeile durch POST.",
   "Ohne `-i` gibt sed das Ergebnis nur auf dem Bildschirm aus und lässt die Datei unverändert.",
   "`cut` extrahiert Spalten; es ersetzt keine Wörter, und `-d GET` ist kein gültiges Ein-Zeichen-Trennzeichen.",
   "`grep POST` zeigt nur Zeilen, die schon POST enthalten, und ändert nichts."
  ],
  "f06": [
   "`*.csv` passt auf jeden Namen, der auf .csv endet, also passen data1.csv und data2.csv, report.txt aber nicht.",
   "`*.log` passt auf Namen, die auf .log enden, was keine der beiden Datendateien tut.",
   "`r*` passt auf Namen, die mit r beginnen, also auf report.txt, die Datei, die nicht passen soll.",
   "`?.txt` passt auf Namen mit genau einem Zeichen vor .txt, und auf report.txt passt es nicht einmal."
  ],
  "f07": [
   "`>` legt die Datei an oder ersetzt ihren Inhalt, während `>>` ans Ende der Datei anhängt.",
   "Das ist vertauscht: `>>` hängt an und `>` ersetzt.",
   "Beide Operatoren schreiben in Dateien; keiner von beiden schreibt auf den Bildschirm.",
   "Sie sind verschieden: Der eine zerstört den alten Inhalt, der andere behält ihn."
  ],
  "f08": [
   "`sudo` führt `cat` mit Administratorrechten aus, die zum Lesen von `/etc/shadow` nötig sind.",
   "Ohne `sudo` bekommt ein normaler Benutzer für diese Datei \"Permission denied\".",
   "`chmod /etc/shadow` hat keinen Modus und würde nichts lesen.",
   "`ls` zeigt den Eintrag der Datei, aber nicht ihren Inhalt."
  ],
  "f09": [
   "`chgrp` ändert nur die Gruppe einer Datei und lässt den Besitzer unverändert.",
   "`chown ops file.txt` würde ops zum Besitzer machen, aber ops ist eine Gruppe, und der Besitzer soll unverändert bleiben. (Eine Gruppe braucht `chown :ops` oder `chgrp ops`.)",
   "`chmod` ändert Rechte, nicht den Besitz.",
   "`usermod` ändert Benutzerkonten und kann keine Dateien bearbeiten."
  ],
  "f10": [
   "Das erste Zeichen einer `ls -l`-Zeile zeigt den Typ des Eintrags, und d steht für Verzeichnis.",
   "Gelöschte Einträge erscheinen in einer Auflistung gar nicht.",
   "Gerätedateien werden mit c oder b markiert, nicht mit d.",
   "Schutz wird durch die Rechtebuchstaben angezeigt, nicht durch das erste Zeichen."
  ],
  "f11": [
   "Der Datei fehlt das Ausführungsrecht, und `chmod u+x` fügt es für den Besitzer hinzu.",
   "Das Löschen des Skripts lässt es nicht laufen.",
   "`ufw` ist ein Firewall-Werkzeug und hat nichts mit Dateirechten zu tun.",
   "`kill` beendet Prozesse und ändert keine Datei."
  ],
  "f12": [
   "`pgrep nginx` gibt die Prozess-IDs der Prozesse namens nginx aus.",
   "`ls nginx` listet eine Datei oder einen Ordner namens nginx auf.",
   "`id nginx` zeigt die Benutzer- und Gruppen-ID eines Kontos, keine Prozess-ID.",
   "`df nginx` betrifft den Speicherplatz eines Dateisystems."
  ],
  "f13": [
   "`journalctl -u ssh -n 5` zeigt die letzten 5 Journalzeilen (-n 5) der Einheit (-u) ssh.",
   "`cat ssh -n 5` würde versuchen, Dateien namens ssh und 5 zu lesen, und das Dienstprotokoll steht nicht in einer Datei namens ssh.",
   "`ss` zeigt Sockets, und seine Option `-u` bedeutet UDP, nicht Einheit.",
   "`ps` listet Prozesse auf und hat keine Protokolle."
  ],
  "f14": [
   "Die Lastzahl zählt Arbeit, die läuft oder auf den Prozessor wartet, also bedeutet ein Wert weit über der Kernzahl eine Warteschlange: Die Maschine ist überlastet.",
   "Eine volle Festplatte zeigt sich in `df -h`, nicht in der Lastzahl.",
   "Ein Netzausfall erhöht die Lastzahl nicht von selbst.",
   "Ein frischer Neustart zeigt eine niedrige Last, keine hohe."
  ],
  "f15": [
   "`du -sh /var/log/*` gibt die Gesamtgröße jedes Eintrags in diesem Ordner aus, sodass der größte leicht zu finden ist.",
   "`df -h` zeigt ganze Dateisysteme, nicht einzelne Einträge in einem Ordner.",
   "`free` zeigt den Speicher, nicht Dateigrößen.",
   "`ps` listet Prozesse auf, keine Dateien."
  ],
  "f16": [
   "`ssh-keygen -t ed25519` erzeugt ein neues Schlüsselpaar vom modernen Typ ed25519.",
   "`ssh-copy-id` installiert einen vorhandenen öffentlichen Schlüssel auf einem Server; es erzeugt keinen Schlüssel.",
   "`scp` kopiert Dateien und hat keine Option `-t` für den Schlüsseltyp.",
   "`ssh -k` ist kein Schlüsselgenerator."
  ],
  "f17": [
   "`scp DATEI benutzer@host:PFAD` kopiert eine Datei per SSH auf eine andere Maschine.",
   "`ssh report.txt ...` würde versuchen, sich mit einer Maschine namens report.txt zu verbinden.",
   "`cp` kopiert nur auf der lokalen Maschine, also wäre `deploy@web01` nur ein lokaler Dateiname.",
   "`ssh-copy-id` installiert einen öffentlichen Schlüssel; es kopiert keine gewöhnlichen Dateien."
  ],
  "f18": [
   "`PermitRootLogin no` in `sshd_config` verbietet die Anmeldung als root über SSH.",
   "`DenyRoot` ist keine sshd-Einstellung.",
   "`RootLogin` ist keine sshd-Einstellung.",
   "`PasswordAuthentication` schaltet Passwortanmeldungen für alle ein oder aus, und root ist dafür kein gültiger Wert."
  ],
  "f19": [
   "`sudo apt install tree` installiert ein Paket, und `sudo` ist nötig, weil es das System ändert.",
   "Es gibt kein `apt get`; die Befehle lauten `apt install` oder `apt-get install`.",
   "`install` allein ist kein Befehl der Paketverwaltung.",
   "`dpkg tree` ist ungültig, weil dpkg eine Option wie `-i` braucht, um eine Paketdatei zu installieren."
  ],
  "f20": [
   "Refused bedeutet, dass die Maschine geantwortet hat, aber kein Programm an diesem Port lauscht, während ein Timeout bedeutet, dass die Pakete verworfen werden, meist von einer Firewall.",
   "Das ist vertauscht: Ein Timeout deutet auf eine Firewall, und refused bedeutet, dass nichts lauscht.",
   "Ein ausgeschalteter Server kann gar nicht antworten, und ein Refused beweist, dass die Maschine läuft.",
   "Ein offener Port liefert die Meldung \"succeeded\"; refused und Timeout sind beide Fehlschläge."
  ],
  "f21": [
   "`traceroute` listet jeden Router (Hop) auf dem Weg zum Ziel auf.",
   "`ping` zeigt nur, ob das Ziel antwortet und wie lange es dauert.",
   "`dig` fragt DNS ab und verfolgt keine Routen.",
   "`nc` testet eine Verbindung zu einem einzelnen Port."
  ],
  "f22": [
   "`dig MX example.com` fragt DNS nach den MX-Einträgen, die die Mailserver der Domain nennen.",
   "Bei `nslookup MX` fehlt die Domain, also würde MX als nachzuschlagender Hostname verstanden.",
   "`curl` holt Webseiten und fragt keine DNS-Eintragstypen ab.",
   "`ping` testet die Erreichbarkeit und fragt keine DNS-Eintragstypen ab."
  ],
  "f23": [
   "`sudo netplan apply` liest die YAML-Dateien in `/etc/netplan` und wendet die Einstellungen an.",
   "Netplan ist ein Werkzeug, das man aufruft, kein Dienst, den man neu startet.",
   "`ufw reload` lädt nur die Firewall-Regeln neu.",
   "`ip apply` ist kein gültiger Unterbefehl von `ip`."
  ],
  "f24": [
   "`#!/bin/bash`, der Shebang, nennt das Programm, das das Skript ausführt.",
   "`#bash` ist nur ein Kommentar.",
   "`//bin/bash` ist kein Shebang, der mit `#!` beginnen muss.",
   "Bei `!#` stehen die beiden Zeichen in der falschen Reihenfolge."
  ],
  "f25": [
   "`$1` ist das erste Argument, das dem Skript übergeben wird.",
   "`$0` ist der Name des Skripts selbst.",
   "`$#` ist die Anzahl der Argumente.",
   "`$@` enthält alle Argumente zusammen."
  ],
  "f26": [
   "Per Konvention bedeutet der Exit-Code 0, dass der Befehl erfolgreich war.",
   "Fehlschläge verwenden einen Code ungleich null, oft 1.",
   "Permission denied liefert normalerweise einen Code ungleich null wie 1 oder 126.",
   "Command not found liefert normalerweise den Code 127."
  ],
  "f27": [
   "Bash braucht `for NAME in LISTE; do ...; done`, und diese Zeile folgt genau dieser Form.",
   "Klammern gehören zu anderen Sprachen wie C und sind in einer bash-`for`-Schleife nicht gültig.",
   "`foreach` ist Syntax anderer Shells, nicht von bash.",
   "Das `=` statt `in`, das fehlende Semikolon und das fehlende `$` vor `h` machen dies ungültig."
  ],
  "f28": [
   "Von unten nach oben zu testen (Adresse, Route, Internet, Name) findet die erste Schicht, die ausfällt.",
   "Diese Reihenfolge ist genau umgekehrt, sodass ein Namensfehler die eigentliche Ursache darunter verdecken könnte.",
   "Mit Ping und Namenstest zu beginnen, bevor man die eigene Adresse und Route prüft, macht es schwer zu erkennen, wo das Problem liegt.",
   "Den Namensdienst vor Adresse und Internet zu prüfen überspringt die unteren Schichten."
  ],
  "f29": [
   "Mit einer Sicherungskopie kannst du zum funktionierenden Zustand zurückkehren, falls die Änderung etwas kaputt macht.",
   "Ein Neustart schützt die Datei nicht, und der Server kann ausfallen, wenn die Konfiguration fehlerhaft ist.",
   "Das Löschen der alten Datei entfernt die einzige funktionierende Version.",
   "Den Besitzer auf nobody zu setzen könnte die Datei für den Webserver unlesbar machen."
  ],
  "f30": [
   "Wenn der Dienst läuft und lauscht, ist der Dienst in Ordnung, also ist eine Firewall, die den Port blockiert, der erste Verdacht.",
   "Ein Festplattenproblem würde sich in den Protokollen und in `df -h` zeigen, nicht als blockierte Besucher.",
   "Die Uhr entscheidet nicht darüber, ob Verbindungen erlaubt sind.",
   "Das Tastaturlayout beeinflusst nur das Tippen."
  ]
 },
 "la": {
  "m01": [
   "`pwd` significat \"print working directory\": totam viam plicae in qua es imprimit.",
   "`ls` ostendit quid in plica sit, sed viam ipsius plicae non dicit.",
   "`cd` te in aliam plicam movet et nihil imprimit.",
   "`whoami` nomen usoris tui imprimit, non plicam."
  ],
  "m02": [
   "`>` exitum mandati `echo` in fasciculum mittit pro tabula et delet quod prius in eo erat.",
   "Propter `>` nihil in tabula apparet; textus in fasciculum it et contentum vetus perit.",
   "Ad finem fasciculi addere et lineas veteres servare `>>` requirit. Unum `>` superscribit.",
   "`echo` numquam fasciculos delet. Textum tantum scribit, hic in notes.txt, qui creatur vel superscribitur."
  ],
  "m03": [
   "Cum IP responderit sed nomen non, ipsa rete valet et sola translatio nominum in inscriptiones (DNS) rupta est.",
   "Funis ruptus etiam ping ad `8.8.8.8` prohiberet, et ille ping valet.",
   "Porta (gateway) valere debet, aliter `8.8.8.8` neque attingi posset.",
   "SSH est servitium accessus remoti et in ping vel in quaestionibus nominum non est."
  ],
  "m04": [
   "`ufw allow 443/tcp` regulam addit quae commercium TCP ad portum 443 transire sinit, et `sudo` opus est ut murus igneus mutetur.",
   "`ufw deny` contrarium facit: portum claudit.",
   "`ufw status` regulas tantum ostendit; nihil mutat (et `sudo` quoque deest).",
   "`ufw delete` regulam exstantem tollit. Portum sine regula aperire non potest."
  ],
  "m05": [
   "`grep` solas lineas fasciculi imprimit quae textum datum continent, ergo `grep Failed /var/log/auth.log` solos conatus irritos ostendit.",
   "`cat` fasciculos totos imprimit et Failed ut nomen fasciculi tractaret.",
   "`ls` fasciculos enumerat et numquam contenta legit.",
   "`find` fasciculos per nomen quaerit, non textum intra fasciculum."
  ],
  "m06": [
   "`cp` exscribit, et signum `*.csv` in omnes fasciculos in .csv desinentes expanditur, ergo omnes in `~/archive` perveniunt.",
   "`mv` fasciculos movet, itaque in plica praesenti non iam essent. Exemplar originalia servat.",
   "`rm` fasciculos delet et nihil exscribit; hic etiam `~/archive` delere conaretur.",
   "`ls *.csv > ~/archive` tantum indicem nominum in fasciculum \"archive\" scribit; nihil exscribit."
  ],
  "m07": [
   "`grep ERROR server.log` lineas ERROR eligit et fistula eas ad `wc -l` tradit, quod lineas numerat.",
   "`wc -l ERROR server.log` ERROR ut nomen fasciculi tractaret et verbum numquam quaereret.",
   "`cat ERROR` fasciculum ERROR legere conaretur, et argumenta in loco falso sunt.",
   "`sort` lineas ordinat. Neque per ERROR purgat neque numerat."
  ],
  "m08": [
   "Fistula duo mandata iungit: exitus mandati sinistri fit introitus dextri.",
   "Exitum in fasciculo servare per `>` vel `>>` fit, non per fistulam.",
   "Fistula catenam mandatorum facit quae eundem fluxum datorum tractant; mandata in diversis fasciculis non agit.",
   "Fistula errores non custodit. Exitum simpliciter transmittit."
  ],
  "m09": [
   "`sort` lineas aequales congregat, `uniq -c` unumquodque agmen numerat, et `sort -rn` numeros a maximo ad minimum ordinat.",
   "Exitus etiam numeros ostendit propter `uniq -c`, et duplicata numerantur, non tacite tolluntur.",
   "Lineas fasciculi numerare `wc -l` requireret, quod pars huius fistulae non est.",
   "`uniq -c` omne nomen cum numero suo ostendit, etiam nomina quae pluries apparent."
  ],
  "m10": [
   "`find` in plicis nomina quaerit, et signa citationis impediunt ne testa `*.log` nimis mature expandat.",
   "`grep -r` textum .log in contentis fasciculorum quaerit, non nomina fasciculorum.",
   "`ls /var/log *.log` plicam enumerat et praeterea fasciculos .log in plica praesenti quaerit; infra `/var/log` non quaerit.",
   "`cat` fasciculum imprimit, et `/var/log/.log` fasciculus exstans non est."
  ],
  "m11": [
   "`id` nomen usoris tui, ID usoris, ID greges et omnes greges quibus adscriptus es imprimit.",
   "`pwd` plicam praesentem imprimit.",
   "`ls -l` dominos et iura fasciculorum ostendit, non notitias de ratione tua.",
   "`chown` dominum fasciculi mutat et nihil de te ostendit."
  ],
  "m12": [
   "Novem litterae in tres partes dividuntur: `rw-` pro domino, `r--` pro grege et `---` pro ceteris, ergo dominus et grex legere possunt.",
   "Ceteri `---` habent, ergo plurimi usores systematis nullum accessum habent.",
   "Grex `r--` habet, ergo grex quoque legere potest; dominus non solus lector est.",
   "Dominus `rw-` habet, ergo ille quoque legere potest; non solus grex est."
  ],
  "m13": [
   "`chmod u+x` ius exsequendi (x) usori (u), id est domino, addit (+).",
   "`chmod 600` domino legendi et scribendi ius dat, sed non exsequendi.",
   "`chown` dominum fasciculi mutat; `u+x` nomen domini non est.",
   "`sudo script.sh` fasciculum ut mandatum exsequi conatur et nulla iura mutat."
  ],
  "m14": [
   "Quaelibet figura est summa legendi 4, scribendi 2 et exsequendi 1. Ergo 6 est legere et scribere pro domino, 4 legere pro grege, et 0 nihil pro ceteris.",
   "Hoc 664 describit cum lectione pro ceteris; ultima figura 640 est 0, id est nihil.",
   "Hoc 460 describit: prima figura domini est, et 6 legere et scribere significat, non legere solum.",
   "Hoc 750 describit; 640 nemini ius exsequendi dat."
  ],
  "m15": [
   "`usermod -aG` usorem exstantem in gregem additum adscribit, et `-a` (append) greges quos iam habet servat.",
   "`useradd` rationem novam creat; pro usore exstante non valet.",
   "`groupadd` gregem novum creat et membra non addit.",
   "`chown` dominum fasciculorum mutat et adscriptionem usorum in greges mutare non potest."
  ],
  "m16": [
   "`ps aux` omnes processus omnium usorum systematis enumerat.",
   "`ls -l` fasciculos enumerat, non processus.",
   "`df -h` usum disci ostendit.",
   "`uptime` ostendit quamdiu machina currat et onus eius, non indicem processuum."
  ],
  "m17": [
   "`df -h` omne systema fasciculorum cum magnitudine et centesimis usis ostendit, et `-h` magnitudines legibiles facit.",
   "`free` memoriam ostendit, non discos.",
   "`top` processus vivos et usum processoris memoriaeque ostendit.",
   "`ps aux` processus enumerat."
  ],
  "m18": [
   "`kill -9` signum SIGKILL mittit, quod processus neglegere non potest, itaque finire cogitur.",
   "`chmod` iura fasciculorum mutat et processus non sistit.",
   "`rm 4321` fasciculum 4321 delere conaretur, non processum.",
   "`ls 4321` tantum fasciculum vel plicam 4321 quaerit."
  ],
  "m19": [
   "`systemctl enable` efficit ut servitium in omni initio sponte incipiat.",
   "`start` servitium nunc currere facit, sed id quod in initio fit non mutat.",
   "`status` tantum statum servitii praesentem ostendit.",
   "`restart` servitium nunc sistit et incipit, et quoque id quod in initio fit non mutat."
  ],
  "m20": [
   "Quinque campi temporis sunt minuta, hora, dies mensis, mensis et dies hebdomadis, ergo `0 2 * * *` significat minutam 0 horae 2, cotidie: quotidie hora 02:00.",
   "Omni 2 minutis scriberetur `*/2 * * * *`.",
   "Omni 2 horis scriberetur `0 */2 * * *`.",
   "Semel in mense hora 14 scriberetur `0 14 1 * *`."
  ],
  "f01": [
   "`ss -tuln` sockets enumerat qui in TCP (t) et UDP (u) audiunt (l), cum numeris portuum (n).",
   "`ip route` tabulam itinerum ostendit, non portus.",
   "`df -h` usum disci ostendit.",
   "`ps aux` processus enumerat, non portus audientes."
  ],
  "f02": [
   "Si porta (gateway) respondet, rete tuum valet, ergo vitium ultra est: in itinere defalta vel in nexu interretis.",
   "DNS pro nominibus tantum adhibetur, et ping ad IP eo non utitur.",
   "SSH in ping omnino non est.",
   "Iura fasciculorum in plica domestica commercium retis non afficiunt."
  ],
  "f03": [
   "`systemctl stop` moderatorem servitiorum rogat ut servitium pure sistat, et `sudo` requirit.",
   "`kill` ID processus requirit, non nomen, et processum abrupte finit, non recte.",
   "`rm nginx` fasciculum nginx delere conaretur et nihil sistit.",
   "`ufw` murum igneum regit et nullum mandatum ad servitia sistenda habet."
  ],
  "f04": [
   "`tail -n 3` ultimas 3 lineas fasciculi imprimit.",
   "`head` primas lineas imprimit, non ultimas.",
   "`wc -l` lineas numerat et nullum contentum imprimit.",
   "`cat -3` optio valida non est, et `cat` totum fasciculum quoque imprimeret."
  ],
  "f05": [
   "`sed -i` ipsum fasciculum (in loco) edit, et `s/GET/POST/` primum GET cuiusque lineae in POST mutat.",
   "Sine `-i`, sed eventum tantum in tabula imprimit et fasciculum non mutat.",
   "`cut` columnas extrahit; verba non substituit, et `-d GET` terminator unius characteris validus non est.",
   "`grep POST` solas lineas ostendit quae iam POST continent et nihil mutat."
  ],
  "f06": [
   "`*.csv` omni nomini in .csv desinenti congruit, ergo data1.csv et data2.csv congruunt et report.txt non.",
   "`*.log` nominibus in .log desinentibus congruit, quod neuter fasciculus datorum facit.",
   "`r*` nominibus ab r incipientibus congruit, id est report.txt, fasciculo qui non congruere debet.",
   "`?.txt` nominibus cum uno charactere ante .txt congruit, et report.txt ne congruit quidem."
  ],
  "f07": [
   "`>` fasciculum creat vel contentum eius substituit, `>>` autem ad finem fasciculi addit.",
   "Hoc inversum est: `>>` addit et `>` substituit.",
   "Utraque nota in fasciculos scribit; neutra in tabulam scribit.",
   "Differunt: una contentum vetus delet et altera servat."
  ],
  "f08": [
   "`sudo` `cat` cum iuribus administratoris exsequitur, quae ad `/etc/shadow` legendum necessaria sunt.",
   "Sine `sudo`, usor communis \"Permission denied\" pro hoc fasciculo accipit.",
   "`chmod /etc/shadow` modum non habet et nihil legeret.",
   "`ls` introitum fasciculi ostendit, non contentum."
  ],
  "f09": [
   "`chgrp` solum gregem fasciculi mutat et dominum non tangit.",
   "`chown ops file.txt` ops dominum faceret, sed ops grex est et dominus immutatus manere debet. (Grex `chown :ops` vel `chgrp ops` requirit.)",
   "`chmod` iura mutat, non dominium.",
   "`usermod` rationes usorum mutat et fasciculos tractare non potest."
  ],
  "f10": [
   "Prima littera lineae `ls -l` genus rei ostendit, et d significat directorium.",
   "Res deletae in indice omnino non apparent.",
   "Fasciculi instrumentorum per c vel b notantur, non per d.",
   "Tutela per litteras iurium ostenditur, non per primum characterem."
  ],
  "f11": [
   "Fasciculo ius exsequendi deest, et `chmod u+x` id domino addit.",
   "Scriptum delere non efficit ut currat.",
   "`ufw` instrumentum muri ignei est et cum iuribus fasciculorum nihil commune habet.",
   "`kill` processus finit et fasciculum non mutat."
  ],
  "f12": [
   "`pgrep nginx` ID processuum nginx vocatorum imprimit.",
   "`ls nginx` fasciculum vel plicam nginx enumerat.",
   "`id nginx` ID usoris et gregis rationis ostendit, non ID processus.",
   "`df nginx` de spatio disci systematis fasciculorum agit."
  ],
  "f13": [
   "`journalctl -u ssh -n 5` ultimas 5 lineas diarii (-n 5) unitatis (-u) ssh ostendit.",
   "`cat ssh -n 5` fasciculos ssh et 5 legere conaretur, et acta servitii in fasciculo ssh non sunt.",
   "`ss` sockets ostendit, et eius optio `-u` UDP significat, non unitatem.",
   "`ps` processus enumerat et acta non habet."
  ],
  "f14": [
   "Onus medium laborem numerat qui currit vel processorem exspectat, ergo valor multo maior quam numerus nucleorum seriem significat: machina oneratur.",
   "Discus plenus in `df -h` apparet, non in onere medio.",
   "Defectus retis onus medium per se non auget.",
   "Initium recens onus humile ostendit, non altum."
  ],
  "f15": [
   "`du -sh /var/log/*` magnitudinem totam cuiusque rei in illa plica imprimit, ergo maxima facile invenitur.",
   "`df -h` systemata fasciculorum tota ostendit, non res singulas in plica.",
   "`free` memoriam ostendit, non magnitudines fasciculorum.",
   "`ps` processus enumerat, non fasciculos."
  ],
  "f16": [
   "`ssh-keygen -t ed25519` par clavium novum generis moderni ed25519 creat.",
   "`ssh-copy-id` clavem publicam exstantem in servo instituit; clavem non creat.",
   "`scp` fasciculos exscribit et optionem `-t` generis clavis non habet.",
   "`ssh -k` generator clavium non est."
  ],
  "f17": [
   "`scp FASCICULUS usor@host:VIA` fasciculum in aliam machinam per SSH exscribit.",
   "`ssh report.txt ...` cum machina report.txt vocata coniungi conaretur.",
   "`cp` in machina locali tantum exscribit, ergo `deploy@web01` nomen fasciculi localis esset.",
   "`ssh-copy-id` clavem publicam instituit; fasciculos communes non exscribit."
  ],
  "f18": [
   "`PermitRootLogin no` in `sshd_config` aditum ut root per SSH vetat.",
   "`DenyRoot` ordinatio sshd non est.",
   "`RootLogin` ordinatio sshd non est.",
   "`PasswordAuthentication` aditus per tesseram omnibus accendit vel exstinguit, et root valor validus pro ea non est."
  ],
  "f19": [
   "`sudo apt install tree` fasciculum instituit, et `sudo` opus est quia systema mutat.",
   "`apt get` non exstat; mandata sunt `apt install` vel `apt-get install`.",
   "`install` solum mandatum administratoris fasciculorum non est.",
   "`dpkg tree` validum non est, quia dpkg optionem ut `-i` requirit ad fasciculum instituendum."
  ],
  "f20": [
   "Refused significat machinam respondisse sed nullum programma in illo porto audire, timeout autem significat fasciculos abici, plerumque a muro igneo.",
   "Hoc inversum est: timeout murum igneum indicat, et refused nihil audire significat.",
   "Servus exstinctus omnino respondere non potest, et refusio machinam accensam esse probat.",
   "Portus apertus nuntium \"succeeded\" dat; refused et timeout utraque defectus sunt."
  ],
  "f21": [
   "`traceroute` omnem routerem (saltum) in via ad metam enumerat.",
   "`ping` tantum ostendit num meta respondeat et quamdiu.",
   "`dig` DNS interrogat et vias non investigat.",
   "`nc` coniunctionem ad unum portum temptat."
  ],
  "f22": [
   "`dig MX example.com` DNS de recordis MX rogat, quae servos epistularum dominii nominant.",
   "In `nslookup MX` dominium deest, ergo MX ut nomen hospitis quaerendum acciperetur.",
   "`curl` paginas interretis affert et genera recordorum DNS non rogat.",
   "`ping` accessibilitatem temptat et genera recordorum DNS non rogat."
  ],
  "f23": [
   "`sudo netplan apply` fasciculos YAML in `/etc/netplan` legit et ordinationes applicat.",
   "Netplan instrumentum est quod vocas, non servitium quod rursus incipis.",
   "`ufw reload` regulas muri ignei tantum recarat.",
   "`ip apply` subcommandum validum mandati `ip` non est."
  ],
  "f24": [
   "`#!/bin/bash`, shebang, programma nominat quod scriptum exsequitur.",
   "`#bash` commentarium tantum est.",
   "`//bin/bash` shebang non est, quod a `#!` incipere debet.",
   "In `!#` duo characteres in ordine falso sunt."
  ],
  "f25": [
   "`$1` est primum argumentum scripto datum.",
   "`$0` est nomen ipsius scripti.",
   "`$#` est numerus argumentorum.",
   "`$@` omnia argumenta una tenet."
  ],
  "f26": [
   "Ex consuetudine, codex exitus 0 significat mandatum successisse.",
   "Defectus codice non nullo utuntur, saepe 1.",
   "Permission denied plerumque codicem non nullum dat, ut 1 vel 126.",
   "Command not found plerumque codicem 127 dat."
  ],
  "f27": [
   "Bash `for NOMEN in INDEX; do ...; done` requirit, et haec linea hanc formam sequitur.",
   "Parentheses ad alias linguas ut C pertinent et in ansa `for` bash non valent.",
   "`foreach` syntaxis aliarum testarum est, non bash.",
   "`=` pro `in`, semicolon deficiens et `$` ante `h` deficiens hoc invalidum faciunt."
  ],
  "f28": [
   "A fundo ad summum probare (inscriptio, iter, interrete, nomen) primam stratum quod deficit invenit.",
   "Ille ordo prorsus inversus est, ergo vitium nominum causam veram infra occultare posset.",
   "Cum ping et probatione nominum incipere ante inscriptionem et iter tuum difficile facit videre ubi problema sit.",
   "Servitium nominum ante inscriptionem et interrete probare strata inferiora praetermittit."
  ],
  "f29": [
   "Exemplar subsidiarium te ad statum functum reverti sinit si mutatio aliquid rumpat.",
   "Rursus incipere fasciculum non tutatur, et servus deficere potest si configuratio mala est.",
   "Fasciculum vetus delere solam versionem functam tollit.",
   "Dominum in nobody mutare fasciculum servo interretis illegibilem facere posset."
  ],
  "f30": [
   "Si servitium currit et audit, servitium bene est, ergo murus igneus qui portum claudit primum suspicandus est.",
   "Problema disci in actis et in `df -h` appareret, non ut visitatores impediti.",
   "Horologium non decernit num coniunctiones permittantur.",
   "Dispositio clavium solum scripturam afficit."
  ]
 },
 "th": {
  "m01": [
   "`pwd` ย่อมาจาก \"print working directory\": แสดงพาธเต็มของโฟลเดอร์ที่คุณอยู่",
   "`ls` แสดงสิ่งที่อยู่ในโฟลเดอร์ แต่ไม่บอกพาธของโฟลเดอร์นั้นเอง",
   "`cd` พาคุณไปยังโฟลเดอร์อื่นและไม่แสดงอะไรเลย",
   "`whoami` แสดงชื่อผู้ใช้ของคุณ ไม่ใช่โฟลเดอร์"
  ],
  "m02": [
   "`>` ส่งผลลัพธ์ของ `echo` เข้าไฟล์แทนที่จะแสดงบนหน้าจอ และแทนที่สิ่งที่อยู่ในไฟล์เดิม",
   "เพราะมี `>` จึงไม่มีอะไรขึ้นบนหน้าจอ ข้อความไปอยู่ในไฟล์ และเนื้อหาเดิมหายไป",
   "การต่อท้ายไฟล์โดยเก็บบรรทัดเดิมไว้ต้องใช้ `>>` ส่วน `>` ตัวเดียวจะเขียนทับ",
   "`echo` ไม่เคยลบไฟล์ มันแค่เขียนข้อความ ในที่นี้คือ notes.txt ซึ่งถูกสร้างหรือเขียนทับ"
  ],
  "m03": [
   "ถ้า IP แอดเดรสตอบแต่ชื่อไม่ตอบ แสดงว่าเครือข่ายทำงานปกติ มีเพียงการแปลงชื่อเป็นแอดเดรส (DNS) เท่านั้นที่เสีย",
   "สายเสียจะทำให้ ping ไปที่ `8.8.8.8` ไม่ได้ด้วย แต่ ping นั้นสำเร็จ",
   "เกตเวย์ต้องทำงานได้ ไม่เช่นนั้นก็ไปถึง `8.8.8.8` ไม่ได้เหมือนกัน",
   "SSH เป็นบริการล็อกอินระยะไกล และไม่เกี่ยวกับ ping หรือการค้นหาชื่อ"
  ],
  "m04": [
   "`ufw allow 443/tcp` เพิ่มกฎที่ให้ทราฟฟิก TCP ไปยังพอร์ต 443 ผ่านได้ และต้องใช้ `sudo` เพื่อแก้ไขไฟร์วอลล์",
   "`ufw deny` ทำตรงข้ามคือบล็อกพอร์ต",
   "`ufw status` แค่แสดงกฎ ไม่เปลี่ยนอะไร (และไม่มี `sudo` ด้วย)",
   "`ufw delete` ลบกฎที่มีอยู่ ไม่สามารถเปิดพอร์ตที่ยังไม่มีกฎได้"
  ],
  "m05": [
   "`grep` แสดงเฉพาะบรรทัดของไฟล์ที่มีข้อความที่ระบุ ดังนั้น `grep Failed /var/log/auth.log` จึงแสดงเฉพาะความพยายามที่ล้มเหลว",
   "`cat` แสดงทั้งไฟล์ และจะมอง Failed เป็นชื่อไฟล์",
   "`ls` แสดงรายการไฟล์และไม่เคยอ่านเนื้อหา",
   "`find` ค้นหาไฟล์ตามชื่อ ไม่ได้ค้นข้อความในไฟล์"
  ],
  "m06": [
   "`cp` คัดลอก และไวลด์การ์ด `*.csv` ขยายเป็นทุกไฟล์ที่ลงท้ายด้วย .csv ทุกไฟล์จึงไปอยู่ใน `~/archive`",
   "`mv` ย้ายไฟล์ จึงไม่เหลืออยู่ในโฟลเดอร์ปัจจุบัน ส่วนการคัดลอกจะเก็บต้นฉบับไว้",
   "`rm` ลบไฟล์และไม่คัดลอกอะไร ในที่นี้มันยังพยายามลบ `~/archive` ด้วย",
   "`ls *.csv > ~/archive` แค่เขียนรายชื่อลงไฟล์ชื่อ archive ไม่ได้คัดลอกอะไรเลย"
  ],
  "m07": [
   "`grep ERROR server.log` เลือกบรรทัดที่มี ERROR และไปป์ส่งต่อให้ `wc -l` ซึ่งนับบรรทัด",
   "`wc -l ERROR server.log` จะมอง ERROR เป็นชื่อไฟล์ และไม่ค้นหาคำนั้นเลย",
   "`cat ERROR` จะพยายามอ่านไฟล์ชื่อ ERROR และอาร์กิวเมนต์อยู่ผิดที่",
   "`sort` เรียงลำดับบรรทัด ไม่กรองด้วย ERROR และไม่นับ"
  ],
  "m08": [
   "ไปป์เชื่อมสองคำสั่ง: ผลลัพธ์ของคำสั่งทางซ้ายกลายเป็นอินพุตของคำสั่งทางขวา",
   "การบันทึกผลลัพธ์ลงไฟล์ใช้ `>` หรือ `>>` ไม่ใช่ไปป์",
   "ไปป์สร้างสายของคำสั่งที่ทำงานกับกระแสข้อมูลเดียวกัน ไม่ได้รันคำสั่งกับไฟล์ที่ต่างกัน",
   "ไปป์ไม่ได้เฝ้าดูความล้มเหลว มันแค่ส่งผลลัพธ์ต่อไป"
  ],
  "m09": [
   "`sort` จัดบรรทัดที่เหมือนกันไว้ด้วยกัน `uniq -c` นับแต่ละกลุ่ม และ `sort -rn` เรียงตัวเลขจากมากไปน้อย",
   "ผลลัพธ์แสดงจำนวนด้วยเพราะ `uniq -c` และรายการซ้ำถูกนับ ไม่ได้ถูกลบไปเงียบๆ",
   "การนับบรรทัดของไฟล์ต้องใช้ `wc -l` ซึ่งไม่ได้อยู่ในไปป์ไลน์นี้",
   "`uniq -c` แสดงทุกชื่อพร้อมจำนวน รวมถึงชื่อที่ปรากฏมากกว่าหนึ่งครั้ง"
  ],
  "m10": [
   "`find` ค้นหาตามชื่อในโฟลเดอร์ และเครื่องหมายคำพูดป้องกันไม่ให้เชลล์ขยาย `*.log` เร็วเกินไป",
   "`grep -r` ค้นข้อความ .log ในเนื้อหาไฟล์ ไม่ได้ค้นหาชื่อไฟล์",
   "`ls /var/log *.log` แสดงโฟลเดอร์และค้นไฟล์ .log ในโฟลเดอร์ปัจจุบันด้วย ไม่ได้ค้นลงไปใต้ `/var/log`",
   "`cat` แสดงไฟล์ และ `/var/log/.log` ไม่ใช่ไฟล์ที่มีอยู่จริง"
  ],
  "m11": [
   "`id` แสดงชื่อผู้ใช้ ID ผู้ใช้ ID กลุ่ม และกลุ่มทั้งหมดที่คุณเป็นสมาชิก",
   "`pwd` แสดงโฟลเดอร์ปัจจุบัน",
   "`ls -l` แสดงเจ้าของและสิทธิ์ของไฟล์ ไม่ใช่ข้อมูลของบัญชีคุณเอง",
   "`chown` เปลี่ยนเจ้าของไฟล์ และไม่แสดงอะไรเกี่ยวกับตัวคุณ"
  ],
  "m12": [
   "อักษรเก้าตัวแบ่งเป็นสามส่วน: `rw-` สำหรับเจ้าของ `r--` สำหรับกลุ่ม และ `---` สำหรับคนอื่น ดังนั้นเจ้าของและกลุ่มอ่านได้",
   "คนอื่นมี `---` ผู้ใช้ส่วนใหญ่ในระบบจึงเข้าถึงไม่ได้เลย",
   "กลุ่มมี `r--` กลุ่มจึงอ่านได้ด้วย เจ้าของไม่ใช่ผู้อ่านเพียงคนเดียว",
   "เจ้าของมี `rw-` เจ้าของจึงอ่านได้ด้วย ไม่ใช่แค่กลุ่ม"
  ],
  "m13": [
   "`chmod u+x` เพิ่ม (+) สิทธิ์การรัน (x) ให้ผู้ใช้ (u) คือเจ้าของ",
   "`chmod 600` ให้เจ้าของอ่านและเขียน แต่ไม่มีสิทธิ์รัน",
   "`chown` เปลี่ยนเจ้าของไฟล์ และ `u+x` ไม่ใช่ชื่อเจ้าของ",
   "`sudo script.sh` พยายามรันไฟล์เป็นคำสั่งและไม่เปลี่ยนสิทธิ์ใดๆ"
  ],
  "m14": [
   "แต่ละหลักคือผลรวมของอ่าน 4 เขียน 2 รัน 1 ดังนั้น 6 คืออ่านและเขียนสำหรับเจ้าของ 4 คืออ่านสำหรับกลุ่ม และ 0 คือไม่มีสิทธิ์สำหรับคนอื่น",
   "นั่นอธิบาย 664 ที่คนอื่นอ่านได้ หลักสุดท้ายของ 640 คือ 0 หมายถึงไม่มีสิทธิ์",
   "นั่นอธิบาย 460: หลักแรกเป็นของเจ้าของ และ 6 หมายถึงอ่านและเขียน ไม่ใช่แค่อ่าน",
   "นั่นอธิบาย 750 ส่วน 640 ไม่ให้สิทธิ์รันกับใครเลย"
  ],
  "m15": [
   "`usermod -aG` เพิ่มผู้ใช้ที่มีอยู่เข้ากลุ่มเพิ่มเติม และ `-a` (append) เก็บกลุ่มเดิมของเธอไว้",
   "`useradd` สร้างบัญชีใหม่ ใช้กับผู้ใช้ที่มีอยู่แล้วไม่ได้",
   "`groupadd` สร้างกลุ่มใหม่และไม่เพิ่มสมาชิก",
   "`chown` เปลี่ยนเจ้าของไฟล์ และเปลี่ยนการเป็นสมาชิกกลุ่มของผู้ใช้ไม่ได้"
  ],
  "m16": [
   "`ps aux` แสดงโพรเซสทั้งหมดของผู้ใช้ทุกคนในระบบ",
   "`ls -l` แสดงรายการไฟล์ ไม่ใช่โพรเซส",
   "`df -h` แสดงการใช้ดิสก์",
   "`uptime` แสดงว่าเครื่องทำงานมานานเท่าไรและโหลดเท่าไร ไม่ใช่รายการโพรเซส"
  ],
  "m17": [
   "`df -h` แสดงทุกระบบไฟล์พร้อมขนาดและเปอร์เซ็นต์ที่ใช้ และ `-h` ทำให้ขนาดอ่านง่าย",
   "`free` แสดงหน่วยความจำ ไม่ใช่ดิสก์",
   "`top` แสดงโพรเซสแบบสดและการใช้โปรเซสเซอร์กับหน่วยความจำ",
   "`ps aux` แสดงรายการโพรเซส"
  ],
  "m18": [
   "`kill -9` ส่งสัญญาณ SIGKILL ซึ่งโพรเซสเพิกเฉยไม่ได้ จึงถูกบังคับให้จบ",
   "`chmod` เปลี่ยนสิทธิ์ไฟล์และไม่หยุดโพรเซส",
   "`rm 4321` จะพยายามลบไฟล์ชื่อ 4321 ไม่ใช่โพรเซส",
   "`ls 4321` แค่มองหาไฟล์หรือโฟลเดอร์ชื่อ 4321"
  ],
  "m19": [
   "`systemctl enable` ทำให้บริการเริ่มทำงานอัตโนมัติทุกครั้งที่บูต",
   "`start` รันบริการตอนนี้ แต่ไม่เปลี่ยนสิ่งที่เกิดขึ้นตอนบูต",
   "`status` แสดงสถานะปัจจุบันของบริการเท่านั้น",
   "`restart` หยุดและเริ่มบริการใหม่ตอนนี้ และไม่เปลี่ยนพฤติกรรมตอนบูตเช่นกัน"
  ],
  "m20": [
   "ฟิลด์เวลาห้าช่องคือนาที ชั่วโมง วันของเดือน เดือน และวันในสัปดาห์ ดังนั้น `0 2 * * *` หมายถึงนาทีที่ 0 ของชั่วโมงที่ 2 ทุกวัน: ทุกวันเวลา 02:00",
   "ทุก 2 นาทีจะเขียนเป็น `*/2 * * * *`",
   "ทุก 2 ชั่วโมงจะเขียนเป็น `0 */2 * * *`",
   "เดือนละครั้งเวลา 14:00 จะเขียนเป็น `0 14 1 * *`"
  ],
  "f01": [
   "`ss -tuln` แสดงซ็อกเก็ตที่รอรับ (l) ทั้ง TCP (t) และ UDP (u) พร้อมหมายเลขพอร์ตแบบตัวเลข (n)",
   "`ip route` แสดงตารางเส้นทาง ไม่ใช่พอร์ต",
   "`df -h` แสดงการใช้ดิสก์",
   "`ps aux` แสดงรายการโพรเซส ไม่ใช่พอร์ตที่รอรับ"
  ],
  "f02": [
   "ถ้าเกตเวย์ตอบ เครือข่ายของคุณเองปกติ ความผิดพลาดจึงอยู่ไกลกว่านั้น: ที่เส้นทางเริ่มต้นหรือการเชื่อมต่ออินเทอร์เน็ต",
   "DNS ใช้กับชื่อเท่านั้น และการ ping IP แอดเดรสไม่ได้ใช้",
   "SSH ไม่เกี่ยวกับ ping เลย",
   "สิทธิ์ไฟล์ในโฟลเดอร์โฮมไม่มีผลต่อทราฟฟิกเครือข่าย"
  ],
  "f03": [
   "`systemctl stop` ขอให้ตัวจัดการบริการหยุดบริการอย่างเรียบร้อย และต้องใช้ `sudo`",
   "`kill` ต้องใช้ ID โพรเซส ไม่ใช่ชื่อ และจบโพรเซสแบบกะทันหันแทนที่จะหยุดอย่างถูกต้อง",
   "`rm nginx` จะพยายามลบไฟล์ชื่อ nginx และไม่หยุดอะไรเลย",
   "`ufw` จัดการไฟร์วอลล์ และไม่มีคำสั่งสำหรับหยุดบริการ"
  ],
  "f04": [
   "`tail -n 3` แสดง 3 บรรทัดสุดท้ายของไฟล์",
   "`head` แสดงบรรทัดแรกๆ ไม่ใช่บรรทัดสุดท้าย",
   "`wc -l` นับบรรทัดและไม่แสดงเนื้อหา",
   "`cat -3` ไม่ใช่ตัวเลือกที่ถูกต้อง และ `cat` ก็จะแสดงทั้งไฟล์อยู่ดี"
  ],
  "f05": [
   "`sed -i` แก้ไขไฟล์เองโดยตรง และ `s/GET/POST/` แทนที่ GET ตัวแรกของแต่ละบรรทัดด้วย POST",
   "ถ้าไม่มี `-i` sed จะแสดงผลลัพธ์บนหน้าจอเท่านั้นและไฟล์ไม่เปลี่ยน",
   "`cut` ดึงคอลัมน์ ไม่ได้แทนที่คำ และ `-d GET` ไม่ใช่ตัวคั่นแบบอักขระเดียวที่ถูกต้อง",
   "`grep POST` แสดงเฉพาะบรรทัดที่มี POST อยู่แล้วและไม่เปลี่ยนอะไร"
  ],
  "f06": [
   "`*.csv` ตรงกับทุกชื่อที่ลงท้ายด้วย .csv ดังนั้น data1.csv และ data2.csv ตรง ส่วน report.txt ไม่ตรง",
   "`*.log` ตรงกับชื่อที่ลงท้ายด้วย .log ซึ่งไม่มีไฟล์ข้อมูลใดเป็นเช่นนั้น",
   "`r*` ตรงกับชื่อที่ขึ้นต้นด้วย r คือ report.txt ซึ่งเป็นไฟล์ที่ไม่ควรตรง",
   "`?.txt` ตรงกับชื่อที่มีอักขระเดียวก่อน .txt และไม่ตรงกับ report.txt ด้วยซ้ำ"
  ],
  "f07": [
   "`>` สร้างไฟล์หรือแทนที่เนื้อหา ส่วน `>>` ต่อท้ายไฟล์",
   "นั่นกลับกัน: `>>` ต่อท้าย และ `>` แทนที่",
   "ตัวดำเนินการทั้งสองเขียนลงไฟล์ ไม่มีตัวใดเขียนลงหน้าจอ",
   "ทั้งสองต่างกัน: ตัวหนึ่งทำลายเนื้อหาเดิม อีกตัวเก็บไว้"
  ],
  "f08": [
   "`sudo` รัน `cat` ด้วยสิทธิ์ผู้ดูแลระบบ ซึ่งจำเป็นสำหรับการอ่าน `/etc/shadow`",
   "ถ้าไม่มี `sudo` ผู้ใช้ทั่วไปจะได้ \"Permission denied\" กับไฟล์นี้",
   "`chmod /etc/shadow` ไม่มีโหมดและจะไม่อ่านอะไร",
   "`ls` แสดงรายการของไฟล์ แต่ไม่แสดงเนื้อหา"
  ],
  "f09": [
   "`chgrp` เปลี่ยนเฉพาะกลุ่มของไฟล์และปล่อยเจ้าของไว้",
   "`chown ops file.txt` จะทำให้ ops เป็นเจ้าของ แต่ ops เป็นกลุ่ม และเจ้าของต้องไม่เปลี่ยน (กลุ่มต้องใช้ `chown :ops` หรือ `chgrp ops`)",
   "`chmod` เปลี่ยนสิทธิ์ ไม่ใช่ความเป็นเจ้าของ",
   "`usermod` เปลี่ยนบัญชีผู้ใช้และจัดการไฟล์ไม่ได้"
  ],
  "f10": [
   "อักขระตัวแรกของบรรทัด `ls -l` บอกชนิดของรายการ และ d หมายถึงไดเรกทอรี",
   "รายการที่ถูกลบจะไม่ปรากฏในรายการเลย",
   "ไฟล์อุปกรณ์ถูกทำเครื่องหมายด้วย c หรือ b ไม่ใช่ d",
   "การป้องกันแสดงด้วยตัวอักษรสิทธิ์ ไม่ใช่อักขระตัวแรก"
  ],
  "f11": [
   "ไฟล์ไม่มีสิทธิ์รัน และ `chmod u+x` เพิ่มให้เจ้าของ",
   "การลบสคริปต์ไม่ทำให้มันรันได้",
   "`ufw` เป็นเครื่องมือไฟร์วอลล์ และไม่เกี่ยวกับสิทธิ์ไฟล์",
   "`kill` จบโพรเซสและไม่เปลี่ยนไฟล์"
  ],
  "f12": [
   "`pgrep nginx` แสดง ID ของโพรเซสที่ชื่อ nginx",
   "`ls nginx` แสดงไฟล์หรือโฟลเดอร์ชื่อ nginx",
   "`id nginx` แสดง ID ผู้ใช้และกลุ่มของบัญชี ไม่ใช่ ID โพรเซส",
   "`df nginx` เกี่ยวกับพื้นที่ดิสก์ของระบบไฟล์"
  ],
  "f13": [
   "`journalctl -u ssh -n 5` แสดง 5 บรรทัดสุดท้ายของเจอร์นัล (-n 5) ของยูนิต (-u) ssh",
   "`cat ssh -n 5` จะพยายามอ่านไฟล์ชื่อ ssh และ 5 และล็อกของบริการไม่ได้อยู่ในไฟล์ชื่อ ssh",
   "`ss` แสดงซ็อกเก็ต และตัวเลือก `-u` ของมันหมายถึง UDP ไม่ใช่ยูนิต",
   "`ps` แสดงรายการโพรเซสและไม่มีล็อก"
  ],
  "f14": [
   "ค่าโหลดเฉลี่ยนับงานที่กำลังรันหรือรอโปรเซสเซอร์ ดังนั้นค่าที่สูงกว่าจำนวนคอร์มากหมายถึงมีคิวรอ: เครื่องทำงานหนักเกินไป",
   "ดิสก์เต็มจะเห็นใน `df -h` ไม่ใช่ในค่าโหลดเฉลี่ย",
   "เครือข่ายล่มไม่ทำให้ค่าโหลดเฉลี่ยสูงขึ้นเอง",
   "การรีบูตใหม่ๆ แสดงโหลดต่ำ ไม่ใช่สูง"
  ],
  "f15": [
   "`du -sh /var/log/*` แสดงขนาดรวมของทุกรายการในโฟลเดอร์นั้น จึงหารายการที่ใหญ่ที่สุดได้ง่าย",
   "`df -h` แสดงทั้งระบบไฟล์ ไม่ใช่แต่ละรายการในโฟลเดอร์",
   "`free` แสดงหน่วยความจำ ไม่ใช่ขนาดไฟล์",
   "`ps` แสดงรายการโพรเซส ไม่ใช่ไฟล์"
  ],
  "f16": [
   "`ssh-keygen -t ed25519` สร้างคู่กุญแจใหม่ชนิดทันสมัย ed25519",
   "`ssh-copy-id` ติดตั้งกุญแจสาธารณะที่มีอยู่ลงบนเซิร์ฟเวอร์ ไม่ได้สร้างกุญแจ",
   "`scp` คัดลอกไฟล์ และไม่มีตัวเลือก `-t` สำหรับชนิดกุญแจ",
   "`ssh -k` ไม่ใช่ตัวสร้างกุญแจ"
  ],
  "f17": [
   "`scp ไฟล์ ผู้ใช้@โฮสต์:พาธ` คัดลอกไฟล์ไปยังอีกเครื่องผ่าน SSH",
   "`ssh report.txt ...` จะพยายามเชื่อมต่อกับเครื่องชื่อ report.txt",
   "`cp` คัดลอกเฉพาะในเครื่องเดียวกัน ดังนั้น `deploy@web01` จะเป็นแค่ชื่อไฟล์ในเครื่อง",
   "`ssh-copy-id` ติดตั้งกุญแจสาธารณะ ไม่ได้คัดลอกไฟล์ทั่วไป"
  ],
  "f18": [
   "`PermitRootLogin no` ใน `sshd_config` ห้ามล็อกอินเป็น root ผ่าน SSH",
   "`DenyRoot` ไม่ใช่การตั้งค่าของ sshd",
   "`RootLogin` ไม่ใช่การตั้งค่าของ sshd",
   "`PasswordAuthentication` เปิดหรือปิดการล็อกอินด้วยรหัสผ่านสำหรับทุกคน และ root ไม่ใช่ค่าที่ถูกต้องของมัน"
  ],
  "f19": [
   "`sudo apt install tree` ติดตั้งแพ็กเกจ และต้องใช้ `sudo` เพราะเปลี่ยนแปลงระบบ",
   "ไม่มี `apt get` คำสั่งที่ถูกคือ `apt install` หรือ `apt-get install`",
   "`install` เฉยๆ ไม่ใช่คำสั่งของตัวจัดการแพ็กเกจ",
   "`dpkg tree` ไม่ถูกต้อง เพราะ dpkg ต้องมีตัวเลือกเช่น `-i` เพื่อติดตั้งไฟล์แพ็กเกจ"
  ],
  "f20": [
   "Refused หมายถึงเครื่องตอบแต่ไม่มีโปรแกรมรอรับที่พอร์ตนั้น ส่วน timeout หมายถึงแพ็กเก็ตถูกทิ้ง มักเป็นเพราะไฟร์วอลล์",
   "นั่นกลับกัน: timeout ชี้ไปที่ไฟร์วอลล์ และ refused หมายถึงไม่มีอะไรรอรับ",
   "เซิร์ฟเวอร์ที่ปิดอยู่ตอบไม่ได้เลย และ refused พิสูจน์ว่าเครื่องเปิดอยู่",
   "พอร์ตที่เปิดอยู่จะแสดง \"succeeded\" ส่วน refused และ timeout ล้วนเป็นความล้มเหลว"
  ],
  "f21": [
   "`traceroute` แสดงเราเตอร์ทุกตัว (ฮอป) ระหว่างทางไปยังปลายทาง",
   "`ping` แสดงเพียงว่าปลายทางตอบหรือไม่และใช้เวลาเท่าไร",
   "`dig` สอบถาม DNS และไม่ติดตามเส้นทาง",
   "`nc` ทดสอบการเชื่อมต่อไปยังพอร์ตเดียว"
  ],
  "f22": [
   "`dig MX example.com` ถาม DNS หาเรกคอร์ด MX ซึ่งระบุเมลเซิร์ฟเวอร์ของโดเมน",
   "`nslookup MX` ขาดโดเมน MX จึงถูกมองเป็นชื่อโฮสต์ที่จะค้น",
   "`curl` ดึงหน้าเว็บ และไม่สอบถามชนิดเรกคอร์ด DNS",
   "`ping` ทดสอบการเข้าถึง และไม่สอบถามชนิดเรกคอร์ด DNS"
  ],
  "f23": [
   "`sudo netplan apply` อ่านไฟล์ YAML ใน `/etc/netplan` และใช้การตั้งค่า",
   "Netplan เป็นเครื่องมือที่เรียกใช้ ไม่ใช่บริการที่ต้องรีสตาร์ต",
   "`ufw reload` โหลดกฎไฟร์วอลล์ใหม่เท่านั้น",
   "`ip apply` ไม่ใช่คำสั่งย่อยที่ถูกต้องของ `ip`"
  ],
  "f24": [
   "`#!/bin/bash` หรือ shebang ระบุโปรแกรมที่รันสคริปต์",
   "`#bash` เป็นแค่คอมเมนต์",
   "`//bin/bash` ไม่ใช่ shebang ซึ่งต้องขึ้นต้นด้วย `#!`",
   "`!#` มีอักขระสองตัวสลับลำดับ"
  ],
  "f25": [
   "`$1` คืออาร์กิวเมนต์ตัวแรกที่ให้กับสคริปต์",
   "`$0` คือชื่อของสคริปต์เอง",
   "`$#` คือจำนวนอาร์กิวเมนต์",
   "`$@` เก็บอาร์กิวเมนต์ทั้งหมดรวมกัน"
  ],
  "f26": [
   "ตามธรรมเนียม exit code 0 หมายถึงคำสั่งสำเร็จ",
   "ความล้มเหลวใช้โค้ดที่ไม่ใช่ศูนย์ มักเป็น 1",
   "Permission denied มักให้โค้ดที่ไม่ใช่ศูนย์ เช่น 1 หรือ 126",
   "Command not found มักให้โค้ด 127"
  ],
  "f27": [
   "Bash ต้องใช้ `for ชื่อ in รายการ; do ...; done` และบรรทัดนี้เป็นไปตามรูปแบบนั้นพอดี",
   "วงเล็บเป็นของภาษาอื่นเช่น C และใช้ไม่ได้ในลูป `for` ของ bash",
   "`foreach` เป็นไวยากรณ์ของเชลล์อื่น ไม่ใช่ bash",
   "การใช้ `=` แทน `in` เซมิโคลอนที่หายไป และ `$` ที่หายไปหน้า `h` ทำให้ใช้ไม่ได้"
  ],
  "f28": [
   "การทดสอบจากล่างขึ้นบน (แอดเดรส เส้นทาง อินเทอร์เน็ต ชื่อ) หาชั้นแรกที่ล้มเหลวได้",
   "ลำดับนั้นกลับกันพอดี ปัญหาเรื่องชื่ออาจบดบังสาเหตุจริงที่อยู่ข้างล่าง",
   "การเริ่มด้วย ping และการทดสอบชื่อก่อนแอดเดรสและเส้นทางของคุณ ทำให้บอกยากว่าปัญหาอยู่ตรงไหน",
   "การตรวจบริการชื่อก่อนแอดเดรสและอินเทอร์เน็ตข้ามชั้นล่างไป"
  ],
  "f29": [
   "สำเนาสำรองช่วยให้กลับไปยังสถานะที่ใช้งานได้หากการแก้ไขทำให้เสีย",
   "การรีสตาร์ตไม่ได้ปกป้องไฟล์ และเซิร์ฟเวอร์อาจล้มได้หากคอนฟิกผิด",
   "การลบไฟล์เก่าทำให้เหลือเวอร์ชันที่ใช้งานได้ไม่มีเลย",
   "การเปลี่ยนเจ้าของเป็น nobody อาจทำให้เว็บเซิร์ฟเวอร์อ่านไฟล์ไม่ได้"
  ],
  "f30": [
   "ถ้าบริการรันและรอรับอยู่ ตัวบริการก็ปกติ ดังนั้นไฟร์วอลล์ที่บล็อกพอร์ตจึงเป็นสิ่งแรกที่ควรสงสัย",
   "ปัญหาดิสก์จะปรากฏในล็อกและ `df -h` ไม่ใช่ผู้เข้าชมถูกบล็อก",
   "นาฬิกาไม่ได้กำหนดว่าการเชื่อมต่อได้รับอนุญาตหรือไม่",
   "เลย์เอาต์คีย์บอร์ดมีผลต่อการพิมพ์เท่านั้น"
  ]
 },
 "ja": {
  "m01": [
   "`pwd` は \"print working directory\" の意味で、今いるフォルダの完全なパスを表示します。",
   "`ls` はフォルダの中身を一覧しますが、そのフォルダ自体のパスは教えてくれません。",
   "`cd` は別のフォルダへ移動するだけで、何も表示しません。",
   "`whoami` は自分のユーザー名を表示するもので、フォルダではありません。"
  ],
  "m02": [
   "`>` は `echo` の出力を画面ではなくファイルへ送り、ファイルにあった内容を置き換えます。",
   "`>` があるため画面には何も出ません。文字列はファイルに入り、古い内容は失われます。",
   "古い行を残したままファイルの末尾に追加するには `>>` が必要です。`>` 1つは上書きします。",
   "`echo` はファイルを削除しません。文字列を書くだけで、ここでは notes.txt が作られるか上書きされます。"
  ],
  "m03": [
   "IPアドレスには応答するのに名前には応答しないなら、ネットワーク自体は動いていて、名前をアドレスに変換する仕組み（DNS）だけが壊れています。",
   "ケーブルが壊れていれば `8.8.8.8` への ping も止まりますが、その ping は成功しています。",
   "ゲートウェイが動いていなければ `8.8.8.8` にも届かないはずです。",
   "SSH はリモートログインのサービスで、ping や名前の検索には関係しません。"
  ],
  "m04": [
   "`ufw allow 443/tcp` はポート443へのTCP通信を通すルールを追加します。ファイアウォールの変更には `sudo` が必要です。",
   "`ufw deny` は逆で、ポートを遮断します。",
   "`ufw status` はルールを表示するだけで何も変更しません（`sudo` も付いていません）。",
   "`ufw delete` は既存のルールを削除します。ルールのないポートを開くことはできません。"
  ],
  "m05": [
   "`grep` はファイルの中から指定した文字列を含む行だけを表示するので、`grep Failed /var/log/auth.log` は失敗した試行だけを表示します。",
   "`cat` はファイル全体を表示し、Failed をファイル名として扱ってしまいます。",
   "`ls` はファイルを一覧するだけで、中身は読みません。",
   "`find` はファイルを名前で探すもので、ファイルの中の文字列は探しません。"
  ],
  "m06": [
   "`cp` はコピーし、ワイルドカード `*.csv` は .csv で終わるすべてのファイルに展開されるので、すべてが `~/archive` に入ります。",
   "`mv` はファイルを移動するので、現在のフォルダからなくなります。コピーなら元のファイルが残ります。",
   "`rm` はファイルを削除するだけでコピーはしません。ここでは `~/archive` まで削除しようとします。",
   "`ls *.csv > ~/archive` は名前の一覧を archive というファイルに書くだけで、何もコピーしません。"
  ],
  "m07": [
   "`grep ERROR server.log` が ERROR を含む行を選び、パイプがそれを行数を数える `wc -l` に渡します。",
   "`wc -l ERROR server.log` は ERROR をファイル名として扱い、その単語を検索しません。",
   "`cat ERROR` は ERROR というファイルを読もうとし、引数の位置も間違っています。",
   "`sort` は行を並べ替えるだけで、ERROR で絞り込むことも数えることもしません。"
  ],
  "m08": [
   "パイプは2つのコマンドをつなぎ、左のコマンドの出力が右のコマンドの入力になります。",
   "出力をファイルに保存するのは `>` や `>>` で、パイプではありません。",
   "パイプは同じデータの流れを処理するコマンドの連なりを作ります。別々のファイルに対してコマンドを実行するものではありません。",
   "パイプは失敗を監視しません。出力をそのまま渡すだけです。"
  ],
  "m09": [
   "`sort` が同じ行をまとめ、`uniq -c` が各グループを数え、`sort -rn` が数の大きい順に並べます。",
   "`uniq -c` のため件数も表示され、重複は黙って消されるのではなく数えられます。",
   "ファイルの行数を数えるには `wc -l` が必要で、このパイプラインには含まれていません。",
   "`uniq -c` は何回も出てくる名前も含め、すべての名前を件数つきで表示します。"
  ],
  "m10": [
   "`find` はフォルダの中を名前で探し、引用符はシェルが `*.log` を早く展開してしまうのを防ぎます。",
   "`grep -r` はファイルの中身から .log という文字列を探すもので、ファイル名は探しません。",
   "`ls /var/log *.log` はフォルダを一覧し、さらに現在のフォルダの .log ファイルを探します。`/var/log` の下は探しません。",
   "`cat` はファイルを表示するもので、`/var/log/.log` は存在するファイルではありません。"
  ],
  "m11": [
   "`id` はユーザー名、ユーザーID、グループID、所属するすべてのグループを表示します。",
   "`pwd` は現在のフォルダを表示します。",
   "`ls -l` はファイルの所有者と権限を表示するもので、自分のアカウント情報ではありません。",
   "`chown` はファイルの所有者を変更するもので、自分については何も表示しません。"
  ],
  "m12": [
   "9文字は3つに分かれます。所有者は `rw-`、グループは `r--`、その他は `---` なので、所有者とグループが読めます。",
   "その他は `---` なので、システム上のほとんどのユーザーはまったくアクセスできません。",
   "グループは `r--` なのでグループも読めます。読めるのは所有者だけではありません。",
   "所有者は `rw-` なので所有者も読めます。グループだけではありません。"
  ],
  "m13": [
   "`chmod u+x` はユーザー（u）、つまり所有者に実行権限（x）を追加（+）します。",
   "`chmod 600` は所有者に読み書きを与えますが、実行権限は与えません。",
   "`chown` はファイルの所有者を変更するもので、`u+x` は所有者名ではありません。",
   "`sudo script.sh` はファイルをコマンドとして実行しようとするだけで、権限は変更しません。"
  ],
  "m14": [
   "各桁は読み取り4、書き込み2、実行1の合計です。つまり6は所有者の読み書き、4はグループの読み取り、0はその他に何もなしです。",
   "これはその他に読み取りがある664の説明です。640の最後の桁は0で、何もなしです。",
   "これは460の説明です。最初の桁は所有者で、6は読み取りだけでなく読み書きです。",
   "これは750の説明です。640では誰にも実行権限がありません。"
  ],
  "m15": [
   "`usermod -aG` は既存のユーザーを追加のグループに入れ、`-a`（追加）が今のグループを残します。",
   "`useradd` は新しいアカウントを作るもので、既存のユーザーには使えません。",
   "`groupadd` は新しいグループを作るだけで、メンバーは追加しません。",
   "`chown` はファイルの所有者を変更するもので、ユーザーのグループ所属は変えられません。"
  ],
  "m16": [
   "`ps aux` はシステム上のすべてのユーザーのすべてのプロセスを一覧します。",
   "`ls -l` はファイルを一覧するもので、プロセスではありません。",
   "`df -h` はディスクの使用量を表示します。",
   "`uptime` はマシンの稼働時間と負荷を表示するもので、プロセス一覧ではありません。"
  ],
  "m17": [
   "`df -h` は各ファイルシステムのサイズと使用率を表示し、`-h` でサイズが読みやすくなります。",
   "`free` はメモリを表示するもので、ディスクではありません。",
   "`top` は実行中のプロセスとCPU・メモリの使用状況をリアルタイムで表示します。",
   "`ps aux` はプロセスを一覧します。"
  ],
  "m18": [
   "`kill -9` はプロセスが無視できないシグナル SIGKILL を送るので、プロセスは強制的に終了します。",
   "`chmod` はファイルの権限を変更するもので、プロセスは止めません。",
   "`rm 4321` は 4321 というファイルを削除しようとするもので、プロセスではありません。",
   "`ls 4321` は 4321 というファイルやフォルダを探すだけです。"
  ],
  "m19": [
   "`systemctl enable` はサービスが起動のたびに自動で始まるようにします。",
   "`start` は今サービスを動かしますが、起動時の動作は変えません。",
   "`status` はサービスの現在の状態を表示するだけです。",
   "`restart` は今サービスを止めて始め直しますが、起動時の動作も変えません。"
  ],
  "m20": [
   "5つの時刻フィールドは分、時、日、月、曜日なので、`0 2 * * *` は2時0分、毎日、つまり毎日02:00を意味します。",
   "2分ごとなら `*/2 * * * *` と書きます。",
   "2時間ごとなら `0 */2 * * *` と書きます。",
   "毎月1日の午後2時なら `0 14 1 * *` と書きます。"
  ],
  "f01": [
   "`ss -tuln` はTCP（t）とUDP（u）で待ち受け（l）しているソケットを、数字（n）のポート番号で一覧します。",
   "`ip route` はルーティングテーブルを表示するもので、ポートではありません。",
   "`df -h` はディスクの使用量を表示します。",
   "`ps aux` はプロセスを一覧するもので、待ち受けポートではありません。"
  ],
  "f02": [
   "ゲートウェイが応答するなら自分のネットワークは正常で、障害はその先、つまりデフォルトルートかインターネット接続にあります。",
   "DNS は名前にだけ使われ、IPアドレスへの ping では使われません。",
   "SSH は ping にまったく関係しません。",
   "ホームフォルダのファイル権限はネットワーク通信に影響しません。"
  ],
  "f03": [
   "`systemctl stop` はサービス管理に、サービスをきちんと止めるよう頼むもので、`sudo` が必要です。",
   "`kill` は名前ではなくプロセスIDが必要で、プロセスを正しくではなく強制的に終了させます。",
   "`rm nginx` は nginx というファイルを削除しようとするもので、何も止めません。",
   "`ufw` はファイアウォールを管理するもので、サービスを止めるコマンドはありません。"
  ],
  "f04": [
   "`tail -n 3` はファイルの最後の3行を表示します。",
   "`head` は最初の行を表示するもので、最後ではありません。",
   "`wc -l` は行数を数えるだけで、内容は表示しません。",
   "`cat -3` は有効なオプションではなく、`cat` はそもそもファイル全体を表示します。"
  ],
  "f05": [
   "`sed -i` はファイル自体をその場で編集し、`s/GET/POST/` は各行の最初の GET を POST に置き換えます。",
   "`-i` がないと sed は結果を画面に表示するだけで、ファイルは変わりません。",
   "`cut` は列を取り出すもので、単語は置き換えません。`-d GET` も1文字の区切りとして有効ではありません。",
   "`grep POST` は POST をすでに含む行を表示するだけで、何も変更しません。"
  ],
  "f06": [
   "`*.csv` は .csv で終わるすべての名前に一致するので、data1.csv と data2.csv は一致し、report.txt は一致しません。",
   "`*.log` は .log で終わる名前に一致しますが、どちらのデータファイルもそうではありません。",
   "`r*` は r で始まる名前に一致し、それは一致してはいけない report.txt です。",
   "`?.txt` は .txt の前がちょうど1文字の名前に一致し、report.txt にも一致しません。"
  ],
  "f07": [
   "`>` はファイルを作るか中身を置き換え、`>>` はファイルの末尾に追加します。",
   "これは逆です。追加するのが `>>` で、置き換えるのが `>` です。",
   "どちらの記号もファイルに書き込み、画面には書きません。",
   "違いはあります。一方は古い内容を消し、もう一方は残します。"
  ],
  "f08": [
   "`sudo` は管理者権限で `cat` を実行し、`/etc/shadow` を読むのに必要な権限を与えます。",
   "`sudo` がないと、通常のユーザーはこのファイルで \"Permission denied\" になります。",
   "`chmod /etc/shadow` にはモードがなく、何も読めません。",
   "`ls` はファイルの項目を表示しますが、中身は表示しません。"
  ],
  "f09": [
   "`chgrp` はファイルのグループだけを変更し、所有者はそのままです。",
   "`chown ops file.txt` は ops を所有者にしてしまいますが、ops はグループで、所有者は変えないはずです（グループには `chown :ops` か `chgrp ops` が必要です）。",
   "`chmod` は権限を変更するもので、所有者ではありません。",
   "`usermod` はユーザーアカウントを変更するもので、ファイルは扱えません。"
  ],
  "f10": [
   "`ls -l` の行の最初の文字は項目の種類を表し、d はディレクトリを意味します。",
   "削除された項目は一覧にまったく表示されません。",
   "デバイスファイルは d ではなく c か b で示されます。",
   "保護は権限の文字で示され、最初の文字ではありません。"
  ],
  "f11": [
   "ファイルに実行権限がないので、`chmod u+x` で所有者に追加します。",
   "スクリプトを削除しても実行できるようにはなりません。",
   "`ufw` はファイアウォールのツールで、ファイルの権限とは関係ありません。",
   "`kill` はプロセスを終了するもので、ファイルは変更しません。"
  ],
  "f12": [
   "`pgrep nginx` は nginx というプロセスのプロセスIDを表示します。",
   "`ls nginx` は nginx というファイルかフォルダを一覧します。",
   "`id nginx` はアカウントのユーザーIDとグループIDを表示するもので、プロセスIDではありません。",
   "`df nginx` はファイルシステムのディスク容量に関するものです。"
  ],
  "f13": [
   "`journalctl -u ssh -n 5` はユニット（-u）ssh のジャーナルの最後の5行（-n 5）を表示します。",
   "`cat ssh -n 5` は ssh と 5 というファイルを読もうとしますが、サービスのログは ssh というファイルにはありません。",
   "`ss` はソケットを表示し、その `-u` はユニットではなくUDPを意味します。",
   "`ps` はプロセスを一覧するもので、ログはありません。"
  ],
  "f14": [
   "負荷平均は実行中またはCPUを待っている作業を数えるので、コア数よりずっと大きい値は待ち行列、つまりマシンの過負荷を意味します。",
   "ディスクがいっぱいなのは `df -h` に現れるもので、負荷平均には現れません。",
   "ネットワーク障害だけでは負荷平均は上がりません。",
   "再起動したばかりなら負荷は高くなく低くなります。"
  ],
  "f15": [
   "`du -sh /var/log/*` はそのフォルダ内の各項目の合計サイズを表示するので、いちばん大きいものが簡単に分かります。",
   "`df -h` はファイルシステム全体を表示するもので、フォルダ内の個々の項目ではありません。",
   "`free` はメモリを表示するもので、ファイルサイズではありません。",
   "`ps` はプロセスを一覧するもので、ファイルではありません。"
  ],
  "f16": [
   "`ssh-keygen -t ed25519` は新しい形式 ed25519 の鍵ペアを作ります。",
   "`ssh-copy-id` は既存の公開鍵をサーバーに入れるもので、鍵は作りません。",
   "`scp` はファイルをコピーするもので、鍵の種類を指定する `-t` はありません。",
   "`ssh -k` は鍵の生成コマンドではありません。"
  ],
  "f17": [
   "`scp ファイル ユーザー@ホスト:パス` はSSHで別のマシンにファイルをコピーします。",
   "`ssh report.txt ...` は report.txt というマシンに接続しようとします。",
   "`cp` は同じマシンの中でコピーするだけなので、`deploy@web01` はただのローカルのファイル名になります。",
   "`ssh-copy-id` は公開鍵を入れるもので、普通のファイルはコピーしません。"
  ],
  "f18": [
   "`sshd_config` の `PermitRootLogin no` は、SSHでrootとしてログインすることを禁止します。",
   "`DenyRoot` はsshdの設定ではありません。",
   "`RootLogin` はsshdの設定ではありません。",
   "`PasswordAuthentication` はパスワードログインを全員に対してオン・オフするもので、root は有効な値ではありません。"
  ],
  "f19": [
   "`sudo apt install tree` はパッケージをインストールします。システムを変更するので `sudo` が必要です。",
   "`apt get` というコマンドはありません。正しくは `apt install` か `apt-get install` です。",
   "`install` だけではパッケージ管理のコマンドになりません。",
   "`dpkg tree` は無効です。dpkg でパッケージファイルをインストールするには `-i` のようなオプションが必要です。"
  ],
  "f20": [
   "refused はマシンが応答したがそのポートで待ち受けるプログラムがないことを、タイムアウトはパケットが捨てられている（多くはファイアウォール）ことを意味します。",
   "これは逆です。タイムアウトはファイアウォールを示し、refused は何も待ち受けていないことを示します。",
   "電源の切れたサーバーはまったく応答できず、refused はマシンが動いている証拠です。",
   "開いているポートは \"succeeded\" と表示されます。refused もタイムアウトも失敗です。"
  ],
  "f21": [
   "`traceroute` は目的地までの道筋にあるすべてのルーター（ホップ）を一覧します。",
   "`ping` は相手が応答するかとその時間を示すだけです。",
   "`dig` はDNSに問い合わせるもので、経路は調べません。",
   "`nc` は1つのポートへの接続をテストします。"
  ],
  "f22": [
   "`dig MX example.com` はDNSにMXレコード、つまりそのドメインのメールサーバーを問い合わせます。",
   "`nslookup MX` はドメインがないので、MX が調べるホスト名として扱われます。",
   "`curl` はWebページを取得するもので、DNSのレコードの種類は問い合わせません。",
   "`ping` は到達性をテストするもので、DNSのレコードの種類は問い合わせません。"
  ],
  "f23": [
   "`sudo netplan apply` は `/etc/netplan` のYAMLファイルを読み込んで設定を適用します。",
   "Netplan は呼び出すツールで、再起動するサービスではありません。",
   "`ufw reload` はファイアウォールのルールを再読み込みするだけです。",
   "`ip apply` は `ip` の有効なサブコマンドではありません。"
  ],
  "f24": [
   "`#!/bin/bash`（シバン）は、スクリプトを実行するプログラムを指定します。",
   "`#bash` はただのコメントです。",
   "`//bin/bash` はシバンではありません。シバンは `#!` で始まる必要があります。",
   "`!#` は2つの文字の順序が逆です。"
  ],
  "f25": [
   "`$1` はスクリプトに渡された最初の引数です。",
   "`$0` はスクリプト自身の名前です。",
   "`$#` は引数の数です。",
   "`$@` はすべての引数をまとめたものです。"
  ],
  "f26": [
   "慣例として、終了コード0はコマンドが成功したことを意味します。",
   "失敗には0以外のコードが使われ、多くは1です。",
   "Permission denied は通常 1 や 126 のような0以外のコードになります。",
   "Command not found は通常コード127になります。"
  ],
  "f27": [
   "bash では `for 名前 in リスト; do ...; done` の形が必要で、この行はまさにその形です。",
   "かっこはCなど別の言語のもので、bash の `for` ループでは有効ではありません。",
   "`foreach` は他のシェルの構文で、bash のものではありません。",
   "`in` の代わりの `=`、足りないセミコロン、`h` の前の `$` がないことが、これを無効にします。"
  ],
  "f28": [
   "下から上へ（アドレス、経路、インターネット、名前）テストすると、最初に失敗する層が見つかります。",
   "この順序は完全に逆で、名前の障害がその下にある本当の原因を隠してしまうことがあります。",
   "自分のアドレスと経路より先に ping と名前のテストから始めると、問題の場所が分かりにくくなります。",
   "アドレスとインターネットより先に名前サービスを調べると、下の層を飛ばしてしまいます。"
  ],
  "f29": [
   "バックアップのコピーがあれば、編集で何かが壊れても動いていた状態に戻せます。",
   "再起動はファイルを守りませんし、設定が悪いとサーバーが止まるかもしれません。",
   "古いファイルを削除すると、動く唯一のバージョンがなくなります。",
   "所有者を nobody にすると、Webサーバーがファイルを読めなくなるかもしれません。"
  ],
  "f30": [
   "サービスが動いて待ち受けしているなら、サービス自体は問題なく、ポートを遮断しているファイアウォールが最初の疑いです。",
   "ディスクの問題はログや `df -h` に現れるもので、訪問者が遮断される形では現れません。",
   "時計は接続が許可されるかどうかを決めません。",
   "キーボード配列は入力にしか影響しません。"
  ]
 },
 "zh": {
  "m01": [
   "`pwd` 意为 \"print working directory\"：它打印你所在文件夹的完整路径。",
   "`ls` 列出文件夹里的内容，但不会告诉你文件夹本身的路径。",
   "`cd` 把你移到另一个文件夹，不打印任何东西。",
   "`whoami` 打印你的用户名，而不是文件夹。"
  ],
  "m02": [
   "`>` 把 `echo` 的输出送进文件而不是屏幕，并替换文件里原来的内容。",
   "因为有 `>`，屏幕上什么也不会出现；文字进入文件，旧内容丢失。",
   "要保留旧行并追加到文件末尾，需要 `>>`。单个 `>` 会覆盖。",
   "`echo` 从不删除文件。它只写文字，这里写入 notes.txt，文件会被创建或覆盖。"
  ],
  "m03": [
   "如果 IP 地址能通而名称不能，说明网络本身正常，只是把名称翻译成地址的服务（DNS）出了问题。",
   "网线坏了会让对 `8.8.8.8` 的 ping 也失败，而那个 ping 是成功的。",
   "网关必须正常，否则也无法到达 `8.8.8.8`。",
   "SSH 是远程登录服务，与 ping 和名称查询无关。"
  ],
  "m04": [
   "`ufw allow 443/tcp` 添加一条规则，放行到 443 端口的 TCP 流量，修改防火墙需要 `sudo`。",
   "`ufw deny` 的作用相反：它会封锁端口。",
   "`ufw status` 只显示规则，不做任何更改（而且也缺少 `sudo`）。",
   "`ufw delete` 删除已有规则，无法打开一个没有规则的端口。"
  ],
  "m05": [
   "`grep` 只打印文件中包含指定文字的行，所以 `grep Failed /var/log/auth.log` 只显示失败的尝试。",
   "`cat` 打印整个文件，并会把 Failed 当作文件名。",
   "`ls` 列出文件，从不读取内容。",
   "`find` 按名称查找文件，不会查找文件里的文字。"
  ],
  "m06": [
   "`cp` 负责复制，通配符 `*.csv` 展开为所有以 .csv 结尾的文件，所以它们都会进入 `~/archive`。",
   "`mv` 会移动文件，它们将不再留在当前文件夹。复制则保留原件。",
   "`rm` 删除文件，不复制任何东西；这里甚至会尝试删除 `~/archive`。",
   "`ls *.csv > ~/archive` 只是把名称列表写进名为 archive 的文件，并不复制任何东西。"
  ],
  "m07": [
   "`grep ERROR server.log` 选出包含 ERROR 的行，管道再把它们交给统计行数的 `wc -l`。",
   "`wc -l ERROR server.log` 会把 ERROR 当作文件名，根本不会搜索这个词。",
   "`cat ERROR` 会尝试读取名为 ERROR 的文件，而且参数位置也不对。",
   "`sort` 只对行排序，既不按 ERROR 过滤，也不计数。"
  ],
  "m08": [
   "管道连接两个命令：左边命令的输出成为右边命令的输入。",
   "把输出保存进文件用的是 `>` 或 `>>`，而不是管道。",
   "管道构成一条处理同一数据流的命令链，不会对不同的文件分别运行命令。",
   "管道不监视失败，它只是把输出传下去。"
  ],
  "m09": [
   "`sort` 把相同的行聚在一起，`uniq -c` 统计每一组，`sort -rn` 把计数从大到小排序。",
   "因为 `uniq -c`，输出也会显示计数，重复项会被统计，而不是被悄悄删除。",
   "统计文件的行数需要 `wc -l`，它不在这条管道里。",
   "`uniq -c` 显示每个名字及其计数，包括出现多次的名字。"
  ],
  "m10": [
   "`find` 在文件夹中按名称查找，引号可防止 shell 过早展开 `*.log`。",
   "`grep -r` 在文件内容中搜索 .log 这几个字，而不是搜索文件名。",
   "`ls /var/log *.log` 列出该文件夹，并在当前文件夹里找 .log 文件；它不会搜索 `/var/log` 之下。",
   "`cat` 打印文件，而 `/var/log/.log` 并不是一个存在的文件。"
  ],
  "m11": [
   "`id` 打印你的用户名、用户 ID、组 ID 以及你所属的所有组。",
   "`pwd` 打印当前文件夹。",
   "`ls -l` 显示文件的所有者和权限，而不是你自己账户的信息。",
   "`chown` 更改文件的所有者，不会显示任何关于你的信息。"
  ],
  "m12": [
   "九个字母分成三段：所有者是 `rw-`，组是 `r--`，其他人是 `---`，所以所有者和组都可以读取。",
   "其他人是 `---`，所以系统上的大多数用户完全无法访问。",
   "组是 `r--`，所以组也可以读取；所有者不是唯一的读者。",
   "所有者是 `rw-`，所以所有者也可以读取；并不只有组。"
  ],
  "m13": [
   "`chmod u+x` 为用户（u），也就是所有者，添加（+）执行权限（x）。",
   "`chmod 600` 给所有者读写权限，但没有执行权限。",
   "`chown` 更改文件的所有者；`u+x` 不是所有者名称。",
   "`sudo script.sh` 只是尝试把文件当作命令运行，不会更改任何权限。"
  ],
  "m14": [
   "每一位是读取 4、写入 2、执行 1 的和。所以 6 是所有者可读写，4 是组可读，0 是其他人什么都没有。",
   "这描述的是其他人可读的 664；640 的最后一位是 0，表示什么都没有。",
   "这描述的是 460：第一位属于所有者，6 表示读写，而不只是读取。",
   "这描述的是 750；640 不给任何人执行权限。"
  ],
  "m15": [
   "`usermod -aG` 把已有用户加入一个额外的组，`-a`（追加）会保留她已有的组。",
   "`useradd` 创建新账户，不适用于已有用户。",
   "`groupadd` 创建新组，不会添加成员。",
   "`chown` 更改文件的所有者，不能更改用户的组成员关系。"
  ],
  "m16": [
   "`ps aux` 列出系统上所有用户的所有进程。",
   "`ls -l` 列出文件，而不是进程。",
   "`df -h` 显示磁盘使用情况。",
   "`uptime` 显示机器运行了多久及其负载，不是进程列表。"
  ],
  "m17": [
   "`df -h` 显示每个文件系统的大小和已用百分比，`-h` 让大小易于阅读。",
   "`free` 显示内存，而不是磁盘。",
   "`top` 实时显示进程及其处理器和内存占用。",
   "`ps aux` 列出进程。"
  ],
  "m18": [
   "`kill -9` 发送进程无法忽略的 SIGKILL 信号，所以进程会被强制结束。",
   "`chmod` 更改文件权限，不会停止进程。",
   "`rm 4321` 会尝试删除名为 4321 的文件，而不是进程。",
   "`ls 4321` 只是查找名为 4321 的文件或文件夹。"
  ],
  "m19": [
   "`systemctl enable` 让服务在每次开机时自动启动。",
   "`start` 现在运行服务，但不会改变开机时的行为。",
   "`status` 只显示服务的当前状态。",
   "`restart` 现在停止并重新启动服务，同样不会改变开机时的行为。"
  ],
  "m20": [
   "五个时间字段依次是分钟、小时、日、月、星期，所以 `0 2 * * *` 表示第 2 小时的第 0 分钟，每天执行：每天 02:00。",
   "每 2 分钟应写作 `*/2 * * * *`。",
   "每 2 小时应写作 `0 */2 * * *`。",
   "每月 1 日下午 2 点应写作 `0 14 1 * *`。"
  ],
  "f01": [
   "`ss -tuln` 列出监听（l）TCP（t）和 UDP（u）的套接字，并用数字（n）显示端口号。",
   "`ip route` 显示路由表，而不是端口。",
   "`df -h` 显示磁盘使用情况。",
   "`ps aux` 列出进程，而不是监听的端口。"
  ],
  "f02": [
   "如果网关有响应，说明你自己的网络没问题，故障在更远的地方：默认路由或互联网连接。",
   "DNS 只用于名称，对 IP 地址 ping 并不使用它。",
   "SSH 与 ping 完全无关。",
   "主目录里的文件权限不会影响网络流量。"
  ],
  "f03": [
   "`systemctl stop` 请服务管理器干净地停止服务，并且需要 `sudo`。",
   "`kill` 需要进程 ID 而不是名称，而且是强行结束进程，而不是正确地停止。",
   "`rm nginx` 会尝试删除名为 nginx 的文件，不会停止任何东西。",
   "`ufw` 管理防火墙，没有停止服务的命令。"
  ],
  "f04": [
   "`tail -n 3` 打印文件的最后 3 行。",
   "`head` 打印开头几行，而不是最后几行。",
   "`wc -l` 统计行数，不打印内容。",
   "`cat -3` 不是有效选项，而且 `cat` 本来就会打印整个文件。"
  ],
  "f05": [
   "`sed -i` 直接编辑文件本身（就地修改），`s/GET/POST/` 把每行的第一个 GET 替换为 POST。",
   "没有 `-i`，sed 只在屏幕上打印结果，文件保持不变。",
   "`cut` 提取列，不替换单词，而且 `-d GET` 不是有效的单字符分隔符。",
   "`grep POST` 只显示已经包含 POST 的行，不做任何更改。"
  ],
  "f06": [
   "`*.csv` 匹配所有以 .csv 结尾的名称，所以 data1.csv 和 data2.csv 匹配，report.txt 不匹配。",
   "`*.log` 匹配以 .log 结尾的名称，两个数据文件都不是。",
   "`r*` 匹配以 r 开头的名称，也就是 report.txt，而这正是不该匹配的文件。",
   "`?.txt` 匹配 .txt 前恰好有一个字符的名称，连 report.txt 也不匹配。"
  ],
  "f07": [
   "`>` 创建文件或替换其内容，而 `>>` 追加到文件末尾。",
   "这反了：追加的是 `>>`，替换的是 `>`。",
   "两个运算符都写入文件，都不写到屏幕。",
   "它们不同：一个会销毁旧内容，另一个会保留。"
  ],
  "f08": [
   "`sudo` 以管理员权限运行 `cat`，读取 `/etc/shadow` 需要这种权限。",
   "没有 `sudo`，普通用户读取这个文件会得到 \"Permission denied\"。",
   "`chmod /etc/shadow` 没有模式，也不会读取任何东西。",
   "`ls` 显示文件的条目，但不显示其内容。"
  ],
  "f09": [
   "`chgrp` 只更改文件的组，所有者保持不变。",
   "`chown ops file.txt` 会让 ops 成为所有者，但 ops 是组，而所有者应保持不变。（组需要用 `chown :ops` 或 `chgrp ops`。）",
   "`chmod` 更改权限，不更改归属。",
   "`usermod` 修改用户账户，无法处理文件。"
  ],
  "f10": [
   "`ls -l` 一行的第一个字符表示条目的类型，d 代表目录。",
   "已删除的条目根本不会出现在列表里。",
   "设备文件用 c 或 b 标记，而不是 d。",
   "保护由权限字母显示，而不是第一个字符。"
  ],
  "f11": [
   "文件缺少执行权限，`chmod u+x` 会为所有者添加它。",
   "删除脚本并不能让它运行。",
   "`ufw` 是防火墙工具，与文件权限无关。",
   "`kill` 结束进程，不会更改文件。"
  ],
  "f12": [
   "`pgrep nginx` 打印名为 nginx 的进程的进程 ID。",
   "`ls nginx` 列出名为 nginx 的文件或文件夹。",
   "`id nginx` 显示账户的用户 ID 和组 ID，而不是进程 ID。",
   "`df nginx` 涉及的是文件系统的磁盘空间。"
  ],
  "f13": [
   "`journalctl -u ssh -n 5` 显示单元（-u）ssh 日志的最后 5 行（-n 5）。",
   "`cat ssh -n 5` 会尝试读取名为 ssh 和 5 的文件，而服务日志并不在名为 ssh 的文件里。",
   "`ss` 显示套接字，它的 `-u` 选项表示 UDP，而不是单元。",
   "`ps` 列出进程，没有日志。"
  ],
  "f14": [
   "平均负载统计正在运行或等待处理器的工作，所以远高于核心数的数值意味着排队：机器过载了。",
   "磁盘已满体现在 `df -h` 里，而不是平均负载。",
   "网络中断本身不会提高平均负载。",
   "刚重启后的负载是低的，而不是高的。"
  ],
  "f15": [
   "`du -sh /var/log/*` 打印该文件夹中每一项的总大小，所以很容易找到最大的一项。",
   "`df -h` 显示整个文件系统，而不是文件夹里的单个条目。",
   "`free` 显示内存，不是文件大小。",
   "`ps` 列出进程，而不是文件。"
  ],
  "f16": [
   "`ssh-keygen -t ed25519` 创建一对现代 ed25519 类型的新密钥。",
   "`ssh-copy-id` 把已有的公钥安装到服务器上，不会创建密钥。",
   "`scp` 复制文件，没有指定密钥类型的 `-t` 选项。",
   "`ssh -k` 不是密钥生成器。"
  ],
  "f17": [
   "`scp 文件 用户@主机:路径` 通过 SSH 把文件复制到另一台机器。",
   "`ssh report.txt ...` 会尝试连接一台名为 report.txt 的机器。",
   "`cp` 只在本机复制，所以 `deploy@web01` 只会是一个本地文件名。",
   "`ssh-copy-id` 安装公钥，不复制普通文件。"
  ],
  "f18": [
   "`sshd_config` 中的 `PermitRootLogin no` 禁止以 root 身份通过 SSH 登录。",
   "`DenyRoot` 不是 sshd 的设置。",
   "`RootLogin` 不是 sshd 的设置。",
   "`PasswordAuthentication` 是为所有人开关密码登录，root 不是它的有效值。"
  ],
  "f19": [
   "`sudo apt install tree` 安装软件包，因为会更改系统，所以需要 `sudo`。",
   "没有 `apt get` 这个命令；正确的是 `apt install` 或 `apt-get install`。",
   "单独的 `install` 不是包管理器命令。",
   "`dpkg tree` 无效，因为 dpkg 安装包文件需要像 `-i` 这样的选项。"
  ],
  "f20": [
   "Refused 表示机器有响应但该端口没有程序在监听，而超时表示数据包被丢弃，通常是被防火墙丢弃。",
   "这反了：超时指向防火墙，refused 表示没有任何程序在监听。",
   "关机的服务器根本无法响应，而 refused 恰恰证明机器是开着的。",
   "端口开放时会显示 \"succeeded\"；refused 和超时都是失败。"
  ],
  "f21": [
   "`traceroute` 列出到达目标途中的每个路由器（跳）。",
   "`ping` 只显示目标是否响应以及耗时。",
   "`dig` 查询 DNS，不追踪路由。",
   "`nc` 测试到单个端口的连接。"
  ],
  "f22": [
   "`dig MX example.com` 向 DNS 查询 MX 记录，它指明该域名的邮件服务器。",
   "`nslookup MX` 缺少域名，所以 MX 会被当作要查询的主机名。",
   "`curl` 获取网页，不查询 DNS 记录类型。",
   "`ping` 测试可达性，不查询 DNS 记录类型。"
  ],
  "f23": [
   "`sudo netplan apply` 读取 `/etc/netplan` 中的 YAML 文件并应用设置。",
   "Netplan 是一个要调用的工具，不是需要重启的服务。",
   "`ufw reload` 只重新加载防火墙规则。",
   "`ip apply` 不是 `ip` 的有效子命令。"
  ],
  "f24": [
   "`#!/bin/bash`，即 shebang，指明运行脚本的程序。",
   "`#bash` 只是注释。",
   "`//bin/bash` 不是 shebang，shebang 必须以 `#!` 开头。",
   "`!#` 的两个字符顺序反了。"
  ],
  "f25": [
   "`$1` 是传给脚本的第一个参数。",
   "`$0` 是脚本本身的名称。",
   "`$#` 是参数的个数。",
   "`$@` 包含所有参数。"
  ],
  "f26": [
   "按惯例，退出码 0 表示命令成功。",
   "失败使用非零代码，通常是 1。",
   "Permission denied 通常给出非零代码，如 1 或 126。",
   "Command not found 通常给出代码 127。"
  ],
  "f27": [
   "bash 需要 `for 名字 in 列表; do ...; done`，这一行正好符合这个形式。",
   "括号属于 C 等其他语言，在 bash 的 `for` 循环中无效。",
   "`foreach` 是其他 shell 的语法，不是 bash 的。",
   "用 `=` 代替 `in`、缺少分号、`h` 前缺少 `$`，这些都让它无效。"
  ],
  "f28": [
   "自下而上测试（地址、路由、互联网、名称）能找到第一个出问题的层。",
   "这个顺序正好相反，名称故障可能掩盖下面真正的原因。",
   "在检查自己的地址和路由之前就从 ping 和名称测试开始，很难判断问题出在哪里。",
   "在检查地址和互联网之前先查名称服务，会跳过较低的层。"
  ],
  "f29": [
   "备份副本能让你在修改搞坏东西时回到可用的状态。",
   "重启并不能保护文件，配置有误时服务器还可能出故障。",
   "删除旧文件会失去唯一可用的版本。",
   "把所有者改成 nobody 可能让 Web 服务器无法读取该文件。"
  ],
  "f30": [
   "如果服务在运行并监听，服务本身没问题，所以首先怀疑封锁了端口的防火墙。",
   "磁盘问题会出现在日志和 `df -h` 里，而不是表现为访客被阻挡。",
   "时钟并不决定连接是否被允许。",
   "键盘布局只影响打字。"
  ]
 }
};
