/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Translated multiple-choice questions. Neutral questions (commands as options) only carry a translated stem `s`; others also carry the four options `o` in the same order as the English data in mc.js.
export const MCQ = {
 "es": {
  "m01": {
   "s": "¿Qué comando muestra la carpeta en la que estás ahora?"
  },
  "m02": {
   "s": "¿Qué hace el comando `echo hi > notes.txt`?",
   "o": [
    "Guarda la palabra hi en notes.txt y reemplaza lo que había",
    "Muestra hi en pantalla y no cambia nada más",
    "Añade hi al final de notes.txt y conserva las líneas antiguas",
    "Borra notes.txt y muestra hi"
   ]
  },
  "m03": {
   "s": "Puedes hacer ping a `8.8.8.8`, pero `ping example.com` falla. ¿Cuál es el problema más probable?",
   "o": [
    "La resolución de nombres (DNS)",
    "El cable de red",
    "La puerta de enlace predeterminada",
    "El servicio SSH"
   ]
  },
  "m04": {
   "s": "¿Qué comando deja pasar el tráfico TCP al puerto 443 por el cortafuegos?"
  },
  "m05": {
   "s": "¿Qué comando muestra solo las líneas que contienen Failed en `/var/log/auth.log`?"
  },
  "m06": {
   "s": "¿Qué comando copia todos los archivos CSV de la carpeta actual en `~/archive`?"
  },
  "m07": {
   "s": "¿Qué comando cuenta las líneas de `server.log` que contienen ERROR?"
  },
  "m08": {
   "s": "¿Qué hace el carácter de tubería `|`?",
   "o": [
    "Envía la salida del comando de la izquierda al comando de la derecha",
    "Guarda la salida de un comando en un archivo",
    "Ejecuta dos comandos a la vez sobre dos archivos distintos",
    "Detiene el segundo comando cuando el primero falla"
   ]
  },
  "m09": {
   "s": "¿Qué muestra `sort names.txt | uniq -c | sort -rn`?",
   "o": [
    "Cada nombre distinto con las veces que aparece, primero el más frecuente",
    "Los nombres en orden alfabético con todos los duplicados eliminados sin avisar",
    "El número de líneas de names.txt",
    "Solo los nombres que aparecen exactamente una vez"
   ]
  },
  "m10": {
   "s": "¿Qué comando encuentra todos los archivos que terminan en .log dentro de `/var/log`?"
  },
  "m11": {
   "s": "¿Qué comando muestra tu nombre de usuario junto con tu ID de usuario y tus grupos?"
  },
  "m12": {
   "s": "Un archivo muestra `-rw-r-----`. ¿Quién puede leerlo?",
   "o": [
    "El propietario y los miembros del grupo del archivo",
    "Todos los usuarios del sistema",
    "Solo el propietario",
    "Solo los miembros del grupo del archivo"
   ]
  },
  "m13": {
   "s": "¿Qué comando hace que `script.sh` sea ejecutable para su propietario?"
  },
  "m14": {
   "s": "¿Qué permisos establece `chmod 640 file`?",
   "o": [
    "Propietario lectura y escritura, grupo lectura, otros nada",
    "Propietario lectura y escritura, grupo lectura y escritura, otros lectura",
    "Propietario lectura, grupo lectura y escritura, otros nada",
    "Propietario acceso total, grupo lectura y ejecución, otros nada"
   ]
  },
  "m15": {
   "s": "¿Qué comando añade al usuario existente dana al grupo existente support y conserva sus otros grupos?"
  },
  "m16": {
   "s": "¿Qué comando lista todos los procesos del sistema?"
  },
  "m17": {
   "s": "¿Qué comando muestra lo llenos que están los discos, en tamaños legibles?"
  },
  "m18": {
   "s": "Un proceso ignora un `kill 4321` normal. ¿Qué pruebas después?"
  },
  "m19": {
   "s": "¿Qué comando hace que nginx arranque automáticamente con el sistema?"
  },
  "m20": {
   "s": "¿Qué hace la línea de crontab `0 2 * * * /usr/local/bin/backup.sh`?",
   "o": [
    "Ejecuta el script todos los días a las 02:00",
    "Ejecuta el script cada 2 minutos",
    "Ejecuta el script cada 2 horas",
    "Ejecuta el script una vez a las 2 de la tarde del primer día del mes"
   ]
  },
  "f01": {
   "s": "¿Qué comando lista los puertos TCP y UDP que están escuchando?"
  },
  "f02": {
   "s": "El ping a la puerta de enlace funciona, pero el ping a `8.8.8.8` falla. ¿Dónde está más probablemente el fallo?",
   "o": [
    "Más allá de la puerta de enlace: la ruta predeterminada o la conexión a internet",
    "En la configuración DNS del servidor",
    "En el servicio SSH del servidor",
    "En los permisos de archivo de la carpeta personal"
   ]
  },
  "f03": {
   "s": "¿Qué comando detiene correctamente el servidor web nginx?"
  },
  "f04": {
   "s": "¿Qué comando muestra las últimas 3 líneas de `server.log`?"
  },
  "f05": {
   "s": "¿Qué comando reemplaza cada GET por POST dentro de `access.log` y modifica el propio archivo?"
  },
  "f06": {
   "s": "¿Qué patrón comodín coincide con `data1.csv` y `data2.csv` pero no con `report.txt`?"
  },
  "f07": {
   "s": "¿Cuál es la diferencia entre `>` y `>>`?",
   "o": [
    "`>` reemplaza el contenido del archivo, `>>` añade al final del archivo",
    "`>` añade al final del archivo, `>>` reemplaza el contenido del archivo",
    "`>` escribe en la pantalla, `>>` escribe en un archivo",
    "No hay ninguna diferencia"
   ]
  },
  "f08": {
   "s": "¿Qué comando lee `/etc/shadow` como administrador?"
  },
  "f09": {
   "s": "¿Qué comando da al grupo ops la propiedad de `file.txt` y deja sin cambiar a su propietario?"
  },
  "f10": {
   "s": "¿Qué significa la primera letra d de `drwxr-xr-x`?",
   "o": [
    "El elemento es un directorio",
    "El elemento está borrado",
    "El elemento es un controlador de dispositivo",
    "El elemento está protegido"
   ]
  },
  "f11": {
   "s": "Al ejecutar `./run.sh` aparece Permission denied. ¿Cuál es la solución más probable?"
  },
  "f12": {
   "s": "¿Qué comando muestra el ID de proceso de nginx?"
  },
  "f13": {
   "s": "¿Qué comando muestra las últimas 5 líneas del diario del servicio ssh?"
  },
  "f14": {
   "s": "El promedio de carga es mucho mayor que el número de núcleos del procesador. ¿Qué te indica?",
   "o": [
    "El trabajo espera al procesador, así que la máquina está sobrecargada",
    "El disco está casi lleno",
    "La red está caída",
    "El servidor acaba de reiniciarse"
   ]
  },
  "f15": {
   "s": "¿Qué comando muestra qué elemento dentro de `/var/log` ocupa más espacio?"
  },
  "f16": {
   "s": "¿Qué comando crea un par de claves SSH moderno?"
  },
  "f17": {
   "s": "¿Qué comando copia `report.txt` a la carpeta personal de deploy en web01?"
  },
  "f18": {
   "s": "¿Qué línea de `sshd_config` prohíbe los inicios de sesión directos del usuario root?"
  },
  "f19": {
   "s": "¿Qué comando instala el paquete tree?"
  },
  "f20": {
   "s": "¿Qué te indican los resultados de `nc -zv`?",
   "o": [
    "Connection refused significa que nada escucha en el puerto; un tiempo de espera agotado apunta a un cortafuegos",
    "Connection refused significa que un cortafuegos bloquea el puerto; un tiempo de espera agotado significa que nada escucha",
    "Ambos resultados significan que el servidor está apagado",
    "Ambos resultados significan que el puerto está abierto"
   ]
  },
  "f21": {
   "s": "¿Qué comando muestra cada salto en el camino hacia `8.8.8.8`?"
  },
  "f22": {
   "s": "¿Qué comando pregunta al DNS por los servidores de correo de example.com?"
  },
  "f23": {
   "s": "Has editado `/etc/netplan/01-net.yaml`. ¿Qué comando aplica el cambio?"
  },
  "f24": {
   "s": "¿Qué primera línea hace que un script se ejecute con bash?"
  },
  "f25": {
   "s": "Dentro de un script, ¿qué variable contiene el primer argumento?"
  },
  "f26": {
   "s": "¿Qué significa el código de salida 0 de un comando?",
   "o": [
    "Éxito",
    "Fallo",
    "Permiso denegado",
    "Comando no encontrado"
   ]
  },
  "f27": {
   "s": "¿Qué bucle está escrito correctamente?"
  },
  "f28": {
   "s": "¿Qué orden de pruebas por capas es la mejor para empezar una sesión de solución de problemas?"
  },
  "f29": {
   "s": "¿Cuál es el primer paso más seguro antes de editar `/etc/nginx/nginx.conf`?",
   "o": [
    "Copiar el archivo a una copia de seguridad",
    "Reiniciar el servidor",
    "Borrar el archivo antiguo",
    "Cambiar su propietario a nobody"
   ]
  },
  "f30": {
   "s": "Un servicio está en marcha y escuchando, pero los visitantes no pueden conectarse. ¿Qué sospechas primero?",
   "o": [
    "El cortafuegos",
    "El disco duro",
    "El reloj",
    "La distribución del teclado"
   ]
  }
 },
 "de": {
  "m01": {
   "s": "Welcher Befehl gibt den Ordner aus, in dem du dich gerade befindest?"
  },
  "m02": {
   "s": "Was bewirkt der Befehl `echo hi > notes.txt`?",
   "o": [
    "Er speichert das Wort hi in notes.txt und ersetzt den bisherigen Inhalt",
    "Er gibt hi auf dem Bildschirm aus und ändert sonst nichts",
    "Er hängt hi an das Ende von notes.txt an und behält die alten Zeilen",
    "Er löscht notes.txt und gibt hi aus"
   ]
  },
  "m03": {
   "s": "Du kannst `8.8.8.8` anpingen, aber `ping example.com` schlägt fehl. Was ist das wahrscheinlichste Problem?",
   "o": [
    "Die Namensauflösung (DNS)",
    "Das Netzwerkkabel",
    "Das Standard-Gateway",
    "Der SSH-Dienst"
   ]
  },
  "m04": {
   "s": "Welcher Befehl lässt TCP-Verkehr zu Port 443 durch die Firewall?"
  },
  "m05": {
   "s": "Welcher Befehl zeigt nur die Zeilen mit Failed in `/var/log/auth.log`?"
  },
  "m06": {
   "s": "Welcher Befehl kopiert jede CSV-Datei des aktuellen Ordners nach `~/archive`?"
  },
  "m07": {
   "s": "Welcher Befehl zählt die Zeilen von `server.log`, die ERROR enthalten?"
  },
  "m08": {
   "s": "Was bewirkt das Pipe-Zeichen `|`?",
   "o": [
    "Es leitet die Ausgabe des linken Befehls an den rechten Befehl weiter",
    "Es speichert die Ausgabe eines Befehls in einer Datei",
    "Es führt zwei Befehle gleichzeitig auf zwei verschiedenen Dateien aus",
    "Es stoppt den zweiten Befehl, wenn der erste fehlschlägt"
   ]
  },
  "m09": {
   "s": "Was zeigt `sort names.txt | uniq -c | sort -rn` an?",
   "o": [
    "Jeden verschiedenen Namen mit der Häufigkeit seines Vorkommens, den häufigsten zuerst",
    "Die Namen alphabetisch, wobei alle Duplikate stillschweigend entfernt sind",
    "Die Zeilenanzahl von names.txt",
    "Nur die Namen, die genau einmal vorkommen"
   ]
  },
  "m10": {
   "s": "Welcher Befehl findet alle Dateien, die auf .log enden, unter `/var/log`?"
  },
  "m11": {
   "s": "Welcher Befehl zeigt deinen Benutzernamen zusammen mit Benutzer-ID und Gruppen?"
  },
  "m12": {
   "s": "Eine Datei zeigt `-rw-r-----`. Wer darf sie lesen?",
   "o": [
    "Der Eigentümer und die Mitglieder der Dateigruppe",
    "Alle Benutzer des Systems",
    "Nur der Eigentümer",
    "Nur die Mitglieder der Dateigruppe"
   ]
  },
  "m13": {
   "s": "Welcher Befehl macht `script.sh` für seinen Eigentümer ausführbar?"
  },
  "m14": {
   "s": "Welche Rechte setzt `chmod 640 file`?",
   "o": [
    "Eigentümer lesen und schreiben, Gruppe lesen, Andere nichts",
    "Eigentümer lesen und schreiben, Gruppe lesen und schreiben, Andere lesen",
    "Eigentümer lesen, Gruppe lesen und schreiben, Andere nichts",
    "Eigentümer Vollzugriff, Gruppe lesen und ausführen, Andere nichts"
   ]
  },
  "m15": {
   "s": "Welcher Befehl fügt den vorhandenen Benutzer dana der vorhandenen Gruppe support hinzu und behält ihre anderen Gruppen?"
  },
  "m16": {
   "s": "Welcher Befehl listet alle Prozesse des Systems auf?"
  },
  "m17": {
   "s": "Welcher Befehl zeigt in lesbaren Größen an, wie voll die Festplatten sind?"
  },
  "m18": {
   "s": "Ein Prozess ignoriert ein normales `kill 4321`. Was probierst du als Nächstes?"
  },
  "m19": {
   "s": "Welcher Befehl sorgt dafür, dass nginx beim Systemstart automatisch startet?"
  },
  "m20": {
   "s": "Was bewirkt die Crontab-Zeile `0 2 * * * /usr/local/bin/backup.sh`?",
   "o": [
    "Sie führt das Skript jeden Tag um 02:00 Uhr aus",
    "Sie führt das Skript alle 2 Minuten aus",
    "Sie führt das Skript alle 2 Stunden aus",
    "Sie führt das Skript einmal um 14 Uhr am ersten Tag des Monats aus"
   ]
  },
  "f01": {
   "s": "Welcher Befehl listet die TCP- und UDP-Ports auf, die lauschen?"
  },
  "f02": {
   "s": "Das Anpingen des Gateways funktioniert, aber das Anpingen von `8.8.8.8` schlägt fehl. Wo liegt der Fehler am wahrscheinlichsten?",
   "o": [
    "Hinter dem Gateway: die Standardroute oder die Internetverbindung",
    "In den DNS-Einstellungen des Servers",
    "Im SSH-Dienst des Servers",
    "In den Dateirechten des Home-Ordners"
   ]
  },
  "f03": {
   "s": "Welcher Befehl stoppt den Webserver nginx ordnungsgemäß?"
  },
  "f04": {
   "s": "Welcher Befehl zeigt die letzten 3 Zeilen von `server.log`?"
  },
  "f05": {
   "s": "Welcher Befehl ersetzt jedes GET durch POST in `access.log` und ändert die Datei selbst?"
  },
  "f06": {
   "s": "Welches Platzhaltermuster passt auf `data1.csv` und `data2.csv`, aber nicht auf `report.txt`?"
  },
  "f07": {
   "s": "Was ist der Unterschied zwischen `>` und `>>`?",
   "o": [
    "`>` ersetzt den Dateiinhalt, `>>` hängt am Dateiende an",
    "`>` hängt am Dateiende an, `>>` ersetzt den Dateiinhalt",
    "`>` schreibt auf den Bildschirm, `>>` schreibt in eine Datei",
    "Es gibt keinen Unterschied"
   ]
  },
  "f08": {
   "s": "Welcher Befehl liest `/etc/shadow` als Administrator?"
  },
  "f09": {
   "s": "Welcher Befehl übergibt `file.txt` an die Gruppe ops und lässt den Eigentümer unverändert?"
  },
  "f10": {
   "s": "Was bedeutet der erste Buchstabe d in `drwxr-xr-x`?",
   "o": [
    "Das Objekt ist ein Verzeichnis",
    "Das Objekt ist gelöscht",
    "Das Objekt ist ein Gerätetreiber",
    "Das Objekt ist geschützt"
   ]
  },
  "f11": {
   "s": "Beim Ausführen von `./run.sh` erscheint Permission denied. Was ist die wahrscheinlichste Lösung?"
  },
  "f12": {
   "s": "Welcher Befehl gibt die Prozess-ID von nginx aus?"
  },
  "f13": {
   "s": "Welcher Befehl zeigt die letzten 5 Journalzeilen des ssh-Dienstes?"
  },
  "f14": {
   "s": "Die Lastdurchschnitte sind viel höher als die Anzahl der Prozessorkerne. Was sagt dir das?",
   "o": [
    "Arbeit wartet auf den Prozessor, die Maschine ist also überlastet",
    "Die Festplatte ist fast voll",
    "Das Netzwerk ist ausgefallen",
    "Der Server wurde gerade neu gestartet"
   ]
  },
  "f15": {
   "s": "Welcher Befehl zeigt, welches Element in `/var/log` den meisten Platz belegt?"
  },
  "f16": {
   "s": "Welcher Befehl erzeugt ein modernes SSH-Schlüsselpaar?"
  },
  "f17": {
   "s": "Welcher Befehl kopiert `report.txt` in den Home-Ordner von deploy auf web01?"
  },
  "f18": {
   "s": "Welche Zeile in `sshd_config` verbietet direkte Anmeldungen des Benutzers root?"
  },
  "f19": {
   "s": "Welcher Befehl installiert das Paket tree?"
  },
  "f20": {
   "s": "Was sagen dir die Ergebnisse von `nc -zv`?",
   "o": [
    "Connection refused bedeutet, dass nichts auf dem Port lauscht, ein Timeout deutet auf eine Firewall hin",
    "Connection refused bedeutet, dass eine Firewall den Port blockiert, ein Timeout bedeutet, dass nichts lauscht",
    "Beide Ergebnisse bedeuten, dass der Server ausgeschaltet ist",
    "Beide Ergebnisse bedeuten, dass der Port offen ist"
   ]
  },
  "f21": {
   "s": "Welcher Befehl zeigt jeden Hop auf dem Weg zu `8.8.8.8`?"
  },
  "f22": {
   "s": "Welcher Befehl fragt per DNS nach den Mailservern von example.com?"
  },
  "f23": {
   "s": "Du hast `/etc/netplan/01-net.yaml` bearbeitet. Welcher Befehl wendet die Änderung an?"
  },
  "f24": {
   "s": "Welche erste Zeile lässt ein Skript mit bash laufen?"
  },
  "f25": {
   "s": "Welche Variable enthält innerhalb eines Skripts das erste Argument?"
  },
  "f26": {
   "s": "Was bedeutet der Exit-Code 0 eines Befehls?",
   "o": [
    "Erfolg",
    "Fehlschlag",
    "Zugriff verweigert",
    "Befehl nicht gefunden"
   ]
  },
  "f27": {
   "s": "Welche Schleife ist korrekt geschrieben?"
  },
  "f28": {
   "s": "Welche Reihenfolge der Schichttests eignet sich am besten für den Start einer Fehlersuche?"
  },
  "f29": {
   "s": "Was ist der sicherste erste Schritt, bevor du `/etc/nginx/nginx.conf` bearbeitest?",
   "o": [
    "Die Datei in eine Sicherung kopieren",
    "Den Server neu starten",
    "Die alte Datei löschen",
    "Ihren Eigentümer auf nobody ändern"
   ]
  },
  "f30": {
   "s": "Ein Dienst läuft und lauscht, aber Besucher können keine Verbindung herstellen. Was vermutest du zuerst?",
   "o": [
    "Die Firewall",
    "Die Festplatte",
    "Die Uhr",
    "Das Tastaturlayout"
   ]
  }
 },
 "la": {
  "m01": {
   "s": "Quod mandatum directorium in quo nunc es imprimit?"
  },
  "m02": {
   "s": "Quid facit mandatum `echo hi > notes.txt`?",
   "o": [
    "Verbum hi in notes.txt servat et quod ibi erat reponit",
    "Hi in screeno imprimit et nihil aliud mutat",
    "Hi ad finem notes.txt addit et lineas veteres servat",
    "Notes.txt delet et hi imprimit"
   ]
  },
  "m03": {
   "s": "`8.8.8.8` pingare potes, sed `ping example.com` deficit. Quod est vitium verisimillimum?",
   "o": [
    "Resolutio nominum (DNS)",
    "Funis retis",
    "Porta praedefinita",
    "Servitium SSH"
   ]
  },
  "m04": {
   "s": "Quod mandatum trafficum TCP ad portam 443 per murum ignis transire sinit?"
  },
  "m05": {
   "s": "Quod mandatum solas lineas quae Failed continent in `/var/log/auth.log` ostendit?"
  },
  "m06": {
   "s": "Quod mandatum omnes tabulas CSV directorii praesentis in `~/archive` describit?"
  },
  "m07": {
   "s": "Quod mandatum lineas `server.log` quae ERROR continent numerat?"
  },
  "m08": {
   "s": "Quid facit signum canalis `|`?",
   "o": [
    "Exitum mandati sinistri in mandatum dextrum mittit",
    "Exitum mandati in tabula servat",
    "Duo mandata simul in duabus tabulis diversis exsequitur",
    "Secundum mandatum sistit cum primum deficit"
   ]
  },
  "m09": {
   "s": "Quid ostendit `sort names.txt | uniq -c | sort -rn`?",
   "o": [
    "Omne nomen diversum cum numero quotiens apparet, frequentissimum primum",
    "Nomina ordine alphabetico cum omnibus duplicatis tacite remotis",
    "Numerum linearum in names.txt",
    "Solum nomina quae semel tantum apparent"
   ]
  },
  "m10": {
   "s": "Quod mandatum omnes tabulas in .log desinentes sub `/var/log` invenit?"
  },
  "m11": {
   "s": "Quod mandatum nomen usoris tui cum ID usoris et gregibus ostendit?"
  },
  "m12": {
   "s": "Tabula `-rw-r-----` ostendit. Quis eam legere potest?",
   "o": [
    "Dominus et membra gregis tabulae",
    "Omnes in systemate",
    "Solus dominus",
    "Sola membra gregis tabulae"
   ]
  },
  "m13": {
   "s": "Quod mandatum `script.sh` pro domino suo exsecutabile facit?"
  },
  "m14": {
   "s": "Quas permissiones `chmod 640 file` ponit?",
   "o": [
    "Dominus legere et scribere, grex legere, ceteri nihil",
    "Dominus legere et scribere, grex legere et scribere, ceteri legere",
    "Dominus legere, grex legere et scribere, ceteri nihil",
    "Dominus plenus accessus, grex legere et exsequi, ceteri nihil"
   ]
  },
  "m15": {
   "s": "Quod mandatum usorem existentem dana gregi existenti support addit et alios greges eius servat?"
  },
  "m16": {
   "s": "Quod mandatum omnes processus systematis enumerat?"
  },
  "m17": {
   "s": "Quod mandatum ostendit quam pleni disci sint, magnitudinibus legibilibus?"
  },
  "m18": {
   "s": "Processus `kill 4321` normale neglegit. Quid deinde temptas?"
  },
  "m19": {
   "s": "Quod mandatum facit ut nginx in initio systematis sponte incipiat?"
  },
  "m20": {
   "s": "Quid facit linea crontab `0 2 * * * /usr/local/bin/backup.sh`?",
   "o": [
    "Scriptum omni die hora 02:00 exsequitur",
    "Scriptum omni duobus minutis exsequitur",
    "Scriptum omni duabus horis exsequitur",
    "Scriptum semel hora secunda post meridiem primo die mensis exsequitur"
   ]
  },
  "f01": {
   "s": "Quod mandatum portas TCP et UDP quae auscultant enumerat?"
  },
  "f02": {
   "s": "Pingare portam (gateway) succedit, sed pingare `8.8.8.8` deficit. Ubi est vitium verisimillimum?",
   "o": [
    "Ultra portam: via praedefinita vel nexus interretis",
    "In ordinationibus DNS servitoris",
    "In servitio SSH servitoris",
    "In permissionibus tabularum directorii domestici"
   ]
  },
  "f03": {
   "s": "Quod mandatum servitorem interretialem nginx recte sistit?"
  },
  "f04": {
   "s": "Quod mandatum tres ultimas lineas `server.log` ostendit?"
  },
  "f05": {
   "s": "Quod mandatum omne GET in POST mutat intra `access.log` et ipsam tabulam mutat?"
  },
  "f06": {
   "s": "Quod exemplar generale `data1.csv` et `data2.csv` comprehendit sed non `report.txt`?"
  },
  "f07": {
   "s": "Quid interest inter `>` et `>>`?",
   "o": [
    "`>` contenta tabulae reponit, `>>` ad finem tabulae addit",
    "`>` ad finem tabulae addit, `>>` contenta tabulae reponit",
    "`>` in screenum scribit, `>>` in tabulam scribit",
    "Nihil interest"
   ]
  },
  "f08": {
   "s": "Quod mandatum `/etc/shadow` ut administrator legit?"
  },
  "f09": {
   "s": "Quod mandatum gregi ops dominium `file.txt` dat et dominum eius non mutat?"
  },
  "f10": {
   "s": "Quid significat prima littera d in `drwxr-xr-x`?",
   "o": [
    "Res est directorium",
    "Res deleta est",
    "Res est exactor instrumenti",
    "Res protecta est"
   ]
  },
  "f11": {
   "s": "Cum `./run.sh` exsequeris, Permission denied apparet. Quae est emendatio verisimillima?"
  },
  "f12": {
   "s": "Quod mandatum ID processus nginx imprimit?"
  },
  "f13": {
   "s": "Quod mandatum quinque ultimas lineas diarii servitii ssh ostendit?"
  },
  "f14": {
   "s": "Onus medium multo maius est quam numerus nucleorum processoris. Quid tibi dicit?",
   "o": [
    "Opus processorem exspectat, itaque machina oneratur",
    "Discus paene plenus est",
    "Rete cecidit",
    "Servitor modo reinitiatus est"
   ]
  },
  "f15": {
   "s": "Quod mandatum ostendit quae res intra `/var/log` plurimum spatii occupet?"
  },
  "f16": {
   "s": "Quod mandatum par clavium SSH modernum creat?"
  },
  "f17": {
   "s": "Quod mandatum `report.txt` in directorium domesticum deploy in web01 describit?"
  },
  "f18": {
   "s": "Quae linea in `sshd_config` ingressus directos usoris root vetat?"
  },
  "f19": {
   "s": "Quod mandatum fasciculum tree installat?"
  },
  "f20": {
   "s": "Quid tibi dicunt eventus `nc -zv`?",
   "o": [
    "Connection refused significat nihil in porta auscultare, temporis exitus murum ignis indicat",
    "Connection refused significat murum ignis portam claudere, temporis exitus significat nihil auscultare",
    "Ambo eventus significant servitorem exstinctum esse",
    "Ambo eventus significant portam apertam esse"
   ]
  },
  "f21": {
   "s": "Quod mandatum omnem saltum in via ad `8.8.8.8` ostendit?"
  },
  "f22": {
   "s": "Quod mandatum DNS de servitoribus epistularum example.com rogat?"
  },
  "f23": {
   "s": "`/etc/netplan/01-net.yaml` mutavisti. Quod mandatum mutationem applicat?"
  },
  "f24": {
   "s": "Quae prima linea facit ut scriptum cum bash currat?"
  },
  "f25": {
   "s": "Intra scriptum, quae variabilis primum argumentum tenet?"
  },
  "f26": {
   "s": "Quid significat codex exitus 0 mandati?",
   "o": [
    "Successus",
    "Defectus",
    "Permissio negata",
    "Mandatum non inventum"
   ]
  },
  "f27": {
   "s": "Quis ambitus recte scriptus est?"
  },
  "f28": {
   "s": "Quis ordo probationum stratorum optimus est ad inquisitionem errorum incipiendam?"
  },
  "f29": {
   "s": "Quis est primus gradus tutissimus antequam `/etc/nginx/nginx.conf` mutas?",
   "o": [
    "Tabulam in copiam subsidiariam describere",
    "Servitorem reincipere",
    "Tabulam veterem delere",
    "Dominum eius in nobody mutare"
   ]
  },
  "f30": {
   "s": "Servitium currit et auscultat, sed visitatores coniungi non possunt. Quid primum suspicaris?",
   "o": [
    "Murum ignis",
    "Discum durum",
    "Horologium",
    "Dispositionem clavium"
   ]
  }
 },
 "th": {
  "m01": {
   "s": "คำสั่งใดแสดงโฟลเดอร์ที่คุณอยู่ตอนนี้"
  },
  "m02": {
   "s": "คำสั่ง `echo hi > notes.txt` ทำอะไร",
   "o": [
    "บันทึกคำว่า hi ลงใน notes.txt และแทนที่สิ่งที่มีอยู่",
    "แสดง hi บนหน้าจอและไม่เปลี่ยนอย่างอื่น",
    "ต่อ hi ท้าย notes.txt และเก็บบรรทัดเดิมไว้",
    "ลบ notes.txt แล้วแสดง hi"
   ]
  },
  "m03": {
   "s": "คุณ ping `8.8.8.8` ได้ แต่ `ping example.com` ล้มเหลว ปัญหาที่น่าจะเป็นที่สุดคืออะไร",
   "o": [
    "การแปลงชื่อ (DNS)",
    "สายเครือข่าย",
    "เกตเวย์เริ่มต้น",
    "บริการ SSH"
   ]
  },
  "m04": {
   "s": "คำสั่งใดให้ทราฟฟิก TCP ไปยังพอร์ต 443 ผ่านไฟร์วอลล์ได้"
  },
  "m05": {
   "s": "คำสั่งใดแสดงเฉพาะบรรทัดที่มีคำว่า Failed ใน `/var/log/auth.log`"
  },
  "m06": {
   "s": "คำสั่งใดคัดลอกไฟล์ CSV ทุกไฟล์ในโฟลเดอร์ปัจจุบันไปยัง `~/archive`"
  },
  "m07": {
   "s": "คำสั่งใดนับบรรทัดของ `server.log` ที่มีคำว่า ERROR"
  },
  "m08": {
   "s": "อักขระไปป์ `|` ทำอะไร",
   "o": [
    "ส่งผลลัพธ์ของคำสั่งทางซ้ายเข้าไปยังคำสั่งทางขวา",
    "บันทึกผลลัพธ์ของคำสั่งลงในไฟล์",
    "รันสองคำสั่งพร้อมกันกับสองไฟล์ที่ต่างกัน",
    "หยุดคำสั่งที่สองเมื่อคำสั่งแรกล้มเหลว"
   ]
  },
  "m09": {
   "s": "`sort names.txt | uniq -c | sort -rn` แสดงอะไร",
   "o": [
    "ชื่อที่ต่างกันแต่ละชื่อพร้อมจำนวนครั้งที่ปรากฏ โดยชื่อที่พบบ่อยที่สุดมาก่อน",
    "ชื่อเรียงตามตัวอักษรโดยลบรายการซ้ำทั้งหมดอย่างเงียบๆ",
    "จำนวนบรรทัดใน names.txt",
    "เฉพาะชื่อที่ปรากฏเพียงครั้งเดียว"
   ]
  },
  "m10": {
   "s": "คำสั่งใดค้นหาไฟล์ทั้งหมดที่ลงท้ายด้วย .log ภายใต้ `/var/log`"
  },
  "m11": {
   "s": "คำสั่งใดแสดงชื่อผู้ใช้ของคุณพร้อมรหัสผู้ใช้และกลุ่ม"
  },
  "m12": {
   "s": "ไฟล์แสดง `-rw-r-----` ใครอ่านได้",
   "o": [
    "เจ้าของและสมาชิกของกลุ่มของไฟล์",
    "ทุกคนในระบบ",
    "เฉพาะเจ้าของ",
    "เฉพาะสมาชิกของกลุ่มของไฟล์"
   ]
  },
  "m13": {
   "s": "คำสั่งใดทำให้ `script.sh` รันได้สำหรับเจ้าของ"
  },
  "m14": {
   "s": "`chmod 640 file` ตั้งสิทธิ์อะไร",
   "o": [
    "เจ้าของอ่านและเขียน กลุ่มอ่าน คนอื่นไม่ได้อะไร",
    "เจ้าของอ่านและเขียน กลุ่มอ่านและเขียน คนอื่นอ่าน",
    "เจ้าของอ่าน กลุ่มอ่านและเขียน คนอื่นไม่ได้อะไร",
    "เจ้าของเข้าถึงเต็ม กลุ่มอ่านและรัน คนอื่นไม่ได้อะไร"
   ]
  },
  "m15": {
   "s": "คำสั่งใดเพิ่มผู้ใช้ dana ที่มีอยู่แล้วเข้ากลุ่ม support ที่มีอยู่แล้ว โดยคงกลุ่มอื่นของเธอไว้"
  },
  "m16": {
   "s": "คำสั่งใดแสดงโพรเซสทั้งหมดในระบบ"
  },
  "m17": {
   "s": "คำสั่งใดแสดงว่าดิสก์เต็มแค่ไหน ในขนาดที่อ่านง่าย"
  },
  "m18": {
   "s": "โพรเซสไม่สนใจ `kill 4321` ปกติ คุณจะลองอะไรต่อไป"
  },
  "m19": {
   "s": "คำสั่งใดทำให้ nginx เริ่มทำงานเองตอนบูต"
  },
  "m20": {
   "s": "บรรทัด crontab `0 2 * * * /usr/local/bin/backup.sh` ทำอะไร",
   "o": [
    "รันสคริปต์ทุกวันเวลา 02:00",
    "รันสคริปต์ทุก 2 นาที",
    "รันสคริปต์ทุก 2 ชั่วโมง",
    "รันสคริปต์หนึ่งครั้งเวลา 14:00 ในวันที่หนึ่งของเดือน"
   ]
  },
  "f01": {
   "s": "คำสั่งใดแสดงรายการพอร์ต TCP และ UDP ที่กำลังรับฟัง"
  },
  "f02": {
   "s": "ping เกตเวย์ได้ แต่ ping `8.8.8.8` ล้มเหลว ความผิดพลาดน่าจะอยู่ที่ไหน",
   "o": [
    "เลยเกตเวย์ไป: เส้นทางเริ่มต้นหรือการเชื่อมต่ออินเทอร์เน็ต",
    "ในการตั้งค่า DNS ของเซิร์ฟเวอร์",
    "ในบริการ SSH ของเซิร์ฟเวอร์",
    "ในสิทธิ์ไฟล์ของโฮมโฟลเดอร์"
   ]
  },
  "f03": {
   "s": "คำสั่งใดหยุดเว็บเซิร์ฟเวอร์ nginx อย่างถูกต้อง"
  },
  "f04": {
   "s": "คำสั่งใดแสดง 3 บรรทัดสุดท้ายของ `server.log`"
  },
  "f05": {
   "s": "คำสั่งใดแทนที่ GET ทุกคำด้วย POST ใน `access.log` และเปลี่ยนไฟล์นั้นเอง"
  },
  "f06": {
   "s": "รูปแบบไวลด์การ์ดใดตรงกับ `data1.csv` และ `data2.csv` แต่ไม่ตรงกับ `report.txt`"
  },
  "f07": {
   "s": "`>` และ `>>` ต่างกันอย่างไร",
   "o": [
    "`>` แทนที่เนื้อหาของไฟล์ `>>` ต่อท้ายไฟล์",
    "`>` ต่อท้ายไฟล์ `>>` แทนที่เนื้อหาของไฟล์",
    "`>` เขียนลงหน้าจอ `>>` เขียนลงไฟล์",
    "ไม่ต่างกัน"
   ]
  },
  "f08": {
   "s": "คำสั่งใดอ่าน `/etc/shadow` ในฐานะผู้ดูแลระบบ"
  },
  "f09": {
   "s": "คำสั่งใดมอบความเป็นเจ้าของ `file.txt` ให้กลุ่ม ops โดยไม่เปลี่ยนเจ้าของ"
  },
  "f10": {
   "s": "ตัวอักษรแรก d ใน `drwxr-xr-x` หมายความว่าอะไร",
   "o": [
    "รายการนั้นเป็นไดเรกทอรี",
    "รายการนั้นถูกลบแล้ว",
    "รายการนั้นเป็นไดรเวอร์อุปกรณ์",
    "รายการนั้นได้รับการป้องกัน"
   ]
  },
  "f11": {
   "s": "เมื่อรัน `./run.sh` แล้วขึ้น Permission denied วิธีแก้ที่น่าจะเป็นที่สุดคืออะไร"
  },
  "f12": {
   "s": "คำสั่งใดแสดงรหัสโพรเซสของ nginx"
  },
  "f13": {
   "s": "คำสั่งใดแสดง 5 บรรทัดสุดท้ายของเจอร์นัลของบริการ ssh"
  },
  "f14": {
   "s": "ค่าเฉลี่ยโหลดสูงกว่าจำนวนคอร์ของโปรเซสเซอร์มาก มันบอกอะไรคุณ",
   "o": [
    "งานกำลังรอโปรเซสเซอร์ เครื่องจึงทำงานเกินกำลัง",
    "ดิสก์เกือบเต็ม",
    "เครือข่ายล่ม",
    "เซิร์ฟเวอร์เพิ่งรีบูต"
   ]
  },
  "f15": {
   "s": "คำสั่งใดแสดงว่ารายการใดใน `/var/log` ใช้พื้นที่มากที่สุด"
  },
  "f16": {
   "s": "คำสั่งใดสร้างคู่กุญแจ SSH แบบสมัยใหม่"
  },
  "f17": {
   "s": "คำสั่งใดคัดลอก `report.txt` ไปยังโฮมโฟลเดอร์ของ deploy บน web01"
  },
  "f18": {
   "s": "บรรทัดใดใน `sshd_config` ห้ามการล็อกอินโดยตรงของผู้ใช้ root"
  },
  "f19": {
   "s": "คำสั่งใดติดตั้งแพ็กเกจ tree"
  },
  "f20": {
   "s": "ผลลัพธ์ของ `nc -zv` บอกอะไรคุณ",
   "o": [
    "Connection refused หมายถึงไม่มีอะไรรับฟังที่พอร์ต ส่วนหมดเวลาชี้ว่าเป็นไฟร์วอลล์",
    "Connection refused หมายถึงไฟร์วอลล์บล็อกพอร์ต ส่วนหมดเวลาหมายถึงไม่มีอะไรรับฟัง",
    "ทั้งสองผลหมายความว่าเซิร์ฟเวอร์ปิดอยู่",
    "ทั้งสองผลหมายความว่าพอร์ตเปิดอยู่"
   ]
  },
  "f21": {
   "s": "คำสั่งใดแสดงทุกฮอปบนเส้นทางไปยัง `8.8.8.8`"
  },
  "f22": {
   "s": "คำสั่งใดถาม DNS หาเมลเซิร์ฟเวอร์ของ example.com"
  },
  "f23": {
   "s": "คุณแก้ไข `/etc/netplan/01-net.yaml` แล้ว คำสั่งใดใช้การเปลี่ยนแปลง"
  },
  "f24": {
   "s": "บรรทัดแรกใดทำให้สคริปต์รันด้วย bash"
  },
  "f25": {
   "s": "ภายในสคริปต์ ตัวแปรใดเก็บอาร์กิวเมนต์ตัวแรก"
  },
  "f26": {
   "s": "รหัสออก 0 ของคำสั่งหมายความว่าอะไร",
   "o": [
    "สำเร็จ",
    "ล้มเหลว",
    "ไม่มีสิทธิ์",
    "ไม่พบคำสั่ง"
   ]
  },
  "f27": {
   "s": "ลูปใดเขียนถูกต้อง"
  },
  "f28": {
   "s": "ลำดับการทดสอบแบบแบ่งชั้นแบบใดเหมาะที่สุดสำหรับเริ่มการแก้ปัญหา"
  },
  "f29": {
   "s": "ขั้นตอนแรกที่ปลอดภัยที่สุดก่อนแก้ไข `/etc/nginx/nginx.conf` คืออะไร",
   "o": [
    "คัดลอกไฟล์ไปเป็นข้อมูลสำรอง",
    "รีสตาร์ตเซิร์ฟเวอร์",
    "ลบไฟล์เก่า",
    "เปลี่ยนเจ้าของเป็น nobody"
   ]
  },
  "f30": {
   "s": "บริการทำงานและรับฟังอยู่ แต่ผู้เข้าชมเชื่อมต่อไม่ได้ คุณสงสัยอะไรเป็นอย่างแรก",
   "o": [
    "ไฟร์วอลล์",
    "ฮาร์ดดิสก์",
    "นาฬิกา",
    "รูปแบบแป้นพิมพ์"
   ]
  }
 },
 "ja": {
  "m01": {
   "s": "いま自分がいるフォルダーを表示するコマンドはどれですか。"
  },
  "m02": {
   "s": "コマンド `echo hi > notes.txt` は何をしますか。",
   "o": [
    "hi という単語を notes.txt に保存し、元の内容を置き換える",
    "画面に hi を表示するだけで、ほかは何も変えない",
    "hi を notes.txt の末尾に追加し、元の行を残す",
    "notes.txt を削除して hi を表示する"
   ]
  },
  "m03": {
   "s": "`8.8.8.8` には ping が通りますが、`ping example.com` は失敗します。最も可能性が高い問題はどれですか。",
   "o": [
    "名前解決（DNS）",
    "ネットワークケーブル",
    "デフォルトゲートウェイ",
    "SSH サービス"
   ]
  },
  "m04": {
   "s": "TCP のポート 443 への通信をファイアウォールで通すコマンドはどれですか。"
  },
  "m05": {
   "s": "`/var/log/auth.log` のうち Failed を含む行だけを表示するコマンドはどれですか。"
  },
  "m06": {
   "s": "現在のフォルダーのすべての CSV ファイルを `~/archive` にコピーするコマンドはどれですか。"
  },
  "m07": {
   "s": "`server.log` のうち ERROR を含む行の数を数えるコマンドはどれですか。"
  },
  "m08": {
   "s": "パイプ文字 `|` は何をしますか。",
   "o": [
    "左のコマンドの出力を右のコマンドに渡す",
    "コマンドの出力をファイルに保存する",
    "2 つのコマンドを 2 つの別のファイルに同時に実行する",
    "最初のコマンドが失敗したときに 2 つ目のコマンドを止める"
   ]
  },
  "m09": {
   "s": "`sort names.txt | uniq -c | sort -rn` は何を表示しますか。",
   "o": [
    "異なる名前それぞれと、その出現回数を、多い順に表示する",
    "重複をすべて黙って取り除いた、アルファベット順の名前",
    "names.txt の行数",
    "ちょうど 1 回だけ出てくる名前だけ"
   ]
  },
  "m10": {
   "s": "`/var/log` の下にある .log で終わるファイルをすべて見つけるコマンドはどれですか。"
  },
  "m11": {
   "s": "ユーザー名とユーザー ID、所属グループを表示するコマンドはどれですか。"
  },
  "m12": {
   "s": "ファイルに `-rw-r-----` と表示されています。誰が読めますか。",
   "o": [
    "所有者と、ファイルのグループのメンバー",
    "システム上の全員",
    "所有者だけ",
    "ファイルのグループのメンバーだけ"
   ]
  },
  "m13": {
   "s": "`script.sh` を所有者が実行できるようにするコマンドはどれですか。"
  },
  "m14": {
   "s": "`chmod 640 file` はどんな権限を設定しますか。",
   "o": [
    "所有者は読み書き、グループは読み取り、その他は何もできない",
    "所有者は読み書き、グループも読み書き、その他は読み取り",
    "所有者は読み取り、グループは読み書き、その他は何もできない",
    "所有者はすべて可能、グループは読み取りと実行、その他は何もできない"
   ]
  },
  "m15": {
   "s": "既存のユーザー dana を既存のグループ support に追加し、ほかのグループはそのままにするコマンドはどれですか。"
  },
  "m16": {
   "s": "システム上のすべてのプロセスを一覧表示するコマンドはどれですか。"
  },
  "m17": {
   "s": "ディスクがどれだけ埋まっているかを読みやすいサイズで表示するコマンドはどれですか。"
  },
  "m18": {
   "s": "通常の `kill 4321` をプロセスが無視します。次に何を試しますか。"
  },
  "m19": {
   "s": "nginx をブート時に自動で起動させるコマンドはどれですか。"
  },
  "m20": {
   "s": "crontab の行 `0 2 * * * /usr/local/bin/backup.sh` は何をしますか。",
   "o": [
    "スクリプトを毎日 02:00 に実行する",
    "スクリプトを 2 分ごとに実行する",
    "スクリプトを 2 時間ごとに実行する",
    "スクリプトを月の最初の日の午後 2 時に 1 回だけ実行する"
   ]
  },
  "f01": {
   "s": "待ち受けている TCP と UDP のポートを一覧表示するコマンドはどれですか。"
  },
  "f02": {
   "s": "ゲートウェイへの ping は通りますが、`8.8.8.8` への ping は失敗します。最も可能性が高い故障箇所はどこですか。",
   "o": [
    "ゲートウェイの先：デフォルトルートかインターネット接続",
    "サーバーの DNS 設定",
    "サーバーの SSH サービス",
    "ホームフォルダーのファイル権限"
   ]
  },
  "f03": {
   "s": "ウェブサーバー nginx を正しく停止するコマンドはどれですか。"
  },
  "f04": {
   "s": "`server.log` の最後の 3 行を表示するコマンドはどれですか。"
  },
  "f05": {
   "s": "`access.log` の中の GET をすべて POST に置き換え、ファイル自体を変更するコマンドはどれですか。"
  },
  "f06": {
   "s": "`data1.csv` と `data2.csv` に一致し、`report.txt` には一致しないワイルドカードはどれですか。"
  },
  "f07": {
   "s": "`>` と `>>` の違いは何ですか。",
   "o": [
    "`>` はファイルの内容を置き換え、`>>` はファイルの末尾に追加する",
    "`>` はファイルの末尾に追加し、`>>` はファイルの内容を置き換える",
    "`>` は画面に書き、`>>` はファイルに書く",
    "違いはない"
   ]
  },
  "f08": {
   "s": "管理者として `/etc/shadow` を読むコマンドはどれですか。"
  },
  "f09": {
   "s": "`file.txt` の所有グループを ops にし、所有者は変えないコマンドはどれですか。"
  },
  "f10": {
   "s": "`drwxr-xr-x` の最初の文字 d は何を意味しますか。",
   "o": [
    "その項目はディレクトリである",
    "その項目は削除済みである",
    "その項目はデバイスドライバーである",
    "その項目は保護されている"
   ]
  },
  "f11": {
   "s": "`./run.sh` を実行すると Permission denied と表示されます。最も可能性が高い対処はどれですか。"
  },
  "f12": {
   "s": "nginx のプロセス ID を表示するコマンドはどれですか。"
  },
  "f13": {
   "s": "ssh サービスのジャーナルの最後の 5 行を表示するコマンドはどれですか。"
  },
  "f14": {
   "s": "ロードアベレージがプロセッサーのコア数よりはるかに高い場合、何が分かりますか。",
   "o": [
    "処理がプロセッサーを待っており、マシンが過負荷になっている",
    "ディスクがほぼ満杯である",
    "ネットワークが落ちている",
    "サーバーが再起動したばかりである"
   ]
  },
  "f15": {
   "s": "`/var/log` の中でどの項目が最も容量を使っているかを表示するコマンドはどれですか。"
  },
  "f16": {
   "s": "新しい形式の SSH 鍵ペアを作るコマンドはどれですか。"
  },
  "f17": {
   "s": "`report.txt` を web01 の deploy のホームフォルダーにコピーするコマンドはどれですか。"
  },
  "f18": {
   "s": "`sshd_config` の中で root ユーザーの直接ログインを禁止する行はどれですか。"
  },
  "f19": {
   "s": "パッケージ tree をインストールするコマンドはどれですか。"
  },
  "f20": {
   "s": "`nc -zv` の結果から何が分かりますか。",
   "o": [
    "Connection refused はポートで何も待ち受けていないことを意味し、タイムアウトはファイアウォールを示唆する",
    "Connection refused はファイアウォールがポートをブロックしていることを意味し、タイムアウトは何も待ち受けていないことを意味する",
    "どちらの結果もサーバーの電源が切れていることを意味する",
    "どちらの結果もポートが開いていることを意味する"
   ]
  },
  "f21": {
   "s": "`8.8.8.8` までの経路上の各ホップを表示するコマンドはどれですか。"
  },
  "f22": {
   "s": "example.com のメールサーバーを DNS に問い合わせるコマンドはどれですか。"
  },
  "f23": {
   "s": "`/etc/netplan/01-net.yaml` を編集しました。変更を反映するコマンドはどれですか。"
  },
  "f24": {
   "s": "スクリプトを bash で実行させる最初の行はどれですか。"
  },
  "f25": {
   "s": "スクリプトの中で、最初の引数を保持する変数はどれですか。"
  },
  "f26": {
   "s": "コマンドの終了コード 0 は何を意味しますか。",
   "o": [
    "成功",
    "失敗",
    "権限がない",
    "コマンドが見つからない"
   ]
  },
  "f27": {
   "s": "正しく書かれたループはどれですか。"
  },
  "f28": {
   "s": "トラブルシューティングを始めるのに最適な、階層テストの順序はどれですか。"
  },
  "f29": {
   "s": "`/etc/nginx/nginx.conf` を編集する前の最も安全な最初の手順は何ですか。",
   "o": [
    "ファイルをバックアップにコピーする",
    "サーバーを再起動する",
    "古いファイルを削除する",
    "所有者を nobody に変更する"
   ]
  },
  "f30": {
   "s": "サービスは動作して待ち受けていますが、訪問者が接続できません。まず何を疑いますか。",
   "o": [
    "ファイアウォール",
    "ハードディスク",
    "時計",
    "キーボードの配列"
   ]
  }
 },
 "zh": {
  "m01": {
   "s": "哪条命令会显示你当前所在的文件夹？"
  },
  "m02": {
   "s": "命令 `echo hi > notes.txt` 会做什么？",
   "o": [
    "把单词 hi 保存到 notes.txt，并替换原有内容",
    "只在屏幕上显示 hi，不改变其他任何东西",
    "把 hi 追加到 notes.txt 末尾，并保留旧行",
    "删除 notes.txt 并显示 hi"
   ]
  },
  "m03": {
   "s": "你可以 ping 通 `8.8.8.8`，但 `ping example.com` 失败。最可能的问题是什么？",
   "o": [
    "名称解析（DNS）",
    "网线",
    "默认网关",
    "SSH 服务"
   ]
  },
  "m04": {
   "s": "哪条命令让发往端口 443 的 TCP 流量通过防火墙？"
  },
  "m05": {
   "s": "哪条命令只显示 `/var/log/auth.log` 中包含 Failed 的行？"
  },
  "m06": {
   "s": "哪条命令把当前文件夹中的所有 CSV 文件复制到 `~/archive`？"
  },
  "m07": {
   "s": "哪条命令统计 `server.log` 中包含 ERROR 的行数？"
  },
  "m08": {
   "s": "管道符 `|` 的作用是什么？",
   "o": [
    "把左边命令的输出送给右边的命令",
    "把命令的输出保存到文件中",
    "同时对两个不同的文件运行两个命令",
    "当第一个命令失败时停止第二个命令"
   ]
  },
  "m09": {
   "s": "`sort names.txt | uniq -c | sort -rn` 会显示什么？",
   "o": [
    "每个不同的名字及其出现次数，出现最多的排在最前",
    "按字母顺序排列的名字，并默默去掉所有重复项",
    "names.txt 的行数",
    "只出现一次的名字"
   ]
  },
  "m10": {
   "s": "哪条命令能找出 `/var/log` 下所有以 .log 结尾的文件？"
  },
  "m11": {
   "s": "哪条命令显示你的用户名以及用户 ID 和所属组？"
  },
  "m12": {
   "s": "一个文件显示为 `-rw-r-----`。谁可以读取它？",
   "o": [
    "所有者和文件所属组的成员",
    "系统上的所有人",
    "只有所有者",
    "只有文件所属组的成员"
   ]
  },
  "m13": {
   "s": "哪条命令让 `script.sh` 对其所有者可执行？"
  },
  "m14": {
   "s": "`chmod 640 file` 设置了什么权限？",
   "o": [
    "所有者可读写，组可读，其他人无权限",
    "所有者可读写，组可读写，其他人可读",
    "所有者可读，组可读写，其他人无权限",
    "所有者完全访问，组可读和执行，其他人无权限"
   ]
  },
  "m15": {
   "s": "哪条命令把已有用户 dana 加入已有的组 support，并保留她的其他组？"
  },
  "m16": {
   "s": "哪条命令列出系统上的所有进程？"
  },
  "m17": {
   "s": "哪条命令以易读的大小显示磁盘的占用情况？"
  },
  "m18": {
   "s": "一个进程无视普通的 `kill 4321`。接下来你会尝试什么？"
  },
  "m19": {
   "s": "哪条命令让 nginx 在开机时自动启动？"
  },
  "m20": {
   "s": "crontab 行 `0 2 * * * /usr/local/bin/backup.sh` 会做什么？",
   "o": [
    "每天 02:00 运行脚本",
    "每 2 分钟运行一次脚本",
    "每 2 小时运行一次脚本",
    "在每月第一天的下午 2 点运行一次脚本"
   ]
  },
  "f01": {
   "s": "哪条命令列出正在监听的 TCP 和 UDP 端口？"
  },
  "f02": {
   "s": "ping 网关成功，但 ping `8.8.8.8` 失败。故障最可能出在哪里？",
   "o": [
    "网关之外：默认路由或互联网连接",
    "服务器的 DNS 设置",
    "服务器的 SSH 服务",
    "主目录的文件权限"
   ]
  },
  "f03": {
   "s": "哪条命令能正确地停止网页服务器 nginx？"
  },
  "f04": {
   "s": "哪条命令显示 `server.log` 的最后 3 行？"
  },
  "f05": {
   "s": "哪条命令把 `access.log` 中的每个 GET 替换为 POST，并修改文件本身？"
  },
  "f06": {
   "s": "哪个通配符模式匹配 `data1.csv` 和 `data2.csv`，但不匹配 `report.txt`？"
  },
  "f07": {
   "s": "`>` 和 `>>` 有什么区别？",
   "o": [
    "`>` 替换文件内容，`>>` 追加到文件末尾",
    "`>` 追加到文件末尾，`>>` 替换文件内容",
    "`>` 写到屏幕上，`>>` 写到文件里",
    "没有区别"
   ]
  },
  "f08": {
   "s": "哪条命令以管理员身份读取 `/etc/shadow`？"
  },
  "f09": {
   "s": "哪条命令把 `file.txt` 的所属组改为 ops，并保持所有者不变？"
  },
  "f10": {
   "s": "`drwxr-xr-x` 中第一个字母 d 是什么意思？",
   "o": [
    "该项是一个目录",
    "该项已被删除",
    "该项是一个设备驱动",
    "该项受到保护"
   ]
  },
  "f11": {
   "s": "运行 `./run.sh` 时提示 Permission denied。最可能的修复方法是什么？"
  },
  "f12": {
   "s": "哪条命令打印 nginx 的进程 ID？"
  },
  "f13": {
   "s": "哪条命令显示 ssh 服务最后 5 行日志？"
  },
  "f14": {
   "s": "平均负载远高于处理器核心数。这说明了什么？",
   "o": [
    "任务在等待处理器，所以机器过载了",
    "磁盘快满了",
    "网络中断了",
    "服务器刚刚重启过"
   ]
  },
  "f15": {
   "s": "哪条命令显示 `/var/log` 中哪一项占用空间最多？"
  },
  "f16": {
   "s": "哪条命令创建现代的 SSH 密钥对？"
  },
  "f17": {
   "s": "哪条命令把 `report.txt` 复制到 web01 上 deploy 的主目录？"
  },
  "f18": {
   "s": "`sshd_config` 中的哪一行禁止 root 用户直接登录？"
  },
  "f19": {
   "s": "哪条命令安装软件包 tree？"
  },
  "f20": {
   "s": "`nc -zv` 的结果告诉你什么？",
   "o": [
    "Connection refused 表示端口上没有任何服务在监听，超时则指向防火墙",
    "Connection refused 表示防火墙封锁了端口，超时表示没有任何服务在监听",
    "两种结果都表示服务器已关机",
    "两种结果都表示端口是开放的"
   ]
  },
  "f21": {
   "s": "哪条命令显示到 `8.8.8.8` 路径上的每一跳？"
  },
  "f22": {
   "s": "哪条命令向 DNS 查询 example.com 的邮件服务器？"
  },
  "f23": {
   "s": "你编辑了 `/etc/netplan/01-net.yaml`。哪条命令使更改生效？"
  },
  "f24": {
   "s": "哪一行作为第一行能让脚本用 bash 运行？"
  },
  "f25": {
   "s": "在脚本中，哪个变量保存第一个参数？"
  },
  "f26": {
   "s": "命令的退出码 0 表示什么？",
   "o": [
    "成功",
    "失败",
    "权限被拒绝",
    "找不到命令"
   ]
  },
  "f27": {
   "s": "哪个循环写得正确？"
  },
  "f28": {
   "s": "开始一次故障排查时，哪种分层测试的顺序最好？"
  },
  "f29": {
   "s": "编辑 `/etc/nginx/nginx.conf` 之前，最安全的第一步是什么？",
   "o": [
    "把文件复制成备份",
    "重启服务器",
    "删除旧文件",
    "把它的所有者改为 nobody"
   ]
  },
  "f30": {
   "s": "服务正在运行并且在监听，但访客无法连接。你首先怀疑什么？",
   "o": [
    "防火墙",
    "硬盘",
    "时钟",
    "键盘布局"
   ]
  }
 }
};
