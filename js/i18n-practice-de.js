/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Practice scenario translations (de). Same order and structure as practice.js: t = title, b = story, s = stage texts, h = three hints per stage.
// Back-ticked commands are never translated.
export const DE = {
  "pr-lost-found": {
    t: "Fundbüro",
    b: "Priya aus der Buchhaltung hat die Budgetnotizen letzte Woche irgendwo in deinem Ordner `documents` gespeichert, und die Besprechung beginnt in fünf Minuten. Sie erinnert sich nicht an den Ordner, nur an den Dateinamen: `budget-notes.txt`. Finde die Datei, lies sie und behalte eine Kopie, auf die du schnell zugreifen kannst.",
    s: [
      "Durchsuche `~/documents` nach der Datei `budget-notes.txt`.",
      "Lies die Datei auf dem Bildschirm.",
      "Kopiere die Datei nach `~/archive`. Das Original muss an seinem Platz bleiben."
    ],
    h: [
      [
        "Du musst die Ordner nicht einzeln öffnen. Linux kann einen ganzen Ordnerbaum für dich durchsuchen.",
        "Der Befehl `find` erwartet einen Startordner und dahinter `-name` mit dem Dateinamen.",
        "`find ~/documents -name budget-notes.txt`"
      ],
      [
        "Eine Textdatei auf dem Bildschirm anzuzeigen ist eine der einfachsten Aufgaben in der Shell.",
        "Nimm `cat` und dahinter den vollständigen Pfad, den die Suche dir gezeigt hat.",
        "`cat ~/documents/2026/q3/budget-notes.txt`"
      ],
      [
        "Du willst eine zweite Kopie haben, das Original soll nicht weggetragen werden.",
        "`cp` braucht eine Quelle und ein Ziel: `cp SOURCE DESTINATION`.",
        "`cp ~/documents/2026/q3/budget-notes.txt ~/archive/`"
      ]
    ]
  },
  "pr-script-wont-run": {
    t: "Das Skript, das nicht startet",
    b: "Marcus hat das Skript `~/scripts/report.sh` geschrieben, das die Wochenzahlen ausgibt, aber die Shell weigert sich, es zu starten. Außerdem liegt im selben Ordner eine Datei mit Passwörtern, die jeder auf dem Rechner lesen kann. Behebe beide Probleme.",
    s: [
      "Versuche, `~/scripts/report.sh` auszuführen, und lies die Fehlermeldung.",
      "Mache das Skript für den Eigentümer ausführbar und führe es dann erneut aus. Es muss den Bericht ausgeben.",
      "Mache `~/scripts/credentials.txt` privat: Nur der Eigentümer darf sie lesen und schreiben (Modus 600)."
    ],
    h: [
      [
        "Beginne damit, das Problem nachzustellen und genau zu lesen, was das System sagt.",
        "Ein Skript startest du, indem du seinen Pfad eingibst. Nimm den vollständigen Pfad oder wechsle in den Ordner und benutze `./`.",
        "`~/scripts/report.sh`"
      ],
      [
        "Die Fehlermeldung bedeutet, dass die Datei noch nicht als Programm markiert ist.",
        "`chmod` ändert Rechte, und `u+x` fügt dem Eigentümer das Ausführungsrecht hinzu. Führe das Skript danach erneut aus.",
        "`chmod u+x ~/scripts/report.sh` und danach `~/scripts/report.sh`"
      ],
      [
        "Eine Passwortdatei sollte nicht für andere Personen lesbar sein.",
        "Numerische Modi nutzen drei Ziffern für Eigentümer, Gruppe und andere. Lesen ist 4 und Schreiben ist 2.",
        "`chmod 600 ~/scripts/credentials.txt`"
      ]
    ]
  },
  "pr-sleeping-web": {
    t: "Der schlafende Webserver",
    b: "Die Website des Shops ist seit dem Neustart nach der Wartung gestern Nacht nicht mehr erreichbar. Niemand weiß, ob der Webserver abgestürzt ist oder nur nie wieder gestartet wurde. Bring die Seite zurück und sorge dafür, dass sie auch nach dem nächsten Neustart wieder da ist.",
    s: [
      "Prüfe den Zustand des Webservers (nginx).",
      "Starte nginx.",
      "Sorge dafür, dass nginx beim Systemstart automatisch startet.",
      "Beweise, dass die Seite antwortet: Rufe sie mit `curl` ab."
    ],
    h: [
      [
        "Bevor du etwas änderst, frage das System, in welchem Zustand der Dienst ist.",
        "Dienste untersuchst du mit `systemctl status NAME`. Lies die Zeile, die mit Active beginnt.",
        "`systemctl status nginx`"
      ],
      [
        "Der Dienst ist gestoppt, also muss er gestartet werden.",
        "`systemctl start NAME` ändert den laufenden Zustand. Dienste zu ändern erfordert `sudo`.",
        "`sudo systemctl start nginx`"
      ],
      [
        "Jetzt gerade zu laufen und nach einem Neustart zu laufen sind zwei verschiedene Einstellungen.",
        "`systemctl enable NAME` schaltet den Start beim Systemstart ein.",
        "`sudo systemctl enable nginx`"
      ],
      [
        "Eine Reparatur ist erst eine Reparatur, wenn du sie aus der Sicht der Besucher getestet hast.",
        "`curl` ruft eine Webseite ab. Der Server ist dieser Rechner, also lautet der Hostname `localhost`.",
        "`curl localhost`"
      ]
    ]
  },
  "pr-runaway": {
    t: "Außer Kontrolle geratener Prozess",
    b: "Der Server ist träge geworden, und Besucher sagen, dass Seiten zehn Sekunden zum Laden brauchen. Irgendetwas frisst den Prozessor auf. Finde es und beende es, aber fasse die anderen Programme nicht an: Der Mail-Synchronisierer muss weiterlaufen.",
    s: [
      "Finde heraus, welcher Prozess die meiste CPU verbraucht.",
      "Beende den Prozess, der etwa 90 Prozent der CPU belegt, und lass alle anderen weiterlaufen.",
      "Prüfe, ob die Last gesunken ist."
    ],
    h: [
      [
        "Linux kann dir live eine Rangliste zeigen, womit die Maschine gerade beschäftigt ist.",
        "`top` sortiert nach CPU, und `ps aux` listet jeden Prozess auf. Achte auf die große Zahl in der CPU-Spalte.",
        "`top` (oder `ps aux`)"
      ],
      [
        "Jeder Prozess hat eine Nummer, seine PID. Du brauchst die PID des Verursachers.",
        "`kill PID` bittet einen Prozess, sich zu beenden. `pkill NAME` macht dasselbe über den Namen.",
        "`kill 4821`"
      ],
      [
        "Schau dir nach einer Reparatur dieselben Werte an, die das Problem gezeigt haben.",
        "`uptime` zeigt die Last in einer Zeile, und `top` zeigt die Rangliste noch einmal.",
        "`uptime`"
      ]
    ]
  },
  "pr-spring-cleaning": {
    t: "Frühjahrsputz",
    b: "Der Ordner `downloads` ist ein einziges Chaos. Ein abgestürzter Installer hat temporäre Dateien hinterlassen, und drei Rechnungen liegen zwischen allem anderen verstreut. Lösche die temporären Dateien, sortiere die Rechnungen in einen eigenen Ordner und verliere die Readme nicht.",
    s: [
      "Sieh dir an, was in `~/downloads` liegt.",
      "Lösche alle temporären Dateien (die auf `.tmp` enden) und sonst nichts.",
      "Erstelle den Ordner `~/downloads/invoices` und verschiebe die drei Rechnungsdateien hinein."
    ],
    h: [
      [
        "Sieh immer erst nach, bevor du etwas löschst.",
        "`ls` listet einen Ordner auf. Gib ihm den Pfad des Ordners.",
        "`ls ~/downloads`"
      ],
      [
        "Mit einem Platzhalter kann ein einziger Befehl viele Dateien auf einmal treffen.",
        "`rm` löscht Dateien, und `*.tmp` passt auf jeden Namen, der auf `.tmp` endet.",
        "`rm ~/downloads/*.tmp`"
      ],
      [
        "Lege zuerst den neuen Ordner an und verschiebe dann die Dateien hinein.",
        "`mkdir` erstellt einen Ordner, und `mv` verschiebt Dateien. Der Platzhalter `invoice-*` passt auf alle drei Rechnungen.",
        "`mkdir ~/downloads/invoices` und danach `mv ~/downloads/invoice-*.txt ~/downloads/invoices/`"
      ]
    ]
  },
  "pr-nightly-backup": {
    t: "Die nächtliche Sicherung",
    b: "Das Sicherungsskript soll jede Nacht um 02:30 Uhr laufen, aber die Sicherung der letzten Woche fehlt. Jemand hat angefangen, den Zeitplan einzurichten, und eine kaputte Zeile hinterlassen, und das Skript selbst wurde nie als ausführbar markiert. Repariere den Zeitplan.",
    s: [
      "Sieh dir den aktuellen Zeitplan deines Benutzers an.",
      "Mache `~/scripts/backup.sh` ausführbar.",
      "Ersetze die kaputte Zeile durch einen gültigen Eintrag, der das Skript jede Nacht um 02:30 Uhr ausführt. Verwende den vollständigen Pfad des Skripts."
    ],
    h: [
      [
        "Finde zuerst heraus, was gerade geplant ist.",
        "`crontab -l` listet die geplanten Aufgaben auf. Eine gültige Zeile hat fünf Zeitfelder vor dem Befehl.",
        "`crontab -l`"
      ],
      [
        "Der Zeitplaner kann nur ein Programm starten, das auch laufen darf.",
        "`chmod +x FILE` fügt das Ausführungsrecht hinzu.",
        "`chmod +x ~/scripts/backup.sh`"
      ],
      [
        "Eine Zeitplanzeile hat fünf Zeitfelder (Minute, Stunde, Tag des Monats, Monat, Wochentag), gefolgt vom Befehl. Der Zeitplaner versteht `~` nicht, also schreibe den vollständigen Pfad.",
        "Schreibe die Zeile mit `echo` und lade sie mit `crontab -`, das den neuen Zeitplan aus der Pipe liest. Die Variable `$HOME` enthält den vollständigen Pfad deines Home-Ordners.",
        "`echo \"30 2 * * * $HOME/scripts/backup.sh\" | crontab -`"
      ]
    ]
  },
  "pr-new-teammate": {
    t: "Lerne den neuen Kollegen kennen",
    b: "Jordan stößt am Montag zum Designteam und braucht ein Konto. Die Designer teilen sich den Ordner `/srv/designs`, aber er gehört root, und niemand aus dem Team kann dort schreiben. Richte alles so ein, dass Jordan am ersten Tag loslegen kann.",
    s: [
      "Erstelle die Gruppe `designers`.",
      "Erstelle den Benutzer `jordan` mit einem Home-Ordner und füge ihn der Gruppe `designers` hinzu.",
      "Mache die Gruppe `designers` zur besitzenden Gruppe von `/srv/designs` und von allem darin.",
      "Erlaube der Gruppe, den Ordner zu lesen, zu beschreiben und zu betreten, und halte alle anderen draußen (Modus 770 für `/srv/designs`)."
    ],
    h: [
      [
        "Teams werden durch Gruppen abgebildet, also kommt zuerst die Gruppe.",
        "`groupadd NAME` erstellt eine Gruppe. Kontoänderungen erfordern `sudo`.",
        "`sudo groupadd designers`"
      ],
      [
        "Es gibt zwei Aufgaben: das Konto anlegen und es dann in die Gruppe aufnehmen. Jordan braucht einen Home-Ordner.",
        "`useradd -m NAME` erstellt einen Benutzer mit Home-Ordner, und `usermod -aG GROUP NAME` hängt den Benutzer an eine Gruppe an.",
        "`sudo useradd -m jordan` und danach `sudo usermod -aG designers jordan`"
      ],
      [
        "Jede Datei und jeder Ordner hat einen besitzenden Benutzer und eine besitzende Gruppe. Die Gruppe musst du ändern.",
        "`chgrp GROUP PATH` ändert die besitzende Gruppe, und `-R` schließt alles in einem Ordner ein.",
        "`sudo chgrp -R designers /srv/designs`"
      ],
      [
        "Um in einem Ordner zu arbeiten, brauchen Gruppenmitglieder Lese-, Schreib- und Ausführungsrecht. Andere Personen brauchen nichts.",
        "Ein numerischer Modus hat drei Ziffern für Eigentümer, Gruppe und andere. Nimm `chmod` mit 7 für den Eigentümer, 7 für die Gruppe und 0 für die anderen.",
        "`sudo chmod 770 /srv/designs`"
      ]
    ]
  },
  "pr-needle-log": {
    t: "Die Nadel im Log",
    b: "Das Bestellsystem spielt verrückt. Dein Chef braucht für die Besprechung ein paar Fakten, und das Log `/var/log/shop/orders.log` hat die Antworten. Lies es nicht Zeile für Zeile: Lass die Shell es filtern und speichere jede Antwort in einer Datei in deinem Home-Ordner.",
    s: [
      "Zähle die Zeilen, die `ERROR` enthalten, und speichere die Zahl in `~/error-count.txt`.",
      "Speichere die Namen der Benutzer, bei denen Fehler aufgetreten sind, in `~/error-users.txt`: jeden Namen einmal, alphabetisch sortiert, ohne den Text `user=`.",
      "Speichere die letzte ERROR-Zeile des Logs in `~/last-error.txt`.",
      "Finde den häufigsten Fehlercode und speichere diese Zeile (die Anzahl darf dabei sein) in `~/top-code.txt`."
    ],
    h: [
      [
        "Eine Datei nach einem Wort zu durchsuchen und die Treffer zu zählen sind Aufgaben für denselben Befehl.",
        "`grep -c WORD FILE` gibt aus, wie viele Zeilen das Wort enthalten. Mit `>` speicherst du die Ausgabe in einer Datei.",
        "`grep -c ERROR /var/log/shop/orders.log > ~/error-count.txt`"
      ],
      [
        "Du brauchst nur die ERROR-Zeilen, davon nur eine Spalte, und jeden Namen nur einmal.",
        "Verkette Befehle mit `|`: `grep` behält die Fehlerzeilen, `cut` wählt eine Spalte, `sort` und `uniq` sortieren und entfernen Duplikate. Die Felder sind durch Leerzeichen getrennt, und der Benutzer ist Feld 5. Ein zweites `cut -d = -f 2` entfernt den Text vor dem Gleichheitszeichen.",
        "`grep ERROR /var/log/shop/orders.log | cut -d ' ' -f 5 | cut -d = -f 2 | sort | uniq > ~/error-users.txt`"
      ],
      [
        "Das jüngste Ereignis steht am Ende der Datei.",
        "Filtere mit `grep`, dann behält `tail -n 1` nur die letzte Zeile.",
        "`grep ERROR /var/log/shop/orders.log | tail -n 1 > ~/last-error.txt`"
      ],
      [
        "Zähle, wie oft jeder Code vorkommt, und sieh dir dann die größte Zahl an.",
        "`sort` stellt gleiche Zeilen nebeneinander, `uniq -c` zählt sie, `sort -rn` setzt die größte Anzahl nach vorn, und `head -n 1` behält die oberste Zeile.",
        "`grep ERROR /var/log/shop/orders.log | cut -d ' ' -f 6 | sort | uniq -c | sort -rn | head -n 1 > ~/top-code.txt`"
      ]
    ]
  },
  "pr-office-ssh": {
    t: "SSH nur aus dem Büro",
    b: "Die Sicherheitsabteilung hat bemerkt, dass SSH für das gesamte Internet offen ist. Nur das Büronetz `192.168.1.0/24` darf sich aus der Ferne anmelden, während die Website auf Port 80 öffentlich bleiben muss. Ändere die Firewall-Regeln, ohne jemanden auszusperren: Füge zuerst die neue Regel hinzu und entferne erst danach die alte.",
    s: [
      "Zeige die aktuellen Firewall-Regeln an.",
      "Füge eine Regel hinzu, die Port 22 nur aus dem Netz `192.168.1.0/24` erlaubt.",
      "Entferne die alte Regel, die Port 22 von überall erlaubt. Port 80 muss offen bleiben.",
      "Prüfe das Endergebnis."
    ],
    h: [
      [
        "Du kannst Regeln nicht sicher ändern, bevor du weißt, welche es gibt.",
        "`ufw status` listet die Regeln auf. Das Wort `numbered` dahinter setzt vor jede Regel eine Nummer.",
        "`sudo ufw status numbered`"
      ],
      [
        "Firewall-Regeln lassen sich auf ein Quellnetz beschränken.",
        "Das Muster lautet `ufw allow from NETWORK to any port PORT`.",
        "`sudo ufw allow from 192.168.1.0/24 to any port 22`"
      ],
      [
        "Eine Regel zu löschen benutzt dieselben Wörter wie das Erstellen, mit einem Wort mehr davor.",
        "`ufw delete allow PORT/tcp` entfernt die passende Regel.",
        "`sudo ufw delete allow 22/tcp`"
      ],
      [
        "Beende jede Änderung mit einem Blick auf den Endzustand.",
        "`ufw status` zeigt alle Regeln. Du solltest nur Port 80 und die Büro-Regel sehen.",
        "`sudo ufw status`"
      ]
    ]
  },
  "pr-port-conflict": {
    t: "Portkonflikt",
    b: "Nach einem Deployment weigert sich nginx zu starten, und die Website ist offline. Ein anderes Programm belegt bereits Port 80: ein Testserver, den jemand von Hand gestartet und vergessen hat. Finde ihn, entferne ihn und bring den richtigen Webserver zurück.",
    s: [
      "Versuche, nginx zu starten, und lies die Fehlermeldung.",
      "Finde heraus, welches Programm auf Port 80 lauscht.",
      "Beende den streunenden Testserver. Er gehört root.",
      "Starte nginx erneut und beweise, dass die Website antwortet."
    ],
    h: [
      [
        "Stelle zuerst den Fehler nach. Die Fehlermeldung ist dein erster Hinweis.",
        "Starte den Dienst mit `systemctl start` und sieh dir die Meldung an, die er ausgibt.",
        "`sudo systemctl start nginx`"
      ],
      [
        "Zwei Programme können nicht denselben Port benutzen. Finde heraus, wer ihn bereits belegt.",
        "`ss -tuln` listet alle lauschenden Ports auf, und die Zeile für Port 80 zeigt auch das Programm und seine PID.",
        "`sudo ss -tuln`"
      ],
      [
        "Jetzt, da du weißt, wer es ist, kannst du es entfernen.",
        "`kill PID` beendet einen Prozess. Ein Prozess, der root gehört, braucht `sudo`.",
        "`sudo kill 5100`"
      ],
      [
        "Der Port ist jetzt frei, also sollte das ursprüngliche Problem verschwunden sein.",
        "Starte den Dienst erneut und rufe dann die Seite mit `curl` ab.",
        "`sudo systemctl start nginx` und danach `curl localhost`"
      ]
    ]
  },
  "pr-team-folder": {
    t: "Der Teamordner",
    b: "Alice und Bob starten heute das Projekt Alpha. Alle ihre Dateien gehören in `/srv/projects/alpha`, doch der Ordner gehört root, sodass dort niemand etwas speichern kann. Baue ein ordentliches Team-Setup auf: eine gemeinsame Gruppe, die richtige Eigentümerschaft und die richtigen Berechtigungen. Niemand außerhalb des Teams darf die Dateien sehen.",
    s: [
      "Erstelle die Gruppe `alpha` und füge die Benutzer `alice` und `bob` hinzu.",
      "Mache `alpha` zur besitzenden Gruppe von `/srv/projects/alpha` und von allem darin, einschließlich der Unterordner.",
      "Die Gruppe soll alles im Ordner lesen und schreiben dürfen, andere Personen gar nichts (Modus 770 für alles).",
      "Sieh dir das Ergebnis mit einer ausführlichen Auflistung an, um zu beweisen, dass Eigentümer, Gruppe und Modi stimmen."
    ],
    h: [
      [
        "Ein Team ist eine Gruppe. Zuerst kommt die Gruppe, dann die Mitglieder.",
        "`groupadd` erstellt eine Gruppe und `usermod -aG GROUP USER` fügt einen Benutzer hinzu. Du brauchst für beides `sudo`, und ein `usermod` pro Person.",
        "`sudo groupadd alpha` und danach `sudo usermod -aG alpha alice` und `sudo usermod -aG alpha bob`"
      ],
      [
        "Die Dateien müssen der Gruppe gehören, nicht nur der oberste Ordner.",
        "`chgrp GROUP PATH` ändert die Gruppe, und `-R` geht durch alle Unterordner.",
        "`sudo chgrp -R alpha /srv/projects/alpha`"
      ],
      [
        "Eigentümer und Gruppe brauchen Lesen, Schreiben und Ausführen (7). Andere Personen brauchen nichts (0).",
        "Benutze `chmod -R` mit einem dreistelligen Modus, damit auch die Unterordner und die Dateien darin geändert werden.",
        "`sudo chmod -R 770 /srv/projects/alpha`"
      ],
      [
        "Beende die Arbeit mit einer Kontrolle. Eine ausführliche Auflistung zeigt Eigentümer, Gruppen und Berechtigungen.",
        "`ls -l` gibt das lange Format aus. Gib den Ordner an.",
        "`ls -l /srv/projects/alpha`"
      ]
    ]
  },
  "pr-stubborn-process": {
    t: "Der sture Prozess",
    b: "Der Server kriecht. Ein Datenjob namens `data-crunch` ist durchgedreht und frisst fast die gesamte CPU, und ein normales `kill` scheint ihn nicht zu beeindrucken. Ein zweites Programm, `report-builder`, ist ebenfalls beschäftigt, erledigt aber echte Arbeit für die Finanzabteilung und muss überleben. Entferne nur den schuldigen Prozess und prüfe, ob sich die Maschine erholt.",
    s: [
      "Finde den Prozess, der die meiste CPU verbraucht.",
      "Bitte den Prozess höflich mit einem einfachen `kill` und seiner PID (6200) aufzuhören.",
      "Prüfe, ob der Prozess noch läuft.",
      "Er ignoriert die höfliche Bitte. Erzwinge das Ende mit Signal 9 und lass `report-builder` in Ruhe.",
      "Bestätige, dass die Last auf der Maschine gesunken ist."
    ],
    h: [
      [
        "Sieh dir die laufenden Prozesse an und achte auf die CPU-Spalte.",
        "`top` zeigt die aktivsten Prozesse zuerst, und `ps aux` listet alle auf.",
        "`top` oder `ps aux`"
      ],
      [
        "Der erste Versuch ist immer der höfliche. Benutze die Nummer aus der PID-Spalte.",
        "`kill PID` sendet die normale Stopp-Anfrage (SIGTERM). Versuche es mit der PID von `data-crunch`.",
        "`kill 6200`"
      ],
      [
        "Gehe nie davon aus, dass ein kill gewirkt hat. Sieh noch einmal nach.",
        "Liste die Prozesse erneut auf und suche nach dem Namen oder der PID. `pgrep` kann nach Namen suchen.",
        "`ps aux | grep data-crunch`"
      ],
      [
        "Manche Programme ignorieren die höfliche Bitte. Linux hat ein Signal, das sich nicht ignorieren lässt.",
        "`kill -9 PID` sendet SIGKILL, das der Kernel ausführt, ohne das Programm zu fragen.",
        "`kill -9 6200`"
      ],
      [
        "Beweise, dass die Lösung funktioniert hat.",
        "`uptime` zeigt die durchschnittliche Last, und `top` zeigt wieder die aktivsten Prozesse.",
        "`uptime`"
      ]
    ]
  },
  "pr-netplan-typo": {
    t: "Der Netplan-Tippfehler",
    b: "Nach einer nächtlichen Änderung hat der Server seine Internetverbindung verloren: Er erreicht die Außenwelt nicht und kann keine Namen auflösen. Das Netzwerk ist in `/etc/netplan/01-net.yaml` konfiguriert, und jemand hat falsche Werte für das Gateway und für den DNS-Server eingetippt. Die richtige Adresse des Routers ist `192.168.1.1`, und er beantwortet auch DNS-Anfragen.",
    s: [
      "Stelle das Problem nach: Pinge `example.com` an und lies den Fehler.",
      "Lies die Netzwerk-Konfigurationsdatei.",
      "Korrigiere das Gateway: Es muss `192.168.1.1` sein.",
      "Korrigiere den DNS-Server im Abschnitt `nameservers`: Er muss ebenfalls `192.168.1.1` sein.",
      "Wende die neue Netzwerk-Konfiguration an.",
      "Beweise, dass die Verbindung wieder funktioniert: Pinge `example.com` an."
    ],
    h: [
      [
        "Sieh den Fehler mit eigenen Augen, bevor du etwas änderst.",
        "`ping` sendet ein Testpaket. Mit `-c 2` sendest du nur zwei.",
        "`ping -c 2 example.com`"
      ],
      [
        "Die Einstellungen stehen in einer Textdatei unter `/etc/netplan`.",
        "Gib die Datei mit `cat` aus und sieh dir die Zeile `gateway4` und den Abschnitt `nameservers` an.",
        "`cat /etc/netplan/01-net.yaml`"
      ],
      [
        "Eine falsche Zahl in einer Zeile. Du kannst den Text ersetzen, ohne einen Editor zu öffnen.",
        "`sed -i 's/OLD/NEW/' FILE` ersetzt Text innerhalb einer Datei. Die Datei gehört root, also brauchst du `sudo`.",
        "`sudo sed -i 's/192.168.1.254/192.168.1.1/' /etc/netplan/01-net.yaml`"
      ],
      [
        "Die Adresse des DNS-Servers hat eine Ziffer zu viel.",
        "Benutze wieder die Idee mit `sed -i`. Der falsche Wert in der Datei ist `192.168.1.11`.",
        "`sudo sed -i 's/192.168.1.11/192.168.1.1/' /etc/netplan/01-net.yaml`"
      ],
      [
        "Das Bearbeiten der Datei ändert nichts, bis das System sie erneut einliest.",
        "`netplan apply` lädt die Konfiguration und braucht Root-Rechte.",
        "`sudo netplan apply`"
      ],
      [
        "Wiederhole den Test, der am Anfang fehlgeschlagen ist.",
        "Derselbe `ping`-Befehl wie vorhin sollte jetzt funktionieren.",
        "`ping -c 2 example.com`"
      ]
    ]
  },
  "pr-lock-front-door": {
    t: "Die Haustür abschließen",
    b: "Ein Sicherheitsaudit beanstandet den SSH-Server: Der Root-Account darf sich direkt anmelden, Passwörter werden akzeptiert (Angreifer können sie also erraten), und X11-Forwarding ist an, obwohl es niemand braucht. Härte `/etc/ssh/sshd_config`, aber arbeite wie ein Profi: Lege zuerst ein Backup an und aktiviere und prüfe die Änderung am Ende.",
    s: [
      "Erstelle eine Sicherungskopie der Konfiguration als `/etc/ssh/sshd_config.bak`, bevor du etwas änderst.",
      "Verbiete direkte Root-Anmeldungen: Setze `PermitRootLogin no`.",
      "Schalte Passwort-Anmeldungen (`PasswordAuthentication no`) und X11-Forwarding (`X11Forwarding no`) ab.",
      "Starte den SSH-Dienst neu, damit er die neuen Einstellungen lädt.",
      "Prüfe, dass der SSH-Dienst wieder läuft."
    ],
    h: [
      [
        "Profis bearbeiten eine wichtige Datei nie ohne einen Weg zurück.",
        "`cp SOURCE DESTINATION` kopiert eine Datei. Der Ordner gehört root, also benutze `sudo`.",
        "`sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak`"
      ],
      [
        "Die Einstellung ist eine Zeile in der Datei, und sie steht jetzt auf `yes`.",
        "`sed -i 's/OLD/NEW/' FILE` ersetzt Text direkt in der Datei. Benutze `sudo`.",
        "`sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`"
      ],
      [
        "Zwei weitere Zeilen zum Ändern. Die Leute müssen sich dann mit ihren Schlüsseln anmelden.",
        "Führe dieselbe `sed -i`-Idee einmal für jede Einstellung aus.",
        "`sudo sed -i 's/PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config` und `sudo sed -i 's/X11Forwarding yes/X11Forwarding no/' /etc/ssh/sshd_config`"
      ],
      [
        "Ein laufender Dienst liest seine Konfiguration nur beim Start.",
        "`systemctl restart NAME` stoppt und startet einen Dienst. Der Name des SSH-Dienstes ist `ssh`.",
        "`sudo systemctl restart ssh`"
      ],
      [
        "Eine fehlerhafte Konfiguration kann den Dienst stoppen. Sieh danach immer nach.",
        "`systemctl status NAME` zeigt, ob der Dienst aktiv ist.",
        "`sudo systemctl status ssh`"
      ]
    ]
  },
  "pr-fresh-server": {
    t: "Checkliste für den neuen Server",
    b: "Heute Morgen wurde ein neuer Webserver installiert. Deine Checkliste: Er braucht zwei zusätzliche Programme (`fail2ban`, um Angreifer zu blockieren, und `htop`, um die Maschine zu beobachten), der Webserver `nginx` ist installiert, aber aus und soll nach einem Neustart von selbst starten, und die Firewall muss sicheren Webverkehr auf Port 443 erlauben.",
    s: [
      "Aktualisiere die Liste der verfügbaren Pakete.",
      "Installiere `fail2ban` und `htop`.",
      "Starte `nginx` jetzt und aktiviere es, damit es beim Booten startet.",
      "Erlaube Port 443 (HTTPS) in der Firewall.",
      "Prüfe deine Arbeit: Sieh dir die Firewall-Regeln an und stelle sicher, dass der Webserver antwortet."
    ],
    h: [
      [
        "Ein frisches System weiß noch nicht, welche Pakete in den Repositories existieren.",
        "`apt update` lädt die Paketlisten herunter. Software zu installieren braucht root.",
        "`sudo apt update`"
      ],
      [
        "Zwei Programme, ein Befehl.",
        "`apt install` akzeptiert mehrere Paketnamen hintereinander.",
        "`sudo apt install fail2ban htop`"
      ],
      [
        "Zwei verschiedene Dinge: jetzt laufen und nach dem nächsten Neustart laufen.",
        "`systemctl start NAME` startet einen Dienst jetzt, und `systemctl enable NAME` lässt ihn beim Booten starten.",
        "`sudo systemctl start nginx` und danach `sudo systemctl enable nginx`"
      ],
      [
        "Die Firewall blockiert alles, was nicht ausdrücklich erlaubt ist.",
        "`ufw allow` nimmt einen Port und ein Protokoll wie `443/tcp`.",
        "`sudo ufw allow 443/tcp`"
      ],
      [
        "Prüfe beide Ergebnisse mit zwei Befehlen.",
        "`ufw status` zeigt die Regeln, und `curl localhost` ruft die Seite vom lokalen Webserver ab.",
        "`sudo ufw status` und danach `curl localhost`"
      ]
    ]
  },
  "pr-log-watchdog": {
    t: "Der Log-Wachhund",
    b: "Die Anwendung schreibt ihre Meldungen nach `/var/log/app/app.log`, und niemand merkt es, wenn sich die Fehler häufen. Baue ein kleines Wachhund-Werkzeug: ein Skript, das eine Logdatei als Argument bekommt, die Zeilen mit `ERROR` zählt und das Problem über einen Exit-Status meldet, den andere Programme auswerten können. Danach soll das System es alle 15 Minuten ausführen.",
    s: [
      "Erstelle das Skript `~/bin/watchdog.sh`. Es nimmt die Logdatei als erstes Argument, zählt die `ERROR`-Zeilen und gibt bei mindestens einer Zeile `N errors found in FILE` aus und beendet sich mit Status 1. Sonst gibt es `clean` aus.",
      "Mache das Skript ausführbar.",
      "Führe das Skript mit `/var/log/app/app.log` aus und gib den Exit-Status mit `echo $?` aus. Es muss Fehler melden, und der Status muss 1 sein.",
      "Führe das Skript mit dem gesunden Log `/var/log/app/clean.log` aus und gib den Status aus. Es muss `clean` sagen, und der Status muss 0 sein.",
      "Plane den Wachhund für `/var/log/app/app.log` alle 15 Minuten ein."
    ],
    h: [
      [
        "Überlege zuerst die Schritte: die passenden Zeilen zählen, die Zahl mit 0 vergleichen, ausgeben und mit einem Exit-Status beenden.",
        "In einem Skript ist das erste Argument `$1`. `$(command)` speichert die Ausgabe eines Befehls in einer Variablen, `[ \"$n\" -gt 0 ]` vergleicht Zahlen innerhalb eines `if`, und `exit 1` beendet das Skript mit einem Fehlerstatus. Mit `echo -e` schreibt ein einziges `echo` mehrere Zeilen mithilfe von `\\n`.",
        "`echo -e 'n=$(grep -c ERROR \"$1\")\\nif [ \"$n\" -gt 0 ]; then\\n  echo \"$n errors found in $1\"\\n  exit 1\\nfi\\necho clean' > ~/bin/watchdog.sh`"
      ],
      [
        "Ein Skript ist nur eine Textdatei, bis du ihm die Erlaubnis zum Ausführen gibst.",
        "`chmod +x FILE` fügt die Ausführungsberechtigung hinzu.",
        "`chmod +x ~/bin/watchdog.sh`"
      ],
      [
        "Die spezielle Variable `$?` enthält den Exit-Status des letzten Befehls. Ein erfolgreicher Befehl ergibt 0.",
        "Starte das Skript mit dem Pfad des Logs als Argument und gib im nächsten Befehl `$?` aus.",
        "`~/bin/watchdog.sh /var/log/app/app.log` und danach `echo $?`"
      ],
      [
        "Ein gutes Werkzeug muss auch in dem Fall getestet werden, in dem nichts falsch ist.",
        "Wiederhole den Test mit der anderen Logdatei und frage direkt danach wieder nach `$?`.",
        "`~/bin/watchdog.sh /var/log/app/clean.log` und danach `echo $?`"
      ],
      [
        "Eine Zeitplanzeile hat fünf Zeitfelder. „Alle 15 Minuten“ schreibt man mit einer Schrittweite im Minutenfeld.",
        "Das Minutenfeld `*/15` bedeutet alle 15 Minuten. Schreibe den vollständigen Pfad des Skripts und sein Argument, und lade die Zeile mit `crontab -`.",
        "`echo \"*/15 * * * * $HOME/bin/watchdog.sh /var/log/app/app.log\" | crontab -`"
      ]
    ]
  },
  "pr-security-report": {
    t: "Der Sicherheitsbericht",
    b: "Das Serverlog `/var/log/auth.log` zeigt in der Nacht viele fehlgeschlagene SSH-Anmeldungen. Die Sicherheitsbeauftragte braucht Zahlen für ihren Bericht und möchte den schlimmsten Angreifer sperren. Arbeite mit dem Log nur über Pipelines: Lies es nicht Zeile für Zeile.",
    s: [
      "Zähle die Zeilen, die `Failed password` enthalten, und speichere die Zahl in `~/failed-count.txt`.",
      "Speichere die angreifenden IP-Adressen mit ihrer Anzahl an Versuchen in `~/attackers.txt`, den schlimmsten Angreifer zuerst.",
      "Speichere die Namen der Konten, die die Angreifer ausprobiert haben, jeden Namen einmal und sortiert, in `~/targets.txt`.",
      "Sperre den schlimmsten Angreifer in der Firewall, und sonst niemanden.",
      "Zeige die Firewall-Regeln an, um zu bestätigen, dass die Sperre aktiv ist."
    ],
    h: [
      [
        "Ein Wort kennzeichnet im Log eine fehlgeschlagene Anmeldung. Lass die Shell zählen.",
        "`grep -c TEXT FILE` zählt die passenden Zeilen. Ein Text mit Leerzeichen braucht Anführungszeichen. Speichere das Ergebnis mit `>`.",
        "`grep -c \"Failed password\" /var/log/auth.log > ~/failed-count.txt`"
      ],
      [
        "Behalte nur die fehlgeschlagenen Zeilen, schneide die Spalte mit der Adresse heraus und zähle, wie oft jede Adresse vorkommt.",
        "Die IP-Adresse ist Feld 11, wenn du die Zeile an den Leerzeichen trennst. `sort` gruppiert gleiche Zeilen, `uniq -c` zählt sie, und `sort -rn` stellt die größte Zahl nach vorn.",
        "`grep \"Failed password\" /var/log/auth.log | cut -d ' ' -f 11 | sort | uniq -c | sort -rn > ~/attackers.txt`"
      ],
      [
        "Es ist dieselbe Idee mit einer anderen Spalte derselben Zeilen.",
        "Der Kontoname ist Feld 9. Mit `sort` und `uniq` bekommst du jeden Namen einmal.",
        "`grep \"Failed password\" /var/log/auth.log | cut -d ' ' -f 9 | sort | uniq > ~/targets.txt`"
      ],
      [
        "Deine eigene Datei `attackers.txt` verrät dir, wer es ist.",
        "`ufw deny from IP` blockiert den gesamten Verkehr von einer Adresse. Es braucht `sudo`.",
        "`sudo ufw deny from 203.0.113.9`"
      ],
      [
        "Beende die Arbeit mit einer Kontrolle des Endzustands.",
        "`ufw status` listet alle Regeln auf, auch die Deny-Regel.",
        "`sudo ufw status`"
      ]
    ]
  },
  "pr-midnight-flood": {
    t: "Die Log-Flut um Mitternacht",
    b: "Jeden Morgen schlägt das Monitoring Alarm, weil die Festplatte fast voll ist, und jeden Tag schafft jemand von Hand wieder Platz. Irgendetwas füllt die Platte in der Nacht. Finde die Ursache, sorge dafür, dass es nicht wieder passiert, ohne das nächtliche Backup kaputtzumachen, und räume das Chaos auf.",
    s: [
      "Sieh dir die Plattenbelegung der ganzen Maschine an.",
      "Finde heraus, welcher Ordner unter `/var/log` am größten ist.",
      "Sieh dir die geplanten Aufgaben deines Benutzers an, um herauszufinden, was um Mitternacht läuft.",
      "Entferne die Aufgabe, die Debug-Ausgaben schreibt, aber behalte die nächtliche Backup-Aufgabe.",
      "Lösche die riesige Datei `/var/log/app/debug.log` und behalte das normale Log `app.log`.",
      "Prüfe die Platte erneut, um zu sehen, dass der freie Platz zurückkommt."
    ],
    h: [
      [
        "Beginne mit dem Gesamtbild: Wie voll ist die Platte?",
        "`df` zeigt die Belegung jeder Platte. `-h` gibt Größen in lesbarer Form aus.",
        "`df -h`"
      ],
      [
        "Eine Platte ist voll, also muss irgendein Ordner riesig sein. Miss die Ordner.",
        "`du -sh PATH` gibt die Gesamtgröße eines Ordners aus. Sieh in `/var/log` nach.",
        "`du -sh /var/log/app`"
      ],
      [
        "Ein Problem, das jede Nacht zur selben Zeit auftritt, riecht nach einer geplanten Aufgabe.",
        "`crontab -l` zeigt den Zeitplan.",
        "`crontab -l`"
      ],
      [
        "Nur eine der beiden Zeilen ist schuld. Die andere muss genau so bleiben, wie sie ist.",
        "Lade einen neuen Zeitplan, der nur die Backup-Zeile enthält: Gib die Zeile mit `echo` aus und schicke sie an `crontab -`.",
        "`echo \"30 2 * * * /opt/tools/backup.sh\" | crontab -`"
      ],
      [
        "Die außer Kontrolle geratene Datei liegt noch auf der Platte und muss weg. Pass auf, dass du nicht das nützliche Log daneben löschst.",
        "`rm` löscht eine Datei. Diese Datei gehört root, also brauchst du `sudo`.",
        "`sudo rm /var/log/app/debug.log`"
      ],
      [
        "Beweise, dass das Aufräumen funktioniert hat.",
        "Nimm denselben Befehl wie am Anfang.",
        "`df -h`"
      ]
    ]
  },
  "pr-weekend-backup": {
    t: "Der Backup-Lauf am Wochenende",
    b: "Die Datenbank-Dumps werden jede Nacht auf dem Server `db01` erstellt. Die Backup-Richtlinie verlangt, dass jemand den neuesten Dump ohne Passworteingabe auf diese Maschine holt und dass die Aufgabe sonntags von selbst läuft. Das Konto auf `db01` heißt `deploy`. Richte alles ein.",
    s: [
      "Erstelle ein SSH-Schlüsselpaar für dich.",
      "Installiere deinen öffentlichen Schlüssel auf `db01` für den Benutzer `deploy`.",
      "Liste die Dumps im Ordner `backups` auf `db01` auf, ohne eine interaktive Sitzung zu öffnen.",
      "Kopiere den neuesten Dump (den mit dem spätesten Datum) in deinen Ordner `~/backups`.",
      "Schreibe den Kopierbefehl in das ausführbare Skript `~/bin/pull-backup.sh`.",
      "Plane das Skript für jeden Sonntag um 03:00 Uhr ein."
    ],
    h: [
      [
        "Anmeldungen ohne Passwort verwenden ein Schlüsselpaar statt eines Passworts.",
        "`ssh-keygen` erzeugt das Paar. Wähle den modernen Typ `ed25519`.",
        "`ssh-keygen -t ed25519`"
      ],
      [
        "Der Server muss deinen öffentlichen Schlüssel kennen, bevor er dich hereinlässt.",
        "`ssh-copy-id user@host` kopiert den öffentlichen Schlüssel auf den Server.",
        "`ssh-copy-id deploy@db01`"
      ],
      [
        "Du kannst einen einzelnen Befehl an die entfernte Maschine schicken und dessen Ausgabe zurückbekommen.",
        "Schreibe den Befehl hinter die Adresse: `ssh user@host COMMAND`. Der Ordner heißt `backups` und liegt im Home-Ordner von `deploy`.",
        "`ssh deploy@db01 ls backups`"
      ],
      [
        "Sieh dir die Daten in den Dateinamen an. Der neueste Dump hat das höchste Datum.",
        "`scp user@host:REMOTE_PATH LOCAL_PATH` kopiert eine Datei von einer entfernten Maschine auf deine.",
        "`scp deploy@db01:backups/db-2026-12-10.sql ~/backups/`"
      ],
      [
        "Ein Cron-Job startet ein Programm, also muss der Befehl in einem Skript stehen, das allein laufen kann.",
        "Schreibe die Zeile mit `echo` in die Datei und gib der Datei danach mit `chmod +x` die Ausführungsberechtigung.",
        "`echo 'scp deploy@db01:backups/db-2026-12-10.sql ~/backups/' > ~/bin/pull-backup.sh` und danach `chmod +x ~/bin/pull-backup.sh`"
      ],
      [
        "Von den fünf Zeitfeldern ist das letzte der Wochentag, und der Sonntag ist 0.",
        "Das Muster lautet `minute hour * * weekday`, gefolgt vom vollständigen Pfad des Skripts.",
        "`echo \"0 3 * * 0 $HOME/bin/pull-backup.sh\" | crontab -`"
      ]
    ]
  },
  "pr-moving-day": {
    t: "Umzugstag",
    b: "Die Firma möchte die Website auf Port 8080 statt auf Port 80 haben, weil Port 80 für einen neuen Load Balancer gebraucht wird. Du musst nginx umziehen, mit allem fertigwerden, was im Weg steht, die Firewall anpassen und beweisen, dass die Seite auf dem neuen Port antwortet.",
    s: [
      "Ändere den Port in `/etc/nginx/nginx.conf` von 80 auf 8080.",
      "Starte nginx neu und lies, was passiert.",
      "Finde das Programm, das Port 8080 schon benutzt, und entferne es. Ein normales `kill` reicht nicht.",
      "Starte nginx noch einmal. Es muss auf Port 8080 laufen.",
      "Öffne Port 8080 in der Firewall und schließe Port 80.",
      "Beweise, dass die Website auf Port 8080 antwortet."
    ],
    h: [
      [
        "Die Portnummer steht in einer Zeile der nginx-Konfiguration.",
        "Nimm `sed -i 's/OLD/NEW/' FILE`. Die Zeile lautet `listen 80;`, und die Datei gehört root, also nimm `sudo`.",
        "`sudo sed -i 's/listen 80;/listen 8080;/' /etc/nginx/nginx.conf`"
      ],
      [
        "Ein Neustart lässt den Dienst seine neue Konfiguration lesen. Achte auf die Meldung.",
        "`systemctl restart NAME` startet einen Dienst neu.",
        "`sudo systemctl restart nginx`"
      ],
      [
        "Jemand anderes sitzt auf dem neuen Port. Finde heraus, wer, und merke dir die PID.",
        "`ss -tuln` zeigt, wer auf welchem Port lauscht. Ein Programm, das `kill` ignoriert, braucht `kill -9`, und eines, das root gehört, braucht zusätzlich `sudo`.",
        "`sudo ss -tuln` und danach `sudo kill -9 5900`"
      ],
      [
        "Der Port ist jetzt frei, also sollte derselbe Neustart funktionieren.",
        "Führe den Neustart-Befehl noch einmal aus.",
        "`sudo systemctl restart nginx`"
      ],
      [
        "Die Firewall-Regeln müssen dem Umzug folgen.",
        "`ufw allow PORT/tcp` öffnet einen Port, und `ufw delete allow PORT/tcp` entfernt die alte Regel.",
        "`sudo ufw allow 8080/tcp` und danach `sudo ufw delete allow 80/tcp`"
      ],
      [
        "Ein Webserver ist nur dann in Ordnung, wenn er wirklich antwortet.",
        "`curl` ruft eine Seite ab. Setze den Port hinter den Hostnamen, getrennt durch einen Doppelpunkt.",
        "`curl localhost:8080`"
      ]
    ]
  },
  "pr-dead-hand": {
      "t": "Operation Tote Hand",
      "b": "## 23:14 · Vierzig Meter unter dem Mount Calder\n\nSeit vierzig Jahren folgt der Bunker einer einzigen Regel: Wird es an der Oberfläche dunkel, antworten die Maschinen für uns. Das System heißt **PERIMETER**. Seine stille Aufgabe ist es, die Radar- und Satellitensensoren zu lesen. Seine furchtbare Aufgabe ist diese: Melden die Sensoren einen Erstschlag und antwortet zehn Minuten lang niemand im Kontrollraum, gibt PERIMETER die Vergeltungsschlüssel von selbst frei. Die Besatzung nennt es die **Tote Hand**.\n\nHeute Nacht ist die Besatzung fort. Ein Schneesturm hat bei Sonnenuntergang die Straße versiegelt, die Tagschicht ist nach Hause gegangen, und die Nachtschicht ist nie angekommen. Du bist der letzte Administrator im Berg, angemeldet auf `perimeter-01` mit deinem eigenen Konto und mit `sudo`.\n\nUm 22:51 färbte sich die Alarmtafel rot: fünf Objekte im Anflug. Um 22:58 starb das Überwachungs-Dashboard. Um 23:09 hast du verstanden, warum. Eine Gruppe, die sich **ECLIPSE** nennt, steckt seit gestern in der Maschine. Sie haben Hintertüren geöffnet, einen Countdown im Scheduler versteckt, einen Wurm eingeschleust, den Tresor mit den Autorisierungsschlüsseln verschlüsselt und die Sensoren mit falschen Daten gefüttert. Schlägt die Uhr Mitternacht, wird die Tote Hand jede Lüge glauben, die man ihr erzählt.\n\nEs gibt keine Telefonleitung, keine Verstärkung und kein Internet. Niemand kommt. Alles, was dir bleibt, ist dein Wissen, die `man`-Seiten und eine saubere Maschine, die du noch erreichen kannst: den Schwesterserver `db01`. Irgendwo auf einem dunklen Bildschirm zitiert sich ein alter Film selbst: ein seltsames Spiel, bei dem der einzige Gewinnzug darin besteht, nicht mitzuspielen. Du willst das Gegenteil beweisen.\n\n## Was du sicher weißt\n\n- **Die Besetzungsliste.** Die einzigen legitimen Konten sind `root`, dein eigenes Konto, `alice`, `bob`, `operator` und `www-data`. Jedes andere Konto ist feindlich.\n- **Das Netzwerk.** SSH darf nur aus dem Büronetz `192.168.1.0/24` und vom Bastion-Host `10.0.0.5` (genau diese eine Adresse) erreichbar sein. Die öffentliche Website läuft auf Port 80. Sonst darf nichts für die Welt offen sein.\n- **Der Zeitplan.** Zwei Cron-Jobs gehören hierher: `/opt/perimeter/heartbeat.sh` alle 5 Minuten und `/opt/perimeter/rotate-logs.sh` jeden Tag um 03:00 Uhr. Jeder andere Eintrag stammt von ECLIPSE.\n- **Die Prozesse.** Der einzige echte Wächter ist `perimeter-monitor`, und er muss noch laufen, wenn du fertig bist. Alles, was aus dem Ordner `/tmp/.x` läuft, ist der Wurm, und der Wurm ignoriert das höfliche Stoppsignal.\n- **Der Schwesterserver.** `db01` hält die einzige unversehrte Kopie des Tresors. Dort meldest du dich als Benutzer `deploy` mit einem SSH-Schlüssel an (ein Passwort gibt es nicht), und die Kopie ist die Datei `backups/vault-launch-codes.db`. Die Kopien in `/var/backups/vault` hat ECLIPSE ebenfalls verschlüsselt.\n\n## Was du vermutest\n\n- ECLIPSE ist ein einziges Mal hereingekommen, mit einem Passwort, über ein Konto, das es nicht geben dürfte, von einer Adresse außerhalb beider erlaubten Netze. Dieser eine erfolgreiche Login steht in `/var/log/auth.log`, versteckt zwischen Hunderten gescheiterter Rateversuche, und der lauteste Rater ist nicht unbedingt derjenige, der hineingekommen ist.\n- Ihr Startprozess wird von einem Watchdog wiederbelebt, sobald er stirbt. Überlege dir genau, in welcher Reihenfolge du Dinge beendest.\n- Sie haben einen Webserver auf einem seltsamen Port und eine Remote-Shell auf einem anderen geöffnet, um nach Hause zu funken. Sie haben den SSH-Server aufgeweicht, einen Schlüssel in deine eigene `authorized_keys` geschmuggelt und den Tresor für alle offen gelassen.\n- Der Alarm auf der Tafel ist nur echt, wenn die beiden unabhängigen Sensoren übereinstimmen. Ihre Logs liegen in `/var/log/perimeter`.\n- Alles, was ECLIPSE hinterlassen hat, ist Beweismaterial. Generäle und Gerichte werden danach fragen, also kopiere es, bevor du es zerstörst. Bewahre alle Beweise und deine Notizen in `~/incident` auf (lege den Ordner an).\n\n## Die Regeln des Raums\n\n- Wer zerstört, was hierher gehört, hat verloren: Ein legitimes Konto, ein legitimer Prozess, Cron-Job oder Schlüssel, den du entfernst, geht gegen dich.\n- Die Ziele unten müssen nicht in der aufgeführten Reihenfolge erledigt werden, aber manche Handlungen lassen sich nicht rückgängig machen: Denke nach, bevor du etwas löschst.\n- Beurteilt wird der Endzustand der Maschine. Sobald jedes Ziel abgehakt ist, ist der Berg sicher.\n- Es gibt keine Hinweise. Jeder Befehl des Labors steht dir zur Verfügung, und die Antworten liegen auf der Maschine.\n\nDie Stille im Berg ist sehr laut. Es ist 23:14 Uhr.",
      "s": [
          "Lege den Ordner `~/incident/evidence` an. Finde den einen erfolgreichen SSH-Login, der von außerhalb der beiden erlaubten Netze kam, und schreibe diese Adresse (nur die Adresse) in `~/incident/attacker-ip.txt`.",
          "Beurteile den Alarm anhand der Sensor-Logs in `/var/log/perimeter`: Enthalten `radar.log` und `satellite.log` gleich viele `CONTACT`-Zeilen, lautet der Alarm `ALERT CONFIRMED`, andernfalls `FALSE ALARM`. Schreibe das richtige Urteil (genau diese Wörter) in `~/incident/verdict.txt`.",
          "Vernichte den Wurm: jeden Prozess, der aus `/tmp/.x` läuft. Alles andere muss weiterlaufen, allen voran `perimeter-monitor`.",
          "Stoppe `perimeter-launchd` und seinen Watchdog `perimeter-watchdog` endgültig, und lass `perimeter-monitor` am Leben.",
          "Räume den Zeitplan auf: Behalte die beiden legitimen Cron-Jobs genau so, wie sie sind, entferne jeden anderen Eintrag und lösche den versteckten Ordner, auf den einer der Einträge zeigt.",
          "Sichere die Logikbombe `/opt/perimeter/launch.sh` als Beweismittel, indem du sie nach `~/incident/evidence/launch.sh` kopierst, und sorge dann dafür, dass das Original nie wieder laufen kann (niemand darf es ausführen können, oder es ist gelöscht).",
          "Entferne das feindliche Konto samt seinem Home-Ordner und seiner sudo-Mitgliedschaft. Jedes legitime Konto muss erhalten bleiben.",
          "Säubere deine eigene Datei `~/.ssh/authorized_keys`: Entferne den Schlüssel, der nicht dir gehört, behalte deinen und lass die Datei mit den strengen Rechten zurück, die SSH verlangt (Modus 600).",
          "Härte `/etc/ssh/sshd_config`: kein Root-Login, keine Passwort-Logins und keine leeren Passwörter, während Schlüssel-Logins erlaubt bleiben. Der laufende SSH-Dienst muss die neuen Einstellungen verwenden.",
          "Baue die Firewall neu auf: Der einzige Port, der für alle offen ist, ist 80, SSH (Port 22) ist nur aus dem Büronetz und von der Bastion-Adresse erlaubt, der Angreifer ist gesperrt, keine anderen Regeln bleiben übrig, und auf dem Remote-Shell-Port, den ECLIPSE geöffnet hat, lauscht nichts mehr.",
          "Repariere nginx: Entferne die zweite Seite, die ECLIPSE in `/etc/nginx/nginx.conf` eingetragen hat, starte den Dienst so neu, dass er nur auf Port 80 lauscht, und beweise, dass die echte Seite antwortet.",
          "Rette den Tresor. Kopiere zuerst die Erpressernotiz aus `/srv/vault` nach `~/incident/evidence/RANSOM-NOTE.txt`. Hole dann die saubere Datenbank von `db01` und baue `/srv/vault` so wieder auf, dass er nur die Datei `launch-codes.db` enthält, wobei der Ordner im Modus 700 und die Datei im Modus 600 steht, beide im Besitz von root.",
          "Schreibe den Bericht für den Kommandanten in `~/incident/report.txt`. Er muss die IP-Adresse des Angreifers, das feindliche Konto, das Logikbomben-Skript und die beiden Ports nennen, die ECLIPSE geöffnet hat."
      ],
      "h": []
  }
};
