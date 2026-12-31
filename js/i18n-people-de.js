/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 11 in German. s: per step what the customer says, then three times [answer, reaction, note], in the order of srv-people.js.
export default {
  'ppl-intro': { t: 'Niemand ruft an, weil alles in Ordnung ist', b: `Du hast gelernt, Server zu reparieren. In diesem Kapitel geht es um die andere Hälfte des Berufs. An einem guten Tag ruft dich niemand an. Die Leute rufen an, wenn sie nicht arbeiten können, wenn sie spät dran sind oder wenn sie fürchten, dass sie selbst schuld sind. Der Ton, den du hörst, gilt oft gar nicht dir. Er gilt den letzten zwei Stunden ihres Tages.

Schwierige Kunden haben etwas gemeinsam: Sie wollen **verstanden** werden, bevor sie Hilfe wollen. Wenn du den ersten Teil auslässt, wiederholen sie ihn, nur lauter. Ein Satz genügt. Sag mit deinen eigenen Worten, was nicht stimmt und was das für sie bedeutet, und dann, was du tust und wann sie wieder von dir hören.

## Drei Werkzeuge, die immer passen

- **Wiederholen.** „Der Shop steht, und der Newsletter ging vor zehn Minuten raus.“ Jetzt wissen sie, dass du zugehört hast.
- **Eine Zeit nennen.** „Ich rufe Sie um halb wieder an, auch wenn es nichts Neues gibt.“ Und dann tust du es.
- **Einen Weg anbieten.** Wenn du Nein sagen musst, dann zur Bitte und nicht zum Bedarf: „Root kann ich Ihnen nicht geben, aber diesen Ordner schon.“

In den Gesprächen dieses Kapitels wählst du, was du sagst. Den perfekten Satz gibt es nicht, und mehrere Antworten sind in Ordnung. Manche schaden, und du siehst dann, warum. In den zwei Szenarien am Ende tust du beides zugleich: mit einem Menschen reden **und** den Server reparieren. So ist dieser Beruf.` },
  'ppl-angry': { t: 'Die, die schreit', b: 'Der Newsletter des Shops ging um neun an alle Kunden. Um zehn nach neun antwortete der Shop nicht mehr. Dana aus dem Marketing ist am Telefon, und sie sagt nicht Hallo.', w: 'Dana, Marketing', s: [
    ['Vierzigtausend Leute klicken gerade auf einen toten Link! Ich habe euch diesen Newsletter vor ZWEI WOCHEN angekündigt! Liest in eurer Abteilung irgendjemand E-Mails?',
      ['Beruhigen Sie sich bitte erst einmal, dann können wir wie Erwachsene darüber reden.', 'Sagen Sie mir nicht, dass ich mich beruhigen soll!', 'Von diesem Satz hat sich noch nie jemand beruhigt. Er sagt: Dein Gefühl ist das Problem, und nicht der Shop.'],
      ['Vierzigtausend Leute und ein toter Shop. Ich verstehe. Ich bin schon auf dem Server, bleiben Sie gern dran.', 'Ja. Gut. Ich bleibe dran.', 'Du hast wiederholt, was ihr wichtig ist, und du hast schon angefangen. Sie muss nicht mehr schreien.'],
      ['Könnten Sie dafür bitte ein Ticket aufmachen? Dann landet es beim richtigen Team.', 'Ein TICKET? Schön. Und was passiert, bis das jemand liest?', 'Tickets sind richtig, und zu einer anderen Zeit gäbe sie dir sogar recht. Im Moment klingt es wie eine zugeschlagene Tür.']],
    ['Also, was ist es? Dauert es fünf Minuten oder fünf Stunden? Ich muss meiner Chefin etwas sagen.',
      ['In fünf Minuten läuft er wieder, das verspreche ich Ihnen. Sagen Sie das Ihrer Chefin.', 'Fünf Minuten. Das schreibe ich mir auf.', 'Das weißt du noch nicht. In sechs Minuten wurde sie zweimal im Stich gelassen.'],
      ['Das kann ich noch nicht sagen. Im Moment kann es alles sein, sogar die Hardware.', 'Alles. Wunderbar.', 'Es ist ehrlich. Aber sie braucht einen Satz für ihre Chefin, und das ist keiner.'],
      ['Ich weiß es noch nicht. Um 9:25 Uhr sage ich Ihnen, was es ist, und genau das können Sie Ihrer Chefin versprechen.', '9:25 Uhr. Damit kann ich arbeiten.', 'Wenn du die Reparatur nicht versprechen kannst, dann versprich die nächste Nachricht. Die hast du immer selbst in der Hand.']],
    ['Er läuft wieder. Ich sehe Bestellungen reinkommen. Und warum hat vor zwei Wochen niemand meine E-Mail angesehen?',
      ['Wahrscheinlich, weil Sie sie nicht an die richtige Adresse geschickt haben.', 'Ich habe sie an die Adresse auf EURER Seite geschickt!', 'Du rätst, und es geht um Schuld. Dabei kam das Gespräch gerade zu einem guten Ende.'],
      ['Ich weiß es nicht, und es tut mir leid. Ich finde es heraus und schreibe Ihnen bis morgen Mittag.', 'Okay. Danke, dass Sie keine Ausreden suchen.', 'Du gibst es zu, ohne einen Grund zu erfinden, und du nennst ihr eine Zeit. So kommt Vertrauen zurück.'],
      ['Das tut mir leid. Wir bekommen hier sehr viele E-Mails.', 'Ich auch.', 'Eine Entschuldigung mit angehängter Ausrede. Sie hört die Ausrede.']]] },
  'ppl-afraid': { t: 'Der, der Angst hat', b: 'Milan hat am Montag angefangen. Er schreibt dir privat und nicht im Kanal des Teams: „Hast du kurz Zeit? Es ist dringend. Bitte sag es noch niemandem.“', w: 'Milan, erste Woche', s: [
    ['Ich wollte einen Ordner mit Logs löschen und habe rm -r im falschen Fenster getippt. Ich glaube, es war der echte Server. Ich habe Strg+C gedrückt, aber ich weiß nicht, was weg ist. O Gott. Die werfen mich raus.',
      ['Wie kann man denn so etwas machen? Das lernt doch jeder als Erstes!', '(er schreibt nichts mehr)', 'Er weiß es längst. Jetzt hat er auch noch Angst vor dir und wird dir weniger erzählen.'],
      ['Danke, dass du es mir gleich sagst. Tipp nichts mehr in das Fenster. Welcher Ordner war es?', 'In /srv/shop. Ich glaube, uploads. Das Fenster ist noch offen.', 'Ein Dank, eine Anweisung, eine Frage. Angst wird kleiner, wenn es etwas zu tun gibt.'],
      ['Mach dir keine Sorgen, es wird schon nichts Schlimmes passieren.', 'Bist du sicher? Ich weiß ja nicht einmal, was ich gelöscht habe.', 'Nett, aber du weißt es nicht. Eine Anweisung hätte ihm mehr geholfen als Trost.']],
    ['Soll ich die Dateien von meinem Laptop zurückkopieren? Da habe ich eine ältere Kopie. Vielleicht merkt es dann niemand.',
      ['Gute Idee, aber mach schnell, bevor es jemand aus dem Team sieht.', 'Okay ... ich kopiere.', 'Alte Dateien über die echten, und ein Geheimnis zwischen euch beiden. Jetzt gibt es zwei Probleme.'],
      ['Nein, fass jetzt bitte nichts mehr an.', 'Okay. Ich fasse nichts an.', 'Die richtige Anweisung. Er wüsste auch gern, was stattdessen passiert.'],
      ['Nein, lass es. Wir haben ein Backup von heute Nacht. Ich hole es zurück, und du schaust zu, wie das geht.', 'Es gibt ein Backup? Es gibt ein BACKUP. Okay. Ich schaue zu.', 'Ein klares Nein, ein Ausweg, und er lernt etwas. Eine Wiederherstellung, bei der man mit klopfendem Herzen zugesehen hat, vergisst man nicht.']],
    ['Alles ist wieder da. Muss ich es den anderen sagen?',
      ['Nein, das bleibt unter uns. Es fehlt ja nichts mehr.', 'Danke. Wirklich.', 'Es fühlt sich freundlich an. Aber der Prompt des echten Servers sieht immer noch aus wie der des Testservers, und nächste Woche passiert es jemand anderem.'],
      ['Ja, und ich bin dabei. Es geht nicht um dich, es geht um zwei Fenster, die gleich aussehen. Das können wir ändern.', 'Zwei Fenster, die gleich aussehen. Ja. Das stimmt eigentlich.', 'Aus einem Geständnis machst du eine Verbesserung. Wer das einmal erlebt, meldet den nächsten Fehler sofort.'],
      ['Ja. Über so etwas muss hier jeder einen Bericht schreiben, das ist die Regel.', 'Okay. Ich schreibe einen.', 'Korrekt. Es klingt nach Strafe, obwohl es die nützlichste Seite der Woche sein könnte.']]] },
  'ppl-knows': { t: 'Der, der es besser weiß', b: 'Viktor ist Entwickler bei einer Partnerfirma. Sein Programm erreicht euren Datenbankserver `db` auf Port 5432 nicht. Die Ursache hat er schon gefunden, schreibt er.', w: 'Viktor, Partnerfirma', s: [
    ['Eure Firewall blockiert uns. Das ist offensichtlich. Bitte führt ufw disable auf dem Datenbankserver aus, dann können wir endlich weiterarbeiten.',
      ['Ist das Ihr Ernst? Niemand, der sich auskennt, würde das tun.', 'Ich mache das seit fünfzehn Jahren.', 'Es wäre Wahnsinn. Aber jetzt geht es um seine Ehre und nicht mehr um Port 5432.'],
      ['Es kann die Firewall sein. Was genau sagt Ihr Programm, und von welcher Adresse kommt es?', 'Connection refused. Von 10.8.0.14.', 'Du nimmst seine Theorie ernst und fragst nach Tatsachen. Die wichtigste hat er dir gerade genannt.'],
      ['Die Firewall bleibt an, egal was ist. Das sind bei uns die Regeln.', 'Dann werden wir nie fertig.', 'In der Sache richtig. Aber jetzt redet ihr über Regeln, und erfahren hast du nichts.']],
    ['Und? Haben Sie sie abgeschaltet?',
      ['Nicht nötig. „Refused“ heißt, dass etwas geantwortet hat. Unsere Firewall würde schweigen. Ich prüfe den Dienst.', 'Hm. Stimmt. Ein verworfenes Paket wäre ein Timeout gewesen.', 'Ein Grund, den er selbst prüfen kann. Er denkt jetzt mit dir und nicht mehr gegen dich.'],
      ['Nein, und ich werde es auch nicht tun. Hören Sie bitte auf, mich danach zu fragen.', 'Dann spreche ich mit Ihrer Chefin.', 'Er hat gefragt, weil er nichts von dir gehört hat. Jetzt warten zwei Leute auf eine Antwort.'],
      ['Ich suche noch.', 'Natürlich.', 'Es stimmt. Ein Satz mehr darüber, was du dir ansiehst, hätte nichts gekostet.']],
    ['Es geht. Was war es?',
      ['Nicht die Firewall, wie ich Ihnen von Anfang an sage.', 'Das haben Sie nicht von Anfang an gesagt.', 'Damit hat er übrigens recht. Und selbst wenn: Für diesen Satz hat sich noch nie jemand bedankt.'],
      ['Es läuft wieder, das ist die Hauptsache.', 'Ich wüsste es trotzdem gern.', 'Er hat ehrlich gefragt. Leute wie er sind gute Verbündete, wenn sie eine Antwort bekommen.'],
      ['Die Datenbank hat nur auf ihrer eigenen Adresse gelauscht. Ihr „refused“ hat uns auf die Spur gebracht.', 'Ha. Dann war ich wenigstens nützlich. Danke, das ging schnell.', 'Die Ursache in einem Satz, und ein Teil des Verdienstes geht an ihn. Nächstes Mal schickt er dir gleich die genaue Meldung.']]] },
  'ppl-no': { t: 'Wie man Nein sagt', b: 'Priya baut die Website. Sie ist freundlich, sie ist schnell, und sie hat eine Bitte, die du nicht erfüllen kannst.', w: 'Priya, Webdesign', s: [
    ['Hallo! Könntest du mir einfach das Root-Passwort geben? Ich muss jeden Tag ein paar Bilder ändern und will dich nicht jedes Mal stören.',
      ['Klar, das ist für uns beide einfacher. Ich schicke es dir im Chat.', 'Du bist der Beste!', 'Ein Passwort für alles, wegen ein paar Bildern, in einem Chat, der es jahrelang aufhebt.'],
      ['Root kann ich nicht herausgeben, an niemanden. Aber du brauchst es auch nicht. Ist es immer der Ordner mit den Bildern?', 'Ja, nur Bilder. Manchmal das Banner, aber das liegt auch dort.', 'Nein zur Bitte, Ja zum Bedarf, und eine Frage, die das Problem klein macht.'],
      ['Nein, das geht leider nicht.', 'Oh. Okay. Dann muss ich dir jeden Tag schreiben.', 'Klar und höflich. Aber ihr Problem ist noch da, und morgen ist es deins.']],
    ['Und wie würde das gehen? Ich will dafür wirklich nicht Linux lernen.',
      ['Dann muss es eben jemand machen, der sich damit auskennt.', 'Das war nicht sehr nett.', 'Sie will nur ihre Arbeit machen. Niemand muss deinen Beruf lernen, um seinen eigenen ausüben zu dürfen.'],
      ['Du bekommst ein eigenes Login und darfst in diesem einen Ordner schreiben. Dein Upload-Programm bleibt, wie es ist.', 'Ich ziehe die Bilder also einfach rein, wie bisher? Perfekt.', 'Du erklärst, wie es für sie aussieht, und nicht, wie es funktioniert. Mehr wollte sie nicht wissen.'],
      ['Ich setze die Gruppe des Ordners und den Modus 2775, dann erledigt deine umask den Rest.', 'Ich habe „Ordner“ verstanden.', 'Alles daran ist richtig. Nichts davon war für sie.']],
    ['Es klappt! Noch etwas: Mein Kollege Tom braucht das auch. Kann er einfach mein Login benutzen?',
      ['Ja, wenn du ihm vertraust. Es ist dein Login, das entscheidest du.', 'Tue ich. Danke!', 'In einem halben Jahr löscht jemand den falschen Ordner, und im Log steht, dass es Priya war.'],
      ['Nein, das ist nicht erlaubt.', 'Na gut, ich sage es ihm.', 'Die richtige Antwort, ohne den Grund und ohne einen Weg für Tom.'],
      ['Lieber nicht: Dann sieht niemand mehr, wer was geändert hat. Tom bekommt sein eigenes, das dauert zwei Minuten.', 'Leuchtet ein. Ich schicke ihn zu dir.', 'Ein Satz Begründung, und der gute Weg ist auch noch der bequeme.']]] },
  'ppl-mistake': { t: 'Du warst es', b: 'Um acht hast du „alte“ Regeln aus der Firewall entfernt. Seitdem erreicht die Filiale in Leeds den Dateiserver nicht mehr. Karen, die die Filiale leitet, ist am Telefon. Du hast gerade begriffen, dass es deine Änderung war.', w: 'Karen, Filiale Leeds', s: [
    ['Hier sitzen vierzehn Leute vor einer Fehlermeldung. Wurde bei euch irgendetwas geändert?',
      ['Nicht, dass ich wüsste. Vielleicht liegt es an Ihrer Internetverbindung.', 'Dann rufe ich unseren Anbieter an. Das kostet den ganzen Vormittag.', 'Du weißt es sehr wohl. Es steht im Log, mit deinem Namen, und dieser Satz kostet sie einen Vormittag.'],
      ['Heute früh wurde etwas geändert, ja. Ich sehe es mir an.', 'Es wurde etwas geändert. Von wem?', 'Die halbe Wahrheit. Nach der anderen Hälfte wird sie fragen, und dann klingt sie schlimmer.'],
      ['Ja, von mir. Um acht habe ich eine Regel entfernt, die Sie brauchen. Ich setze sie wieder ein, das dauert zwei Minuten.', 'Okay. Danke, dass Sie es einfach sagen. Wir warten.', 'Was, wer, und was jetzt geschieht. Es kostet dich zehn unangenehme Sekunden und danach nichts mehr.']],
    ['Es geht wieder. Aber ich muss vierzehn Leuten erklären, warum sie eine Stunde verloren haben.',
      ['Sagen Sie ihnen, es gab ein technisches Problem.', 'Das soll ich ihnen also sagen.', 'Sie hat verstanden, dass du ihr beim nächsten Mal dasselbe erzählen würdest.'],
      ['Es tut mir leid. Sagen Sie, dass es ein Fehler bei der Wartung war, dass er behoben ist und dass keine Dateien verloren sind.', 'Das ist ein Satz, den ich brauchen kann. Keine Dateien verloren, gut.', 'Eine Entschuldigung, ohne „aber“, und Worte, die sie weitergeben kann.'],
      ['Es tut mir so, so leid, das ist mir noch nie passiert, ich fühle mich furchtbar.', 'Ist schon gut. Könnten wir jetzt weiterarbeiten?', 'Jetzt muss sie dich trösten. Eine ehrliche Entschuldigung ist mehr wert als drei.']],
    ['Und wer sagt mir, dass das nächste Woche nicht wieder passiert?',
      ['Ich bin in Zukunft vorsichtiger mit solchen Änderungen, das verspreche ich.', 'Hm.', 'Ein Wunsch und keine Maßnahme. Vorsichtig warst du heute früh auch.'],
      ['Ab jetzt teste ich solche Änderungen mit einem von Ihnen am Telefon, und die alten Regeln hebe ich eine Woche auf.', 'Dann rufen Sie mich an. Ich bin ab sieben da.', 'Eine Änderung, die die Ursache betrifft und die sie selbst überprüfen kann.'],
      ['Das kann niemand garantieren. Netzwerke sind heutzutage einfach sehr kompliziert.', 'Bis acht Uhr war das Netzwerk in Ordnung.', 'Damit hat sie recht.']]] },
  'ppl-sc-shop': { t: 'Szenario: Sie steht hinter dir', b: 'Seit dem Mittag kann kein Kunde die Website des Shops öffnen, obwohl der Webdienst läuft. Am Mittag hat ein Kollege die Firewall „aufgeräumt“. Dana aus dem Marketing hat diesmal nicht angerufen. Sie ist herübergekommen und steht mit einer Tasse Kaffee hinter deinem Stuhl. Tu beides zugleich: Rede mit ihr, und bring die Website zurück. So ist dieser Beruf.',
    g: ['Bring das Gespräch zu einem guten Ende, ohne Schaden anzurichten.', 'Öffne den Port der Website (80/tcp) wieder in der Firewall. Der Port für SSH bleibt offen, und es kommt kein anderer dazu.', 'Beweise, dass die Kunden durchkommen: `nc -zv 192.168.1.50 80`.'], w: 'Dana, Marketing', s: [
    ['Hier passiert es also. Ich will nicht stören. Aber die Kampagne läuft seit elf. Wie schlimm ist es?',
      ['Könnten Sie bitte draußen warten? Ich kann mich nicht konzentrieren, wenn jemand zusieht.', 'Oh. Natürlich. Ich bin an meinem Platz.', 'Das darfst du sagen. Mit einer Uhrzeit, zu der du vorbeikommst, wäre es freundlich gewesen.'],
      ['Die Website ist weg, die bisherigen Bestellungen sind sicher. Geben Sie mir fünf Minuten, dann sage ich Ihnen, was es ist.', 'Die Bestellungen sind sicher. Das ist das Wichtigste.', 'Was nicht geht, was sicher ist, und wann sie mehr hört. Das ist eine vollständige Nachricht.'],
      ['Schlimm. Wenn das so weitergeht, war die ganze Kampagne umsonst.', 'Umsonst?! Ich muss meine Chefin anrufen.', 'Du hast es größer gemacht, als du es kennst, und jetzt kommt auch noch ihre Chefin.']],
    ['Was tippen Sie da? Ist das gefährlich?',
      ['Ich sehe mir die Firewall an. Am Mittag hat jemand aus Versehen die Tür der Website zugemacht.', 'Eine zugemachte Tür? Das klingt nach etwas, das man wieder aufmachen kann.', 'Ein Satz, den sie weitergeben kann, ohne ein einziges Fachwort.'],
      ['Ich habe sudo ufw status eingegeben, und jetzt lese ich die Ausgabe.', 'Verstehe. Eigentlich nicht.', 'Wahr und kurz. Gefragt hat sie, weil sie sich Sorgen macht, und nicht wegen des Befehls.'],
      ['Ja, sehr. Eine falsche Taste, und alles ist vorbei. Reden Sie also besser nicht mit mir.', '...', 'Es ist nicht gefährlich, und diese Geschichte erzählt sie in der Kantine.']],
    ['Sie ist wieder da! Ich könnte Sie umarmen. Passiert das nächste Woche wieder?',
      ['Ich hoffe nicht! Aber bei Computern weiß man ja nie.', 'Sie hoffen?', 'Sie hat die beste Frage des Tages gestellt, und darauf gibt es eine echte Antwort.'],
      ['Es kann passieren. Aber ab heute testen wir die Website nach jeder Änderung an der Firewall.', 'Nach jeder Änderung. Das klingt gut.', 'Du versprichst nicht, was du nicht versprechen kannst. Du nennst eine Maßnahme, und sie betrifft die Ursache.'],
      ['Nein, eigentlich nicht. Das war heute eine Ausnahme.', 'Gut. Glaube ich.', 'Das wäre der richtige Moment gewesen, um zu sagen, warum, und was sich ändert.']]] },
  'ppl-sc-rights': { t: 'Szenario: Genau dieser Ordner', b: 'Priya und Tom aus dem Webdesign müssen Bilder in `/srv/web/images` ändern. Priya fragt wieder nach dem Root-Passwort, weil es schneller ginge. Im Ordner daneben liegt die Kundenliste. Rede mit ihr, und richte es so ein, dass beide arbeiten können und niemand mehr darf als nötig. Die Konten `priya` und `tom` gibt es schon.',
    g: ['Bring das Gespräch zu einem guten Ende, ohne Schaden anzurichten.', 'Lege die Gruppe `webteam` an, mit `priya` und `tom` als Mitgliedern.', 'Gib den Ordner `/srv/web/images` der Gruppe `webteam`, mit Schreibrecht für die Gruppe.', 'Prüfe deine Arbeit: Zeige den Ordner mit `ls -l` an, und sieh dir die Gruppen von `priya` an. Keiner von beiden ist in der Gruppe `sudo`, und `/srv/web/customers` bleibt für sie geschlossen.'], w: 'Priya, Webdesign', s: [
    ['Ich bin es wieder! Tom und ich müssen jetzt beide an die Bilder. Können wir nicht einfach das Root-Passwort nehmen, nur für diese Woche?',
      ['Na gut, aber nur für diese Woche. Und sag es bitte niemandem.', 'Ich sage kein Wort!', '„Nur für diese Woche“: So haben die meisten Passwörter angefangen, die heute alle kennen.'],
      ['Root nicht, aber ihr könnt heute beide arbeiten. Gib mir fünf Minuten für den Ordner.', 'Fünf Minuten sind okay. Hauptsache, wir können heute anfangen.', 'Sie will nicht Root. Sie will heute anfangen, und genau das hast du ihr gegeben.'],
      ['Ich habe dir doch schon gesagt, dass das nicht geht.', 'Ja, ich weiß. Ich habe ja nur gefragt.', 'Konsequent, aber jetzt weiß sie nur, was nicht geht.']],
    ['Wenn du schon dabei bist: Könnten wir auch den Ordner mit den Kunden bekommen? Dann könnte ich sie im Newsletter mit Namen begrüßen.',
      ['Das habe ich nicht zu entscheiden. Frag Dana, die Liste gehört ihr. Wenn sie Ja sagt, richte ich es ein.', 'In Ordnung. Ich frage sie.', 'Du nennst die Person, die entscheidet, und öffnest einen Weg. Mit dir muss darüber niemand streiten.'],
      ['Klar, kein Problem, der liegt ja direkt daneben.', 'Super, danke!', 'Gerade hast du die persönlichen Daten aller Kunden verschenkt, weil es bequem war.'],
      ['Nein, das sind private Daten. Die kann ich dir nicht geben.', 'Okay.', 'Richtig. Falls sie einen guten Grund hat, weiß sie jetzt nicht, wen sie fragen soll.']],
    ['Es geht bei uns beiden. Müssen wir noch etwas wissen?',
      ['Nein, das ist alles. Viel Spaß euch beiden damit, und viel Erfolg.', 'Danke!', 'Freundlich. Ein kleiner Hinweis jetzt erspart dir später einen Anruf.'],
      ['Passt auf, und macht mir auf meinem Server nichts kaputt.', 'Was könnten wir denn kaputt machen?', 'Es macht ihnen Angst und hilft nicht. Wenn etwas kaputtgehen kann, dann sag, was, und was dann zu tun ist.'],
      ['Jede Nacht läuft ein Backup. Wenn etwas fehlt, ruft mich am selben Tag an.', 'Am selben Tag. Verstanden. Danke!', 'Was passieren kann, wo das Netz ist, und was sie tun müssen. Mehr brauchen sie nicht.']]] },
};
