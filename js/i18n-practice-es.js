/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Practice scenario translations (es). Same order and structure as practice.js: t = title, b = story, s = stage texts, h = three hints per stage.
// Back-ticked commands are never translated.
export const ES = {
  "pr-lost-found": {
    t: "Perdido y encontrado",
    b: "Priya, de finanzas, guardó las notas del presupuesto en algún lugar de tu carpeta `documents` la semana pasada, y la reunión empieza en cinco minutos. No recuerda la carpeta, solo el nombre del archivo: `budget-notes.txt`. Encuentra el archivo, léelo y guarda una copia donde puedas acceder a ella rápidamente.",
    s: [
      "Busca en `~/documents` el archivo `budget-notes.txt`.",
      "Lee el archivo en la pantalla.",
      "Copia el archivo en `~/archive`. El original debe quedarse donde está."
    ],
    h: [
      [
        "No hace falta abrir las carpetas una por una. Linux puede buscar por ti en todo un árbol de carpetas.",
        "El comando `find` recibe una carpeta de inicio y `-name` seguido del nombre del archivo.",
        "`find ~/documents -name budget-notes.txt`"
      ],
      [
        "Mostrar un archivo de texto en la pantalla es una de las tareas más sencillas de la shell.",
        "Usa `cat` seguido de la ruta completa que te mostró la búsqueda.",
        "`cat ~/documents/2026/q3/budget-notes.txt`"
      ],
      [
        "Quieres una segunda copia, no llevarte el original a otro sitio.",
        "`cp` necesita un origen y un destino: `cp SOURCE DESTINATION`.",
        "`cp ~/documents/2026/q3/budget-notes.txt ~/archive/`"
      ]
    ]
  },
  "pr-script-wont-run": {
    t: "El script que no se ejecuta",
    b: "Marcus escribió el script `~/scripts/report.sh` para mostrar las cifras semanales, pero la shell se niega a ejecutarlo. Además, guarda un archivo con contraseñas en la misma carpeta, y todos los usuarios de la máquina pueden leerlo. Arregla los dos problemas.",
    s: [
      "Intenta ejecutar `~/scripts/report.sh` y lee el mensaje de error.",
      "Haz que el script sea ejecutable para su propietario y vuelve a ejecutarlo. Debe mostrar el informe.",
      "Haz privado `~/scripts/credentials.txt`: solo el propietario puede leerlo y escribirlo (modo 600)."
    ],
    h: [
      [
        "Empieza reproduciendo el problema y leyendo exactamente lo que dice el sistema.",
        "Un script se inicia escribiendo su ruta. Usa la ruta completa, o entra en la carpeta y usa `./`.",
        "`~/scripts/report.sh`"
      ],
      [
        "El error significa que el archivo todavía no está marcado como programa.",
        "`chmod` cambia los permisos, y `u+x` añade el permiso de ejecución para el propietario. Después vuelve a ejecutar el script.",
        "`chmod u+x ~/scripts/report.sh` y después `~/scripts/report.sh`"
      ],
      [
        "Un archivo de contraseñas no debería poder leerlo otra gente.",
        "Los modos numéricos usan tres dígitos: propietario, grupo y otros. Leer vale 4 y escribir vale 2.",
        "`chmod 600 ~/scripts/credentials.txt`"
      ]
    ]
  },
  "pr-sleeping-web": {
    t: "El servidor web dormido",
    b: "El sitio web de la tienda no está disponible desde el reinicio de mantenimiento de anoche. Nadie sabe si el servidor web falló o si simplemente nunca se volvió a iniciar. Recupera el sitio y asegúrate de que también vuelva a funcionar después del próximo reinicio.",
    s: [
      "Comprueba el estado del servidor web (nginx).",
      "Inicia nginx.",
      "Haz que nginx se inicie automáticamente al arrancar.",
      "Demuestra que el sitio responde: descárgalo con `curl`."
    ],
    h: [
      [
        "Antes de cambiar nada, pregunta al sistema en qué estado está el servicio.",
        "Los servicios se inspeccionan con `systemctl status NAME`. Lee la línea que empieza por Active.",
        "`systemctl status nginx`"
      ],
      [
        "El servicio está detenido, así que hay que iniciarlo.",
        "`systemctl start NAME` cambia el estado de ejecución. Cambiar servicios requiere `sudo`.",
        "`sudo systemctl start nginx`"
      ],
      [
        "Funcionar ahora mismo y funcionar después de un reinicio son dos ajustes distintos.",
        "`systemctl enable NAME` activa el inicio al arrancar.",
        "`sudo systemctl enable nginx`"
      ],
      [
        "Un arreglo solo es un arreglo cuando lo has probado desde el lado del visitante.",
        "`curl` descarga una página web. El servidor es esta misma máquina, así que el nombre del host es `localhost`.",
        "`curl localhost`"
      ]
    ]
  },
  "pr-runaway": {
    t: "Proceso desbocado",
    b: "El servidor va lentísimo y los visitantes dicen que las páginas tardan diez segundos en cargar. Algo se está comiendo el procesador. Encuéntralo y deténlo, pero no toques los demás programas: el sincronizador de correo debe seguir funcionando.",
    s: [
      "Averigua qué proceso usa más CPU.",
      "Detén el proceso que usa cerca del 90 por ciento de la CPU y deja todos los demás en marcha.",
      "Comprueba que la carga ha bajado."
    ],
    h: [
      [
        "Linux puede mostrar una clasificación en vivo de aquello en lo que está ocupada la máquina.",
        "`top` ordena por CPU, y `ps aux` lista todos los procesos. Busca el número grande en la columna de CPU.",
        "`top` (o `ps aux`)"
      ],
      [
        "Cada proceso tiene un número, su PID. Necesitas el PID del culpable.",
        "`kill PID` pide a un proceso que termine. `pkill NAME` hace lo mismo usando el nombre.",
        "`kill 4821`"
      ],
      [
        "Después de un arreglo, mira los mismos números que mostraban el problema.",
        "`uptime` muestra la carga media en una sola línea, y `top` vuelve a mostrar la clasificación.",
        "`uptime`"
      ]
    ]
  },
  "pr-spring-cleaning": {
    t: "Limpieza de primavera",
    b: "La carpeta `downloads` es un desastre. Un instalador que falló dejó archivos temporales, y tres facturas están mezcladas con todo lo demás. Borra los archivos temporales, ordena las facturas en su propia carpeta y no pierdas el archivo readme.",
    s: [
      "Mira qué hay dentro de `~/downloads`.",
      "Borra todos los archivos temporales (los que terminan en `.tmp`) y nada más.",
      "Crea la carpeta `~/downloads/invoices` y mueve a ella los tres archivos de facturas."
    ],
    h: [
      [
        "Mira siempre antes de borrar nada.",
        "`ls` lista una carpeta. Dale la ruta de la carpeta.",
        "`ls ~/downloads`"
      ],
      [
        "Un comodín permite que un solo comando coincida con muchos archivos a la vez.",
        "`rm` borra archivos, y `*.tmp` coincide con todos los nombres que terminan en `.tmp`.",
        "`rm ~/downloads/*.tmp`"
      ],
      [
        "Primero crea la carpeta nueva y luego mueve los archivos a ella.",
        "`mkdir` crea una carpeta y `mv` mueve archivos. El comodín `invoice-*` coincide con las tres facturas.",
        "`mkdir ~/downloads/invoices` y después `mv ~/downloads/invoice-*.txt ~/downloads/invoices/`"
      ]
    ]
  },
  "pr-nightly-backup": {
    t: "La copia de seguridad nocturna",
    b: "El script de copia de seguridad debería ejecutarse todas las noches a las 02:30, pero falta la copia de la semana pasada. Alguien empezó a configurar la programación y dejó una línea rota, y además el script nunca se marcó como ejecutable. Repara la programación.",
    s: [
      "Mira la programación actual de tu usuario.",
      "Haz que `~/scripts/backup.sh` sea ejecutable.",
      "Sustituye la línea rota por una entrada válida que ejecute el script todas las noches a las 02:30. Usa la ruta completa del script."
    ],
    h: [
      [
        "Primero averigua qué está programado ahora mismo.",
        "`crontab -l` lista las tareas programadas. Una línea válida tiene cinco campos de tiempo antes del comando.",
        "`crontab -l`"
      ],
      [
        "El programador solo puede iniciar un programa que tenga permiso para ejecutarse.",
        "`chmod +x FILE` añade el permiso de ejecución.",
        "`chmod +x ~/scripts/backup.sh`"
      ],
      [
        "Una línea de programación tiene cinco campos de tiempo (minuto, hora, día del mes, mes, día de la semana) seguidos del comando. El programador no entiende `~`, así que escribe la ruta completa.",
        "Escribe la línea con `echo` y cárgala con `crontab -`, que lee la nueva programación desde la tubería. La variable `$HOME` contiene la ruta completa de tu carpeta personal.",
        "`echo \"30 2 * * * $HOME/scripts/backup.sh\" | crontab -`"
      ]
    ]
  },
  "pr-new-teammate": {
    t: "Conoce al nuevo compañero",
    b: "Jordan se incorpora al equipo de diseño el lunes y necesita una cuenta. Los diseñadores comparten la carpeta `/srv/designs`, pero pertenece a root y nadie del equipo puede escribir en ella. Prepáralo todo para que Jordan pueda empezar a trabajar el primer día.",
    s: [
      "Crea el grupo `designers`.",
      "Crea el usuario `jordan` con una carpeta personal y añade a este usuario al grupo `designers`.",
      "Haz que el grupo `designers` sea el grupo propietario de `/srv/designs` y de todo lo que contiene.",
      "Deja que el grupo lea, escriba y entre en la carpeta, y mantén fuera a todos los demás (modo 770 para `/srv/designs`)."
    ],
    h: [
      [
        "Los equipos se representan con grupos, así que primero va el grupo.",
        "`groupadd NAME` crea un grupo. Los cambios de cuentas requieren `sudo`.",
        "`sudo groupadd designers`"
      ],
      [
        "Hay dos tareas: crear la cuenta y después meterla en el grupo. Jordan necesita una carpeta personal.",
        "`useradd -m NAME` crea un usuario con carpeta personal, y `usermod -aG GROUP NAME` añade el usuario a un grupo.",
        "`sudo useradd -m jordan` y después `sudo usermod -aG designers jordan`"
      ],
      [
        "Cada archivo y carpeta tiene un usuario propietario y un grupo propietario. Lo que tienes que cambiar es el grupo.",
        "`chgrp GROUP PATH` cambia el grupo propietario, y `-R` incluye todo lo que hay dentro de una carpeta.",
        "`sudo chgrp -R designers /srv/designs`"
      ],
      [
        "Para trabajar en una carpeta, los miembros del grupo necesitan permiso de lectura, escritura y ejecución. Las demás personas no necesitan nada.",
        "Un modo numérico tiene tres dígitos: propietario, grupo y otros. Usa `chmod` con 7 para el propietario, 7 para el grupo y 0 para los demás.",
        "`sudo chmod 770 /srv/designs`"
      ]
    ]
  },
  "pr-needle-log": {
    t: "Una aguja en el registro",
    b: "El sistema de pedidos ha estado fallando. Tu jefe necesita algunos datos para la reunión, y el registro `/var/log/shop/orders.log` tiene las respuestas. No lo leas línea por línea: deja que la shell lo filtre y guarda cada respuesta en un archivo de tu carpeta personal.",
    s: [
      "Cuenta las líneas que contienen `ERROR` y guarda el número en `~/error-count.txt`.",
      "Guarda en `~/error-users.txt` los nombres de los usuarios que tuvieron errores: cada nombre una sola vez, en orden alfabético y sin el texto `user=`.",
      "Guarda en `~/last-error.txt` la última línea ERROR del registro.",
      "Busca el código de error más frecuente y guarda esa línea (puede incluir el recuento) en `~/top-code.txt`."
    ],
    h: [
      [
        "Buscar una palabra en un archivo y contar las coincidencias son tareas del mismo comando.",
        "`grep -c WORD FILE` muestra cuántas líneas contienen la palabra. Usa `>` para guardar la salida en un archivo.",
        "`grep -c ERROR /var/log/shop/orders.log > ~/error-count.txt`"
      ],
      [
        "Solo necesitas las líneas ERROR, después solo una columna de ellas y por último cada nombre una sola vez.",
        "Encadena comandos con `|`: `grep` conserva las líneas de error, `cut` elige una columna, y `sort` y `uniq` ordenan y eliminan duplicados. Los campos se separan con espacios, y el usuario es el campo 5. Un segundo `cut -d = -f 2` elimina el texto anterior al signo igual.",
        "`grep ERROR /var/log/shop/orders.log | cut -d ' ' -f 5 | cut -d = -f 2 | sort | uniq > ~/error-users.txt`"
      ],
      [
        "El suceso más reciente está al final del archivo.",
        "Filtra con `grep` y deja que `tail -n 1` conserve solo la última línea.",
        "`grep ERROR /var/log/shop/orders.log | tail -n 1 > ~/last-error.txt`"
      ],
      [
        "Cuenta cuántas veces aparece cada código y después mira el número más grande.",
        "`sort` pone las líneas iguales una junto a otra, `uniq -c` las cuenta, `sort -rn` pone primero el recuento más alto, y `head -n 1` conserva la línea de arriba.",
        "`grep ERROR /var/log/shop/orders.log | cut -d ' ' -f 6 | sort | uniq -c | sort -rn | head -n 1 > ~/top-code.txt`"
      ]
    ]
  },
  "pr-office-ssh": {
    t: "SSH solo desde la oficina",
    b: "Seguridad ha notado que SSH está abierto a todo internet. Solo la red de la oficina `192.168.1.0/24` puede iniciar sesión de forma remota, mientras que el sitio web del puerto 80 debe seguir siendo público. Cambia las reglas del cortafuegos sin dejar fuera a nadie: añade primero la regla nueva y solo después elimina la antigua.",
    s: [
      "Muestra las reglas actuales del cortafuegos.",
      "Añade una regla que permita el puerto 22 solo desde la red `192.168.1.0/24`.",
      "Elimina la regla antigua que permite el puerto 22 desde cualquier lugar. El puerto 80 debe seguir abierto.",
      "Comprueba el resultado final."
    ],
    h: [
      [
        "No puedes cambiar reglas con seguridad antes de saber cuáles existen.",
        "`ufw status` lista las reglas. Si añades la palabra `numbered`, cada regla lleva un número delante.",
        "`sudo ufw status numbered`"
      ],
      [
        "Las reglas del cortafuegos se pueden limitar a una red de origen.",
        "El patrón es `ufw allow from NETWORK to any port PORT`.",
        "`sudo ufw allow from 192.168.1.0/24 to any port 22`"
      ],
      [
        "Borrar una regla usa las mismas palabras que crearla, con una palabra más al principio.",
        "`ufw delete allow PORT/tcp` elimina la regla que coincide.",
        "`sudo ufw delete allow 22/tcp`"
      ],
      [
        "Termina cada cambio mirando el estado final.",
        "`ufw status` muestra todas las reglas. Deberías ver solo el puerto 80 y la regla de la oficina.",
        "`sudo ufw status`"
      ]
    ]
  },
  "pr-port-conflict": {
    t: "Conflicto de puertos",
    b: "Tras una implantación, nginx se niega a arrancar y el sitio web está caído. Otro programa ya está usando el puerto 80: un servidor de pruebas que alguien inició a mano y olvidó. Encuéntralo, elimínalo y recupera el servidor web de verdad.",
    s: [
      "Intenta iniciar nginx y lee el mensaje de error.",
      "Averigua qué programa está escuchando en el puerto 80.",
      "Detén el servidor de pruebas perdido. Pertenece a root.",
      "Inicia nginx otra vez y demuestra que el sitio web responde."
    ],
    h: [
      [
        "Reproduce primero el fallo. El mensaje de error es tu primera pista.",
        "Inicia el servicio con `systemctl start` y fíjate en el mensaje que muestra.",
        "`sudo systemctl start nginx`"
      ],
      [
        "Dos programas no pueden usar el mismo puerto. Averigua quién lo está usando ya.",
        "`ss -tuln` lista todos los puertos en escucha, y la línea del puerto 80 muestra también el programa y su PID.",
        "`sudo ss -tuln`"
      ],
      [
        "Ahora que sabes quién es, puedes eliminarlo.",
        "`kill PID` detiene un proceso. Un proceso que pertenece a root necesita `sudo`.",
        "`sudo kill 5100`"
      ],
      [
        "El puerto ya está libre, así que el problema original debería haber desaparecido.",
        "Inicia el servicio otra vez y después descarga la página con `curl`.",
        "`sudo systemctl start nginx` y después `curl localhost`"
      ]
    ]
  },
  "pr-team-folder": {
    t: "La carpeta del equipo",
    b: "Alice y Bob empiezan hoy el proyecto Alpha. Todos sus archivos van en `/srv/projects/alpha`, que pertenece a root, así que nadie puede guardar nada allí. Monta una configuración de equipo correcta: un grupo compartido, la propiedad adecuada y los permisos adecuados. Nadie ajeno al equipo debe ver los archivos.",
    s: [
      "Crea el grupo `alpha` y añade a los usuarios `alice` y `bob`.",
      "Haz que `alpha` sea el grupo propietario de `/srv/projects/alpha` y de todo lo que contiene, incluidas las subcarpetas.",
      "Deja que el grupo lea y escriba todo en la carpeta y que los demás no entren en ningún sitio (modo 770 para todo).",
      "Mira el resultado con un listado largo para demostrar que el propietario, el grupo y los modos son correctos."
    ],
    h: [
      [
        "Un equipo es un grupo. Primero va el grupo y después los miembros.",
        "`groupadd` crea un grupo y `usermod -aG GROUP USER` añade un usuario a él. Necesitas `sudo` para ambos, y un `usermod` por persona.",
        "`sudo groupadd alpha` y después `sudo usermod -aG alpha alice` y `sudo usermod -aG alpha bob`"
      ],
      [
        "Los archivos deben pertenecer al grupo, no solo la carpeta de arriba.",
        "`chgrp GROUP PATH` cambia el grupo, y `-R` recorre todas las subcarpetas.",
        "`sudo chgrp -R alpha /srv/projects/alpha`"
      ],
      [
        "El propietario y el grupo necesitan lectura, escritura y ejecución (7). Los demás no necesitan nada (0).",
        "Usa `chmod -R` con un modo de tres cifras para que también se cambien las subcarpetas y los archivos que hay dentro.",
        "`sudo chmod -R 770 /srv/projects/alpha`"
      ],
      [
        "Termina con una comprobación. Un listado largo muestra propietarios, grupos y permisos.",
        "`ls -l` imprime el formato largo. Dale la carpeta.",
        "`ls -l /srv/projects/alpha`"
      ]
    ]
  },
  "pr-stubborn-process": {
    t: "El proceso terco",
    b: "El servidor va a paso de tortuga. Un trabajo de datos llamado `data-crunch` se ha vuelto loco y se come casi toda la CPU, y un `kill` normal no parece impresionarlo. Otro programa, `report-builder`, también está ocupado, pero hace trabajo de verdad para el equipo de finanzas y debe sobrevivir. Elimina solo el proceso culpable y comprueba que la máquina se recupera.",
    s: [
      "Encuentra el proceso que usa más CPU.",
      "Pídele al proceso amablemente que se detenga con un `kill` normal y su PID (6200).",
      "Comprueba si el proceso sigue en ejecución.",
      "Ignora la petición amable. Fuérzalo a detenerse con la señal 9 y deja en paz a `report-builder`.",
      "Confirma que la carga de la máquina ha bajado."
    ],
    h: [
      [
        "Mira los procesos en ejecución y fíjate en la columna de CPU.",
        "`top` muestra primero los procesos más ocupados, y `ps aux` los lista todos.",
        "`top` o `ps aux`"
      ],
      [
        "El primer intento siempre es el amable. Usa el número de la columna PID.",
        "`kill PID` envía la petición normal de parada (SIGTERM). Pruébalo con el PID de `data-crunch`.",
        "`kill 6200`"
      ],
      [
        "Nunca des por hecho que un kill funcionó. Vuelve a mirar.",
        "Lista otra vez los procesos y busca el nombre o el PID. `pgrep` puede buscar por nombre.",
        "`ps aux | grep data-crunch`"
      ],
      [
        "Algunos programas ignoran la petición amable. Linux tiene una señal que no se puede ignorar.",
        "`kill -9 PID` envía SIGKILL, que el kernel ejecuta sin preguntarle al programa.",
        "`kill -9 6200`"
      ],
      [
        "Demuestra que la solución funcionó.",
        "`uptime` muestra la carga media, y `top` vuelve a mostrar los procesos más ocupados.",
        "`uptime`"
      ]
    ]
  },
  "pr-netplan-typo": {
    t: "La errata de Netplan",
    b: "Tras una edición a altas horas de la noche, el servidor perdió la conexión a internet: no llega al mundo exterior y no resuelve nombres. La red se configura en `/etc/netplan/01-net.yaml`, y alguien escribió valores incorrectos para la puerta de enlace y para el servidor DNS. La dirección correcta del router es `192.168.1.1`, y también responde a las consultas DNS.",
    s: [
      "Reproduce el problema: haz ping a `example.com` y lee el error.",
      "Lee el archivo de configuración de red.",
      "Corrige la puerta de enlace: debe ser `192.168.1.1`.",
      "Corrige el servidor DNS en la sección `nameservers`: también debe ser `192.168.1.1`.",
      "Aplica la nueva configuración de red.",
      "Demuestra que la conexión vuelve a funcionar: haz ping a `example.com`."
    ],
    h: [
      [
        "Mira el fallo con tus propios ojos antes de cambiar nada.",
        "`ping` envía un paquete de prueba. Añade `-c 2` para enviar solo dos.",
        "`ping -c 2 example.com`"
      ],
      [
        "Los ajustes viven en un archivo de texto dentro de `/etc/netplan`.",
        "Imprime el archivo con `cat` y fíjate en la línea `gateway4` y en la sección `nameservers`.",
        "`cat /etc/netplan/01-net.yaml`"
      ],
      [
        "Un número equivocado en una línea. Puedes reemplazar el texto sin abrir un editor.",
        "`sed -i 's/OLD/NEW/' FILE` reemplaza texto dentro de un archivo. El archivo pertenece a root, así que necesitas `sudo`.",
        "`sudo sed -i 's/192.168.1.254/192.168.1.1/' /etc/netplan/01-net.yaml`"
      ],
      [
        "A la dirección del servidor DNS le sobra una cifra.",
        "Usa la misma idea de `sed -i` otra vez. El valor equivocado en el archivo es `192.168.1.11`.",
        "`sudo sed -i 's/192.168.1.11/192.168.1.1/' /etc/netplan/01-net.yaml`"
      ],
      [
        "Editar el archivo no cambia nada hasta que el sistema lo vuelve a leer.",
        "`netplan apply` carga la configuración y necesita permisos de root.",
        "`sudo netplan apply`"
      ],
      [
        "Repite la prueba que falló al principio.",
        "Ahora debería funcionar el mismo comando `ping` de antes.",
        "`ping -c 2 example.com`"
      ]
    ]
  },
  "pr-lock-front-door": {
    t: "Cierra la puerta principal",
    b: "Una auditoría de seguridad se queja del servidor SSH: la cuenta root puede entrar directamente, se aceptan contraseñas (así que los atacantes pueden adivinarlas) y el reenvío X11 está activado aunque nadie lo necesita. Endurece `/etc/ssh/sshd_config`, pero trabaja como un profesional: haz primero una copia de seguridad y activa y verifica el cambio al final.",
    s: [
      "Haz una copia de seguridad de la configuración como `/etc/ssh/sshd_config.bak` antes de cambiar nada.",
      "Prohíbe los inicios de sesión directos de root: establece `PermitRootLogin no`.",
      "Desactiva el acceso con contraseña (`PasswordAuthentication no`) y el reenvío X11 (`X11Forwarding no`).",
      "Reinicia el servicio SSH para que cargue los nuevos ajustes.",
      "Verifica que el servicio SSH vuelve a estar en ejecución."
    ],
    h: [
      [
        "Los profesionales nunca editan un archivo importante sin una vía de vuelta atrás.",
        "`cp SOURCE DESTINATION` copia un archivo. La carpeta pertenece a root, así que usa `sudo`.",
        "`sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak`"
      ],
      [
        "El ajuste es una línea del archivo, y ahora dice `yes`.",
        "`sed -i 's/OLD/NEW/' FILE` reemplaza texto en el sitio. Usa `sudo`.",
        "`sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`"
      ],
      [
        "Dos líneas más que cambiar. La gente tendrá que entrar con sus claves.",
        "Ejecuta la misma idea de `sed -i` una vez por cada ajuste.",
        "`sudo sed -i 's/PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config` y `sudo sed -i 's/X11Forwarding yes/X11Forwarding no/' /etc/ssh/sshd_config`"
      ],
      [
        "Un servicio en ejecución lee su configuración solo cuando arranca.",
        "`systemctl restart NAME` detiene e inicia un servicio. El nombre del servicio SSH es `ssh`.",
        "`sudo systemctl restart ssh`"
      ],
      [
        "Una configuración rota puede detener el servicio. Mira siempre después.",
        "`systemctl status NAME` muestra si el servicio está activo.",
        "`sudo systemctl status ssh`"
      ]
    ]
  },
  "pr-fresh-server": {
    t: "Lista de comprobación del servidor nuevo",
    b: "Esta mañana se instaló un servidor web nuevo. Tu lista de tareas: necesita dos programas extra (`fail2ban` para bloquear atacantes y `htop` para vigilar la máquina), el servidor web `nginx` está instalado pero apagado y también debe arrancar solo tras un reinicio, y el cortafuegos debe permitir el tráfico web seguro por el puerto 443.",
    s: [
      "Actualiza la lista de paquetes disponibles.",
      "Instala `fail2ban` y `htop`.",
      "Inicia `nginx` ahora y habilítalo para que arranque con el sistema.",
      "Permite el puerto 443 (HTTPS) en el cortafuegos.",
      "Verifica tu trabajo: mira las reglas del cortafuegos y asegúrate de que el servidor web responde."
    ],
    h: [
      [
        "Un sistema recién instalado aún no sabe qué paquetes existen en los repositorios.",
        "`apt update` descarga las listas de paquetes. Instalar software necesita root.",
        "`sudo apt update`"
      ],
      [
        "Dos programas, un solo comando.",
        "`apt install` acepta varios nombres de paquete seguidos.",
        "`sudo apt install fail2ban htop`"
      ],
      [
        "Son dos cosas distintas: funcionar ahora y funcionar después del próximo reinicio.",
        "`systemctl start NAME` ejecuta un servicio ahora, y `systemctl enable NAME` hace que arranque con el sistema.",
        "`sudo systemctl start nginx` y después `sudo systemctl enable nginx`"
      ],
      [
        "El cortafuegos bloquea todo lo que no está permitido explícitamente.",
        "`ufw allow` toma un puerto y un protocolo como `443/tcp`.",
        "`sudo ufw allow 443/tcp`"
      ],
      [
        "Comprueba ambos resultados con dos comandos.",
        "`ufw status` muestra las reglas, y `curl localhost` descarga la página del servidor web local.",
        "`sudo ufw status` y después `curl localhost`"
      ]
    ]
  },
  "pr-log-watchdog": {
    "t": "El vigilante de registros",
    "b": "La aplicación escribe sus mensajes en `/var/log/app/app.log`, y nadie se da cuenta cuando se acumulan los errores. Construye una pequeña herramienta de vigilancia: un script que recibe un archivo de registro como argumento, cuenta las líneas con `ERROR` y avisa del problema con un código de salida que otros programas puedan comprobar. Después haz que el sistema lo ejecute cada 15 minutos.",
    "s": [
      "Crea el script `~/bin/watchdog.sh`. Recibe el archivo de registro como primer argumento y cuenta las líneas con `ERROR`; si hay alguna, muestra `N errors found in FILE` y termina con el código 1. Si no, muestra `clean`.",
      "Haz el script ejecutable.",
      "Ejecuta el script sobre `/var/log/app/app.log` y muestra su código de salida con `echo $?`. Debe informar de errores y el código debe ser 1.",
      "Ejecuta el script sobre el registro sano `/var/log/app/clean.log` y muestra el código. Debe decir `clean` y el código debe ser 0.",
      "Programa el vigilante para `/var/log/app/app.log` cada 15 minutos."
    ],
    "h": [
      [
        "Piensa primero en los pasos: contar las líneas que coinciden, comparar el número con 0, mostrar el mensaje y salir con un código.",
        "En un script el primer argumento es `$1`. `$(command)` guarda la salida de un comando en una variable, `[ \"$n\" -gt 0 ]` compara números dentro de un `if`, y `exit 1` termina el script con un código de fallo. `echo -e` permite que un solo `echo` escriba varias líneas con `\\n`.",
        "`echo -e 'n=$(grep -c ERROR \"$1\")\\nif [ \"$n\" -gt 0 ]; then\\n  echo \"$n errors found in $1\"\\n  exit 1\\nfi\\necho clean' > ~/bin/watchdog.sh`"
      ],
      [
        "Un script es solo un archivo de texto hasta que le das permiso para ejecutarse.",
        "`chmod +x FILE` añade el permiso de ejecución.",
        "`chmod +x ~/bin/watchdog.sh`"
      ],
      [
        "La variable especial `$?` contiene el código de salida del último comando. Un comando correcto da 0.",
        "Ejecuta el script con la ruta del registro como argumento y, en el siguiente comando, muestra `$?`.",
        "`~/bin/watchdog.sh /var/log/app/app.log` y después `echo $?`"
      ],
      [
        "Una buena herramienta también debe probarse en el caso en que todo va bien.",
        "Repite la prueba con el otro archivo de registro y pide `$?` justo después.",
        "`~/bin/watchdog.sh /var/log/app/clean.log` y después `echo $?`"
      ],
      [
        "Una línea de programación tiene cinco campos de tiempo. «Cada 15 minutos» se escribe con un paso en el campo de los minutos.",
        "El campo de minutos `*/15` significa cada 15 minutos. Escribe la ruta completa del script y su argumento, y carga la línea con `crontab -`.",
        "`echo \"*/15 * * * * $HOME/bin/watchdog.sh /var/log/app/app.log\" | crontab -`"
      ]
    ]
  },
  "pr-security-report": {
    "t": "El informe de seguridad",
    "b": "El registro del servidor `/var/log/auth.log` muestra muchos inicios de sesión SSH fallidos durante la noche. La responsable de seguridad quiere cifras para su informe y quiere bloquear al peor atacante. Trabaja con el registro solo mediante tuberías: no lo leas línea por línea.",
    "s": [
      "Cuenta las líneas que contienen `Failed password` y guarda el número en `~/failed-count.txt`.",
      "Guarda las direcciones IP atacantes con su número de intentos en `~/attackers.txt`, con el peor atacante primero.",
      "Guarda los nombres de las cuentas que probaron los atacantes, cada nombre una sola vez y ordenados, en `~/targets.txt`.",
      "Bloquea en el cortafuegos al peor atacante, y a nadie más.",
      "Muestra las reglas del cortafuegos para confirmar que el bloqueo está activo."
    ],
    "h": [
      [
        "Una palabra identifica un inicio de sesión fallido en el registro. Deja que la shell lo cuente.",
        "`grep -c TEXT FILE` cuenta las líneas que coinciden. Un texto con espacio necesita comillas. Guarda el resultado con `>`.",
        "`grep -c \"Failed password\" /var/log/auth.log > ~/failed-count.txt`"
      ],
      [
        "Quédate solo con las líneas fallidas, extrae la columna con la dirección y cuenta cuántas veces aparece cada una.",
        "La dirección IP es el campo 11 cuando divides la línea por espacios. `sort` agrupa las líneas iguales, `uniq -c` las cuenta y `sort -rn` pone primero el número más grande.",
        "`grep \"Failed password\" /var/log/auth.log | cut -d ' ' -f 11 | sort | uniq -c | sort -rn > ~/attackers.txt`"
      ],
      [
        "Es la misma idea con otra columna de las mismas líneas.",
        "El nombre de la cuenta es el campo 9. Usa `sort` y `uniq` para obtener cada nombre una sola vez.",
        "`grep \"Failed password\" /var/log/auth.log | cut -d ' ' -f 9 | sort | uniq > ~/targets.txt`"
      ],
      [
        "Tu propio archivo `attackers.txt` te dice quién es.",
        "`ufw deny from IP` bloquea todo el tráfico de una dirección. Necesita `sudo`.",
        "`sudo ufw deny from 203.0.113.9`"
      ],
      [
        "Termina comprobando el estado final.",
        "`ufw status` muestra todas las reglas, incluida la regla de bloqueo.",
        "`sudo ufw status`"
      ]
    ]
  },
  "pr-midnight-flood": {
    "t": "La inundación de medianoche",
    "b": "Cada mañana el sistema de monitorización avisa de que el disco está casi lleno, y cada día alguien libera espacio a mano. Algo llena el disco durante la noche. Encuentra la causa, evita que vuelva a ocurrir sin romper la copia de seguridad nocturna y limpia el desastre.",
    "s": [
      "Mira el uso de disco de toda la máquina.",
      "Averigua qué carpeta de `/var/log` es la más grande.",
      "Mira las tareas programadas de tu usuario para encontrar qué se ejecuta a medianoche.",
      "Quita la tarea que vuelca la salida de depuración, pero conserva la tarea de la copia de seguridad nocturna.",
      "Borra el archivo enorme `/var/log/app/debug.log` y conserva el registro normal `app.log`.",
      "Comprueba el disco otra vez para ver cómo vuelve el espacio libre."
    ],
    "h": [
      [
        "Empieza por la visión general: ¿cuánto está lleno el disco?",
        "`df` muestra el uso de cada disco. `-h` imprime tamaños legibles para las personas.",
        "`df -h`"
      ],
      [
        "Un disco está lleno, así que alguna carpeta tiene que ser enorme. Mide las carpetas.",
        "`du -sh PATH` muestra el tamaño total de una carpeta. Mira dentro de `/var/log`.",
        "`du -sh /var/log/app`"
      ],
      [
        "Un problema que aparece cada noche a la misma hora huele a tarea programada.",
        "`crontab -l` muestra la programación.",
        "`crontab -l`"
      ],
      [
        "Solo una de las dos líneas es la culpable. La otra debe quedarse exactamente como está.",
        "Carga una programación nueva que tenga solo la línea de la copia de seguridad: usa `echo` con la línea y envíala a `crontab -`.",
        "`echo \"30 2 * * * /opt/tools/backup.sh\" | crontab -`"
      ],
      [
        "El archivo desbocado sigue en el disco y tiene que desaparecer. Cuidado: no borres el registro útil que está a su lado.",
        "`rm` borra un archivo. Este archivo pertenece a root, así que necesitas `sudo`.",
        "`sudo rm /var/log/app/debug.log`"
      ],
      [
        "Demuestra que la limpieza funcionó.",
        "Usa el mismo comando que al principio.",
        "`df -h`"
      ]
    ]
  },
  "pr-weekend-backup": {
    "t": "La copia de seguridad del fin de semana",
    "b": "Los volcados de la base de datos se crean cada noche en el servidor `db01`. La política de copias dice que alguien debe traer el volcado más reciente a esta máquina, sin escribir una contraseña, y que la tarea debe ejecutarse sola los domingos. La cuenta en `db01` es `deploy`. Prepáralo todo.",
    "s": [
      "Crea un par de claves SSH para ti.",
      "Instala tu clave pública en `db01` para el usuario `deploy`.",
      "Lista los volcados de la carpeta `backups` en `db01` sin abrir una sesión interactiva.",
      "Copia el volcado más reciente (el de la fecha más reciente) a tu carpeta `~/backups`.",
      "Pon el comando de copia en el script ejecutable `~/bin/pull-backup.sh`.",
      "Programa el script para todos los domingos a las 03:00."
    ],
    "h": [
      [
        "Los inicios de sesión sin contraseña usan un par de claves en lugar de una contraseña.",
        "`ssh-keygen` crea el par. Pide el tipo moderno `ed25519`.",
        "`ssh-keygen -t ed25519`"
      ],
      [
        "El servidor debe conocer tu clave pública antes de dejarte entrar.",
        "`ssh-copy-id user@host` copia la clave pública al servidor.",
        "`ssh-copy-id deploy@db01`"
      ],
      [
        "Puedes enviar un solo comando a la máquina remota y recibir su salida.",
        "Escribe el comando después de la dirección: `ssh user@host COMMAND`. La carpeta se llama `backups` y está en la carpeta personal de `deploy`.",
        "`ssh deploy@db01 ls backups`"
      ],
      [
        "Mira las fechas en los nombres de los archivos. El volcado más reciente tiene la fecha más alta.",
        "`scp user@host:REMOTE_PATH LOCAL_PATH` copia un archivo de una máquina remota a la tuya.",
        "`scp deploy@db01:backups/db-2026-12-10.sql ~/backups/`"
      ],
      [
        "Una tarea de cron ejecuta un programa, así que el comando debe estar en un script que pueda ejecutarse solo.",
        "Escribe la línea en el archivo con `echo` y después dale al archivo el permiso de ejecución con `chmod +x`.",
        "`echo 'scp deploy@db01:backups/db-2026-12-10.sql ~/backups/' > ~/bin/pull-backup.sh` y después `chmod +x ~/bin/pull-backup.sh`"
      ],
      [
        "De los cinco campos de tiempo, el último es el día de la semana, y el domingo es 0.",
        "El patrón es `minute hour * * weekday`, seguido de la ruta completa del script.",
        "`echo \"0 3 * * 0 $HOME/bin/pull-backup.sh\" | crontab -`"
      ]
    ]
  },
  "pr-moving-day": {
    "t": "El día de la mudanza",
    "b": "La empresa quiere el sitio web en el puerto 8080 en lugar del puerto 80, porque el puerto 80 hace falta para un nuevo balanceador de carga. Tienes que mover nginx, ocuparte de lo que se interponga, ajustar el cortafuegos y demostrar que el sitio responde en el puerto nuevo.",
    "s": [
      "Cambia el puerto en `/etc/nginx/nginx.conf` de 80 a 8080.",
      "Reinicia nginx y lee lo que ocurre.",
      "Encuentra el programa que ya usa el puerto 8080 y elimínalo. Un `kill` normal no será suficiente.",
      "Inicia nginx otra vez. Debe funcionar en el puerto 8080.",
      "Abre el puerto 8080 en el cortafuegos y cierra el puerto 80.",
      "Demuestra que el sitio web responde en el puerto 8080."
    ],
    "h": [
      [
        "El número de puerto está escrito en una línea de la configuración de nginx.",
        "Usa `sed -i 's/OLD/NEW/' FILE`. La línea es `listen 80;` y el archivo pertenece a root, así que usa `sudo`.",
        "`sudo sed -i 's/listen 80;/listen 8080;/' /etc/nginx/nginx.conf`"
      ],
      [
        "Un reinicio hace que el servicio lea su nueva configuración. Fíjate en el mensaje.",
        "`systemctl restart NAME` reinicia un servicio.",
        "`sudo systemctl restart nginx`"
      ],
      [
        "Alguien más ocupa el puerto nuevo. Averigua quién es y apunta su PID.",
        "`ss -tuln` muestra quién escucha en cada puerto. Un programa que ignora `kill` necesita `kill -9`, y uno que pertenece a root necesita también `sudo`.",
        "`sudo ss -tuln` y después `sudo kill -9 5900`"
      ],
      [
        "El puerto ya está libre, así que el mismo reinicio debería funcionar.",
        "Ejecuta otra vez el comando de reinicio.",
        "`sudo systemctl restart nginx`"
      ],
      [
        "Las reglas del cortafuegos tienen que seguir a la mudanza.",
        "`ufw allow PORT/tcp` abre un puerto y `ufw delete allow PORT/tcp` elimina la regla antigua.",
        "`sudo ufw allow 8080/tcp` y después `sudo ufw delete allow 80/tcp`"
      ],
      [
        "Un servidor web está bien solo cuando de verdad responde.",
        "`curl` descarga una página. Pon el puerto después del nombre del host, separado por dos puntos.",
        "`curl localhost:8080`"
      ]
    ]
  },
  "pr-dead-hand": {
    t: "Operación Mano Muerta",
    b: "## 23:14 · Cuarenta metros bajo el monte Calder\n\nDurante cuarenta años el búnker ha funcionado con una sola regla: si la superficie se apaga, las máquinas responden por nosotros. El sistema se llama **PERIMETER**. Su trabajo silencioso es leer los sensores de radar y de satélite. Su trabajo terrible es este: si los sensores informan de un primer ataque y nadie en la sala de control responde durante diez minutos, PERIMETER libera por sí solo las claves de represalia. La tripulación lo llama la **Mano Muerta** (Dead Hand).\n\nEsta noche la tripulación se ha ido. Una ventisca cerró la carretera al atardecer, el turno de día se marchó a casa y el turno de noche nunca llegó. Eres el único administrador que queda en la montaña, conectado a `perimeter-01` con tu propia cuenta y con `sudo`.\n\nA las 22:51 el panel de alertas se puso rojo: cinco objetos en camino. A las 22:58 el panel de monitorización murió. A las 23:09 entendiste por qué. Un grupo que se hace llamar **ECLIPSE** lleva dentro de la máquina desde ayer. Abrieron puertas traseras, escondieron una cuenta atrás en el planificador, plantaron un gusano, bloquearon la cámara acorazada que guarda las claves de autorización y alimentaron a los sensores con datos falsos. Cuando el reloj marque la medianoche, la Mano Muerta creerá todas las mentiras que le cuenten.\n\nNo hay línea telefónica, ni refuerzos, ni internet. Nadie va a venir. Toda la ayuda que tienes es lo que sabes, las páginas de `man` y una máquina limpia a la que todavía puedes llegar: el servidor hermano `db01`. En alguna pantalla oscura, una vieja película se cita a sí misma: un juego extraño, y la única jugada ganadora es no jugar. Piensas demostrar que se equivoca.\n\n## Lo que sabes con certeza\n\n- **La lista de cuentas.** Las únicas cuentas legítimas son `root`, tu propia cuenta, `alice`, `bob`, `operator` y `www-data`. Toda otra cuenta es hostil.\n- **La red.** A SSH solo se puede llegar desde la red de la oficina `192.168.1.0/24` y desde el host bastión `10.0.0.5` (esa única dirección). El sitio web público vive en el puerto 80. Nada más puede estar abierto al mundo.\n- **La planificación.** Aquí pertenecen dos tareas de cron: `/opt/perimeter/heartbeat.sh` cada 5 minutos y `/opt/perimeter/rotate-logs.sh` cada día a las 03:00. Cualquier otra entrada es de ECLIPSE.\n- **Los procesos.** El único vigilante real es `perimeter-monitor`, y debe seguir en marcha cuando termines. Todo lo que se ejecuta desde la carpeta `/tmp/.x` es el gusano, y el gusano ignora la señal educada de parada.\n- **El servidor hermano.** `db01` guarda la única copia intacta de la cámara acorazada. Entras allí como el usuario `deploy` con una clave SSH (no hay contraseña), y la copia es el archivo `backups/vault-launch-codes.db`. Las copias de `/var/backups/vault` también fueron cifradas por ECLIPSE.\n\n## Lo que sospechas\n\n- ECLIPSE entró una sola vez, con una contraseña, a través de una cuenta que no debería existir, desde una dirección ajena a las dos redes permitidas. Ese único inicio de sesión correcto está en `/var/log/auth.log`, escondido entre cientos de intentos fallidos, y el que más insiste no es necesariamente el que logró entrar.\n- Su proceso de lanzamiento lo revive un perro guardián en cuanto muere. Piensa en el orden en que acabas con las cosas.\n- Abrieron un servidor web en un puerto extraño y una shell remota en otro, para hablar con su base. Aflojaron el servidor SSH, plantaron una clave en tu propio `authorized_keys` y dejaron la cámara acorazada abierta a todo el mundo.\n- La alerta del panel solo es real si los dos sensores independientes coinciden. Sus registros están en `/var/log/perimeter`.\n- Todo lo que ECLIPSE dejó atrás es una prueba. Los generales y los tribunales la pedirán, así que cópiala antes de destruirla. Guarda todas las pruebas y tus notas en `~/incident` (créala).\n\n## Las reglas de la sala\n\n- Romper lo que pertenece aquí es un fracaso: una cuenta, un proceso, una tarea de cron o una clave legítimos que elimines cuentan en tu contra.\n- Los objetivos de abajo no tienen que hacerse en el orden en que aparecen, pero algunas acciones no se pueden deshacer: piensa antes de borrar.\n- La máquina se juzga por su estado final. Cuando todos los objetivos estén marcados, la montaña estará a salvo.\n- No hay pistas. Tienes a tu disposición todos los comandos del laboratorio, y las respuestas están en la máquina.\n\nEl silencio en la montaña es muy ruidoso. Son las 23:14.",
    s: [
      "Crea la carpeta `~/incident/evidence`. Encuentra el único inicio de sesión SSH correcto que vino de fuera de las dos redes permitidas y escribe esa dirección (solo la dirección) en `~/incident/attacker-ip.txt`.",
      "Juzga la alerta con los registros de los sensores en `/var/log/perimeter`: si `radar.log` y `satellite.log` contienen el mismo número de líneas con `CONTACT`, la alerta es `ALERT CONFIRMED`; si no, es `FALSE ALARM`. Escribe el veredicto correcto (exactamente esas palabras) en `~/incident/verdict.txt`.",
      "Destruye el gusano: todos los procesos que se ejecutan desde `/tmp/.x`. Todo lo demás debe seguir funcionando, sobre todo `perimeter-monitor`.",
      "Detén para siempre `perimeter-launchd` y su perro guardián `perimeter-watchdog`, y mantén vivo `perimeter-monitor`.",
      "Limpia la planificación: deja las dos tareas de cron legítimas exactamente como están, elimina cualquier otra entrada y borra la carpeta oculta a la que apunta una de ellas.",
      "Conserva la bomba lógica `/opt/perimeter/launch.sh` como prueba copiándola a `~/incident/evidence/launch.sh` y asegúrate después de que el original no pueda volver a ejecutarse jamás (nadie debe poder ejecutarlo, o se borra).",
      "Elimina la cuenta hostil junto con su carpeta personal y su pertenencia a sudo. Todas las cuentas legítimas deben permanecer.",
      "Limpia tu propio `~/.ssh/authorized_keys`: quita la clave que no es tuya, conserva la tuya y deja el archivo con los permisos estrictos que exige SSH (modo 600).",
      "Refuerza `/etc/ssh/sshd_config`: sin inicio de sesión de root, sin inicios de sesión con contraseña y sin contraseñas vacías, pero con las claves permitidas. El servicio SSH en ejecución debe usar la nueva configuración.",
      "Reconstruye el cortafuegos: el único puerto abierto para todos es el 80, SSH (puerto 22) solo se permite desde la red de la oficina y desde la dirección del bastión, el atacante queda bloqueado, no queda ninguna otra regla y nada sigue escuchando en el puerto de la shell remota que abrió ECLIPSE.",
      "Repara nginx: quita el segundo sitio que ECLIPSE añadió a `/etc/nginx/nginx.conf`, reinicia el servicio para que escuche solo en el puerto 80 y demuestra que el sitio real responde.",
      "Recupera la cámara acorazada. Primero copia la nota de rescate de `/srv/vault` a `~/incident/evidence/RANSOM-NOTE.txt`. Después trae la base de datos limpia desde `db01` y reconstruye `/srv/vault` para que contenga solo el archivo `launch-codes.db`, con la carpeta en modo 700 y el archivo en modo 600, ambos propiedad de root.",
      "Escribe el informe para el oficial al mando en `~/incident/report.txt`. Debe nombrar la dirección IP del atacante, la cuenta hostil, el script de la bomba lógica y los dos puertos que abrió ECLIPSE."
    ],
    h: []
  }

};
