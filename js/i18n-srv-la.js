/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Server Administration course, translated (la). id: { t: title, b: body, k: task, g: goals }. Loaded by i18n-server.js only when this
// language is chosen. Commands, file names and values are never translated; tests/i18n.test.mjs compares them with the English text.
export default {
 "sr-welcome": {
  "t": "Quid curator servitorum faciat",
  "b": "Alicubi machina sine quadro visifico opus suum facit. Tesseras vendit, commentarios medicos servat aut vocibus telephonicis respondet, nec quisquam de ea cogitat donec consistit. Qui efficit ne cui de ea cogitandum sit, administrator est, et hodie is plerumque in alia urbe sedet. Totum opus per terminale fit: instituere, configurare, munire, observare, reficere.\n\nHic cursus a cursu Linux seiunctus est. Ponit te in systemate fasciculorum versari, fasciculos mandatis simplicibus mutare et permissiones legere posse. Si quid horum parum firmum videtur, ille cursus in prima pagina uno ictu abest, et progressus tuus in utroque servatur.\n\n## Quomodo cursus ordinatus sit\n\nDecem capita indicem artium ad servitores Linux e longinquo curandos necessariarum sequuntur, eo ordine quo conductores eas enumerare solent. Quodque caput a lectione huius modi incipit, pergit exercitationibus in servitore parato, et finitur casu in quo aliquid fractum est. Quaeque exercitatio a machina pura et parata incipit; itaque quovis tempore desistere et postea redire potes.\n\n- **Primum:** capita 1 et 2, fundamenta et accessus e longinquo.\n- **Secundum:** capita 3 ad 6 et 8, opus cotidianum in societate.\n- **Tertium:** caput 7, Linux in nube AWS.\n- **Quartum:** caput 9, capsae et quae ultra eas sunt.\n\nOmnia hic in navigatore tuo simulantur. Nullum mandatum ad verum servitorem aut ad veram rationem nubis pervenit, et nihil pecuniam constare potest. Responsa breviata sunt, et quaedam instrumenta eas tantum optiones noverunt quas exercitatio poscit. Ipsa mandata vera sunt; itaque quae hic scribis, illic quoque valent."
 },
 "sr-core": {
  "t": "Deliciae, pecora et prima hora",
  "b": "Olim administratores servitoribus nomina e fabulis dabant eosque velut animalia dilecta curabant. Cum unus aegrotabat, aliquis totam noctem vigilabat. Hodie multae societates servitores ut pecora tractant: numeros habent, similes sunt, et substituuntur potius quam curantur. Utraque opinio vivit, et utrique occurres, interdum in eadem societate.\n\nQuod eas coniungit, initium est. Prima hora servitoris statuit utrum per annos facile an aegre regatur. Quae distributio est, et quamdiu renovationes accipiet? Quis root fieri potest, et quomodo id notatur? Ubi data habitant, et quid proxima accensione fiet? Servitorem cuius responsa scripta sunt quilibet restituere potest. Servitor manu tantum configuratus aenigma est cum fune electrico.\n\nDistributio minus refert quam tirones timent. Ubuntu et Debian in nube et in parvis societatibus frequentes sunt, dum Red Hat Enterprise Linux eiusque cognati gratuiti Rocky Linux et AlmaLinux in argentariis, officinis et rebus publicis dominantur. Nucleus, systemd, SSH et testa eadem sunt. Unam familiam bene disce, et disce decem alterius differentias.\n\nUnam quaestionem per hoc caput mente tene: **superestne post novam accensionem?** Ministerium inceptum sed non constitutum, discus impositus sed non in `/etc/fstab` scriptus, optio quae in memoria sola exstat: omnia optime operantur usque ad noctem proximae renovationis nuclei."
 },
 "sa-distros": {
  "t": "Duae familiae: Debian et Red Hat",
  "b": "Nuntii de muneribus vacuis multas distributiones nominant, sed paene omnes ad duas familias pertinent. Ubuntu et Debian sarcinis `.deb` et instrumento `apt` utuntur. Red Hat Enterprise Linux, Rocky Linux et AlmaLinux sarcinis `.rpm` et instrumento `dnf` utuntur, quod vetustiori `yum` successit; in systematis hodiernis `yum` nihil est nisi aliud eius nomen. Pleraque quae scis in utraque familia eodem modo valent, quia `systemctl`, `journalctl` et `ssh` non mutantur. Differunt nomina sarcinarum, cum servitor interretialis Apache apud Debian `apache2`, apud Red Hat `httpd` vocetur, grex administratorum, qui hic `sudo`, illic `wheel` est, et instrumentum muri ignei. Itaque primum mandatum in machina ignota semper idem est: inspice `/etc/os-release`. Hic in `rocky01` laboras, servitore Rocky Linux, eique singula mandata per SSH mittis.",
  "k": "Lege `/etc/os-release` in `deploy@rocky01`, quaere renovationes per `dnf check-update`, ibi sarcinam `chrony` per `sudo dnf` institue, et id per `rpm -q chrony` confirma."
 },
 "dp-first": {
  "t": "Prima hora in novo servitore",
  "b": "Servitor recens similis est habitationi conductae: antequam immigras, inspicis quid acceperis et claustra mutas. Primum per `cat /etc/os-release` cognosce in quo systemate sis, quia omnis dux quem sequeris a distributione eiusque versione pendet. Deinde horologium ad UTC constitue per `sudo timedatectl set-timezone UTC`, ut acta omnium servitorum tuorum versus ad versum comparari possint. Tum omnes renovationes exspectantes institue per `sudo apt update` et `sudo apt upgrade`, cum imago unde coepisti multos menses nata esse possit. Denique institue sarcinam `unattended-upgrades`, quae renovationes securitatis cotidie sua sponte adhibet. Hi quattuor gradus pauca minuta poscunt, et plura foramina claudunt quam ullum callidum instrumentum quod postea addis.",
  "k": "Lege `/etc/os-release`, zonam temporis ad `UTC` constitue, omnes renovationes institue, et institue `unattended-upgrades`."
 },
 "sa-storage": {
  "t": "Novus discus, a vacuo ad impositum",
  "b": "Novus discus inutilis est donec quattuor gradus perfeceris, et quisque suum instrumentum habet. Mandatum `lsblk` discos et quae in eis sunt ostendit; novus est `/dev/sdb`, et vacuus est. Primum partitionem per `parted` crea, deinde systema fasciculorum in ea scribe per `mkfs.ext4`, quod omnia quae ibi erant delet; itaque nomen instrumenti bis lege. Tum directorium vacuum crea, quod locus impositionis sit. Denique discum adde ad `/etc/fstab`, indicem systematum fasciculorum quae in accensione imponuntur. Utere UUID quod `blkid` dat, non `/dev/sdb1`, quia nomina instrumentorum mutari possunt cum nova ferramenta adduntur. Optio `nofail` servitorem incipere sinit etiam si hic discus deest. Fasciculum semper per `sudo mount -a` proba: error quem nunc invenis parva molestia est, idem error in proxima accensione defectus est.",
  "k": "Unam partitionem in `/dev/sdb` crea, eam forma ext4 para, et in `/data` impone per lineam in `/etc/fstab` quae UUID et `nofail` adhibeat."
 },
 "dp-access": {
  "t": "Tua ipsius clavis ianuae",
  "b": "Nemo cotidie ut root laborare debet; itaque alterum opus est ratio propria administratoris. Eam per `sudo useradd -m ops` crea, et iura administratoris ei da per `sudo usermod -aG sudo ops`. Deinde ingressum root claude mutando `PermitRootLogin yes` in `no` in `/etc/ssh/sshd_config`. Antequam ministerium iterum incipis, age `sudo sshd -t`, quod fasciculum inspicit et nihil scribit cum omnia recta sunt. Haec probatio magni momenti est, quia unus error scribendi in hoc fasciculo te a machina excludere potest quae in alia terra stat. Eadem de causa nexum praesentem apertum tene, et novum ingressum in altera fenestra proba antequam primam claudis.",
  "k": "Usorem `ops` cum directorio domestico crea eumque gregi `sudo` adde. Ingressum root per SSH exstingue, fasciculum per `sudo sshd -t` inspice, et `ssh` iterum incipe."
 },
 "sa-sudoers": {
  "t": "Tantum potestatis quantum opus est",
  "b": "In grege `sudo` esse est aut omnia aut nihil, et multa opera multo minus poscunt. Regula **minimi privilegii** dicit rationem ea sola iura accipere quae munus eius requirit. Talia iura in parvo fasciculo in `/etc/sudoers.d` scribis, unam lineam pro quoque permisso: quis, in quibus hospitibus, ut quis usor, et quod mandatum cum semita plena. Linea `deployer ALL=(root) /usr/bin/systemctl restart shop` uni usori permittit unum ministerium iterum incipere et nihil aliud. Error syntaxis in his fasciculis `sudo` omnibus eripere potest; itaque eos quotiens mutas per `sudo visudo -c` inspice. Modum ad 440 constitue, quia nemo regulas casu mutare posse debet. Per `sudo -l -U NAME` effectum vides quasi oculis ipsius usoris.",
  "k": "Usorem `deployer` crea. Ei permitte ut solum `/usr/bin/systemctl restart shop` ut root agat, per fasciculum `/etc/sudoers.d/deployer` cum modo 440. Proba per `sudo visudo -c` et `sudo -l -U deployer`."
 },
 "dp-unit": {
  "t": "Programma in ministerium verte",
  "b": "Si programma manu incipis, perit cum exis, cum corruit, et cum servitor iterum accenditur. **Unitas systemd** haec tria uno parvo fasciculo textus solvit. Fasciculus `~/deploy/shop.service` tibi paratus est: `ExecStart` est mandatum agendum, `User` est ratio sine privilegiis sub qua currit, et `Restart=on-failure` id post ruinam reducit. Exscribe eum in `/etc/systemd/system/`, deinde age `sudo systemctl daemon-reload`, quia systemd fasciculos mutatos tum demum animadvertit cum ei dicis. Mandatum `sudo systemctl enable --now shop` ministerium incipit et etiam efficit ut in accensione incipiat. Mandatum incipiendi tacet etiam si programma momento post corruit; itaque semper `systemctl status shop` inspice et ipsam portam proba.",
  "k": "Institue `~/deploy/shop.service` ut ministerium systematis, id incipe, fac ut in accensione incipiat, et per `curl localhost:3000` proba id respondere."
 },
 "sa-boot": {
  "t": "Quid in accensione male cesserit",
  "b": "Post novam accensionem tres quaestiones paene omnia tibi dicunt. Defecitne aliquid? `systemctl --failed` ministeria enumerat quae non inceperunt. Cur tardum fuit? `systemd-analyze blame` ministeria ordinat secundum tempus quod poposcerunt. Quid dixerunt? `journalctl -b -p err` solos errores post ultimam accensionem ostendit, et `journalctl -u NAME` unum ministerium accurate ostendit. Codex status in actis magnum indicium est: `203/EXEC` significat programma non inventum esse aut agi non posse, `217/USER` significat rationem ex fasciculo unitatis non exstare, et `1/FAILURE` significat ipsum programma cessisse. In hoc servitore unum ministerium ultimam accensionem non superavit. Causam repara, neque eam vita ministerium ut root agendo.",
  "k": "Ministerium quod defecit inveni, acta eius lege, usorem systematis qui deest crea, et ministerium iterum incipe."
 },
 "sa-logs": {
  "t": "Acta in responsum verte",
  "b": "Fasciculus actorum milia linearum habet, et quaestio tua plerumque unum responsum. Instrumentum `awk` fasciculum lineam ex linea legit et quamque lineam in campos dividit: `$1` est primum verbum, `$2` secundum, `$NF` ultimum. Programma formam `condition {action}` habet; itaque `awk '$4 == 401 {print $1}' access.log` primum campum scribit cuiusque lineae cuius quartus campus 401 est. In actis interretialibus haec est inscriptio omnium qui intrare non potuerunt. Adde `sort | uniq -c` ut effectus numeres, et `sort -rn` ut maximum numerum primum ponas. Optio `-F :` signum dividens mutat, quod in fasciculis velut `/etc/passwd` iuvat. Utere `grep` ad lineas inveniendas, et `awk` simul ac columnis, condicionibus aut summis eges.",
  "k": "In `~/projects/access.log` campi sunt inscriptio, methodus, pagina et status. Numera lineas cum statu 401 pro quaque inscriptione, et effectum in `~/denied.txt` serva."
 },
 "dp-routine": {
  "t": "Circuitus hebdomadalis",
  "b": "Servitorem curare plerumque consuetudo tranquilla est, non salus heroica. Quattuor quaestiones plerasque molestias deprehendunt antequam usores eas sentiunt. Num quod ministerium fractum sit, respondet `systemctl --failed`. Num discus impleatur, ostendit `df -h`. Num quid errores nuntiaverit, `journalctl -p err -n 20` pro omnibus ministeriis simul enumerat. Num renovationes exspectent, dicit tibi `apt list --upgradable`. Quattuor mandata in unum scriptum pone et sine cron id quoque mane agere, ut inspectio fiat etiam cum occupatus es. Effectum constanter lege, et nota quid huic machinae solitum sit, quia aliquid insolitum agnoscere non potes nisi faciem consuetam nosti.",
  "k": "Scribe scriptum exsequibile `~/care.sh` cum quattuor inspectionibus `systemctl --failed`, `df -h`, `journalctl -p err -n 20` et `apt list --upgradable`. Semel id age, deinde per cron cotidie hora 07:00 agendum constitue."
 },
 "sa-sc-reboot": {
  "t": "Casus: Defectus post novam accensionem",
  "b": "Servitor proxima nocte propter renovationem nuclei iterum accensus est, et duae res non redierunt. Discus datorum `/dev/sdb1` in `/data` impositus non est, et accensio plus uno minuto longius duravit quia systema eum exspectabat. Taberna quoque non respondet, quamquam nemo eam mutavit. Altera difficultas est error scribendi in fasciculo qui solum in accensione legitur, altera est gradus quem aliquis ante menses oblitus est. Utramque repara, ut proxima accensio taedio plena sit.",
  "g": [
   "Corrige lineam in `/etc/fstab` et discum in `/data` impone.",
   "Adde optionem `nofail`, ne discus datorum absens umquam rursus accensionem impediat.",
   "Incipe ministerium `shop`, et cura ut in quaque accensione incipiat."
  ]
 },
 "sr-remote": {
  "t": "De labore in machina quam numquam videbis",
  "b": "Ante annum 1995 administratores per Telnet intrabant, quod omnem tesseram per rete ut textum legibilem mittebat. Post impetum quo tesserae in universitate eius Helsinkii collectae sunt, Tatu Ylönen paucis mensibus successorem scripsit et Secure Shell appellavit. Hodie paene omnis servitor orbis terrarum per id regitur.\n\nSSH multo plus est quam terminale remotum. Canalis cryptatus est, et paene omnia per eum mittere potes: fasciculos, nexum ad datorum repositorium, totam faciem interretialem, aut aliam sessionem SSH. Cum semel ita videris, hospites transitus et cuniculi desinunt artificia esse et fiunt solutio manifesta.\n\nLabor longinquus etiam agendi modum mutat. Si rete servitoris in proximo conclavi frangis, illuc ambulas. Si servitor 6000 chiliometra abest, te ipsum exclusisti et aliquem rogare debes cui aditus ad aedificium aut ad tabulam nubis est. Tres consuetudines hoc prohibent: in mutationibus periculosis alteram sessionem apertam tene, configurationem proba antequam ministerium iterum incipis, et novum aditum adde antequam veterem tollis.\n\nCaput finitur probatione qua multa colloquia de munere utuntur: ecce machina, aliquid fractum est, terminale habes et nihil praeterea. Celeritas non refert. Videre volunt num spectes antequam tangas."
 },
 "rm-jump": {
  "t": "Per ianuam primam: hospites transitus",
  "b": "Servitores magni momenti nullam omnino inscriptionem publicam habent, et haec bona securitas est. Ad eos pervenis per unam machinam munitam, quae **hospes transitus** vel propugnaculum vocatur. Per `ssh -J deploy@web01 deploy@10.20.0.31` nexus tuus per `web01` transit, sed cryptatio usque ad finem pertinet; itaque hospes transitus eum legere non potest, et clavis tua privata numquam ex tuo computatro exit. Nemo id cotidie scribere vult; itaque pone id in `~/.ssh/config`: `Host` est nomen breve, `HostName` vera inscriptio, et `ProxyJump` machina interposita. Postea `ssh app01`, `scp` et `rsync` viam per se inveniunt. Unus introitus etiam facile observatur, quia omnis administrator per eum transire debet.",
  "k": "Scribe in `~/.ssh/config` titulum `app01` cum inscriptione `10.20.0.31`, usore `deploy` et hospite transitus `deploy@web01`. Deinde age `ssh app01 hostname`."
 },
 "rm-tunnel": {
  "t": "Cuniculi: uti nec aperire",
  "b": "Repositorium datorum in `db01` in porta 5432 auscultat, et haec porta numquam interreti patere debet. Interdum tamen ea in tua machina eges, exempli gratia ut tabulam programmate graphico inspicias. Cuniculus SSH hoc solvit muro igneo intacto: `ssh -L 5433:localhost:5432 deploy@db01` portam 5433 apud te aperit et omnia per nexum cryptatum ad portam 5432 in altera parte fert. Partem mediam lege quasi oculis servitoris remoti; itaque `localhost` ipsum `db01` significat. Optio `-N` dicit te testam nolle, et `-f` cuniculum in recessum mittit. Idem artificium tibi tutum aditum dat ad tabulam indicum quae in localhost tantum auscultat. Cuniculos claude quibus non iam eges, quia apertus ianua est.",
  "k": "Aperi in recessu cuniculum a porta locali `5433` ad PostgreSQL (portam 5432) in `db01`, et proba eum per `nc -zv localhost 5433`."
 },
 "rm-transfer": {
  "t": "Fasciculos movere: scp, sftp et rsync",
  "b": "Tria instrumenta fasciculos per SSH movent, et cuique suus locus est. Utere `scp` pro uno fasciculo cum ambas semitas nosti. Utere `sftp` cum in altera parte circumspicere vis, aut cum socius rationem ad fasciculos tantum transferendos tibi dat; intellegit `ls`, `cd`, `put` et `get`. Utere `rsync` pro directoriis, quia ambas partes comparat et ea sola mittit quae differunt, et post intermissionem pergere potest. Optio `--delete` locum destinatum exemplar accuratum facit, quo continetur etiam deletio fasciculorum qui in fonte non iam exstant. Hoc utile et periculosum est; itaque mandatum primum cum `--dry-run` age et indicem lege. Memento virgulae: `projects/` significat ea quae in directorio sunt, `projects` ipsum directorium.",
  "k": "Mitte `~/projects/report.txt` ad `deploy@web01` per `sftp`. Deinde directorium `~/projects/` ad `deploy@web01:projects/` per `rsync -a --delete` quasi in speculo redde, primum tantum temptando."
 },
 "rm-vpn": {
  "t": "Tuum ipsius rete privatum: WireGuard",
  "b": "Hospes transitus tibi viam ad singulos servitores dat, dum **VPN** computatrum tuum in ipsum rete privatum ponit. WireGuard pars nuclei Linux est, celer est, et configurationem brevissimam habet. Quisque particeps par clavium habet: `wg genkey` clavem privatam facit, et `wg pubkey` clavem publicam computat quam alteri parti das. Fasciculus `/etc/wireguard/wg0.conf` clavem tuam et partem `Peer` cum porta itineris continet, et linea `AllowedIPs` statuit quae inscriptiones per cuniculum eant. Hic est tantum `10.20.0.0/24`; itaque cetera commeatus tui non tanguntur. Fasciculus clavem tuam privatam continet et modum 600 requirit. Nexum incipe per `sudo wg-quick up wg0`, et inspice `sudo wg show`: recens **manuum iunctio** probat ambas partes inter se intellegere.",
  "k": "Par clavium genera, clavem privatam in `~/vpn/wg0.conf` loco `PASTE_PRIVATE_KEY` pone, fasciculum ut `/etc/wireguard/wg0.conf` cum modo 600 institue, VPN incipe, et ping ad `10.20.0.31` mitte."
 },
 "rm-access": {
  "t": "Quis intrare possit, et quis hic fuerit",
  "b": "Accessus longinquus angustus et conspicuus esse debet. Angustus significat te et homines et loca circumscribere. Linea `AllowGroups sudo` in `/etc/ssh/sshd_config` solos huius gregis sodales intrare sinit, etiam si alia ratio clavem validam habet. Regula muri ignei velut `sudo ufw allow from 192.168.1.0/24 to any port 22` nexus ex tuo tantum reti accipit, et postea regulam tollis quae omnes admittebat. Semper novam regulam adde antequam veterem deles, alioquin tuum ipsius nexum secas. Conspicuus significat te inspicere quis intraverit: `last` sessiones ostendit, et `journalctl -u ssh | grep Accepted` modum et inscriptionem cuiusque ingressus ostendit. Hanc recognitionem constanter repete, et claves eorum tolle qui sodalicium reliquerunt.",
  "k": "Ingressus SSH soli gregi `sudo` permitte, fasciculum inspice et ssh iterum incipe. Portam 22 solum ex `192.168.1.0/24` accipe. Deinde ingressus acceptos in actis recognosce."
 },
 "rm-sc-repair": {
  "t": "Probatio: Refice servitorem quem videre non potes",
  "b": "Haec est probatio practica administratoris longinqui. Programma internum in `app01` iacet, machina in alio aedificio stat, et mensa graphica nulla est. Configuratio tua SSH viam per hospitem transitus iam novit; itaque `ssh app01 COMMAND` operatur. Ministerium quod defecit agnosce, causam in actis eius inveni, repara id, et proba id rursus sanum esse. Omnia in machina remota fiunt, et mandata quae aliquid mutant ibi `sudo` requirunt. Mandatum remotum in virgulas duplices pone cum ipsum virgulas simplices continet.",
  "g": [
   "Ministerium quod in `app01` defecit agnosce et acta eius lege.",
   "Repara fasciculum configurationis in errore nominatum, et proba eum per `nginx -t`.",
   "Ministerium restitue, et cura ut in accensione incipiat.",
   "Proba programma respondere, per `curl localhost` in `app01`."
  ]
 },
 "sr-network": {
  "t": "Non semper est DNS",
  "b": "Vetus est inter administratores iocus trium versuum: non est DNS; fieri non potest ut sit DNS; erat DNS. Ridiculus est quia difficultates retis tam saepe post aliud latent. Ingressus tardus, exemplar servatum quod defecit, et situs qui quibusdam tantum operatur, omnia eandem causam habere possunt.\n\nExitus est per strata cogitare. Estne coniunctio? Estne inscriptio cum recta persona retis? Estne via, et etiam via reditus? Patetne porta, et auscultatne programma post eam? Ducitne nomen ad rectam inscriptionem? Quaeque quaestio mandatum habet, et primum responsum falsum tibi dicit ubi laborandum sit.\n\nQuattuor notiones huius capitis alia in alia nituntur. **Subrete** statuit quis vicinus sit. **VLAN** vicinos in eodem fune separat. **NAT** inscriptionibus privatis sinit ut interrete attingant. **Distributor oneris** plures servitores post unam inscriptionem celat. In nube omnibus quattuor sub aliis nominibus rursus occurres, et prorsus eodem modo operabuntur.\n\nCum argumenta non iuvant, fasciculos retis ipsos inspice. `tcpdump` opinionem non habet, non coniectat, et plures disputationes inter curatores retis et curatores servitorum finivit quam ullus conventus."
 },
 "nw-subnet": {
  "t": "Subretia sine metu",
  "b": "Inscriptio velut `10.30.0.5/26` duas res continet: numerus post virgulam dicit quot ex 32 bitis rete nominent, et ceteri hospitem nominant. Cum `/24` hospitibus 8 biti relinquuntur, quod 256 inscriptiones dat, et cum `/26` sunt 6 biti, quod 64 dat. Duae inscriptiones in quoque subreti reservatae sunt, prima ipsi reti, ultima nuntiis ad omnes; itaque machinis 62 manent. Duo hospites in eodem subreti inter se recta loquuntur, et cetera omnia ad iter-directorem eunt. Ideo persona retis falsa errores miros parit, in quibus aliae machinae attingi possunt, aliae non possunt. Instrumentum `ipcalc` pro te computat. Compara responsum eius cum `ip addr` et `ip route`, quae ostendunt quomodo tua interfacies configurata sit.",
  "k": "Inspice interfaciem et vias tuas. Deinde `10.30.0.0/26` per `ipcalc` computa, et numerum hospitum utilium in `~/hosts.txt` serva."
 },
 "nw-dhcp": {
  "t": "Unde haec inscriptio venit?",
  "b": "Pleraeque machinae inscriptionem suam non eligunt, sed mutuantur. Servitor **DHCP** inscriptionem, personam retis, portam itineris et servitorem DNS simul distribuit, et haec commodatio locatio vocatur. Computatra portabilia ubique DHCP utuntur, dum servitores plerumque inscriptionem fixam aut reservationem perpetuam accipiunt, quia nemo servitorem invenire potest qui migrat. Mandatum `networkctl status eth0` ostendit num inscriptio a DHCP venerit, et a qua machina. Mandatum `resolvectl status` ostendit qui servitor DNS re vera adhibeatur, et hoc certius est quam ea quae in `/etc/resolv.conf` sunt. Si machina inscriptionem habet quae a `169.254` incipit, locationem petivit et nemo respondit. Cum nomina deficiunt, solutorem recta proba per `resolvectl query NAME`, et id in tuo reti cum `dig @8.8.8.8 NAME` compara.",
  "k": "Inveni qui servitor DHCP interfaciei `eth0` inscriptionem dederit, et inscriptionem illius servitoris in `~/dhcp.txt` serva. Deinde statum DNS ostende et `example.com` per `resolvectl query` solve."
 },
 "nw-vlan": {
  "t": "Unus funis, plura retia: VLAN",
  "b": "Societas non vult rete hospitum, telephona et servitores datorum inter se videre, sed neque commutatrum pro singulis emere vult. **VLAN** unum rete physicum in retia logica separata dividit, et quisque fasciculus retis parvam notam fert cum numero VLAN suae. In Linux interfaciem additam super veram creas, exempli gratia `eth0.30` pro VLAN cuius numerus est 30. Suam inscriptionem accipit, et postquam eam accendisti velut charta retis separata se gerit. Porta commutatri eundem numerum permittere debet, alioquin fasciculi tacite evanescunt, et hoc primum quaerendum est cum nova VLAN non operatur. Quae per `ip` mutantur post novam accensionem pereunt; itaque configuratio ultima ad Netplan vel NetworkManager pertinet.",
  "k": "Crea interfaciem `eth0.30` pro VLAN 30 in `eth0`, da ei inscriptionem `10.30.0.10/24`, accende eam, et inspice per `ip addr`."
 },
 "nw-nat": {
  "t": "Servitorem in iter-directorem verte: NAT",
  "b": "Inscriptiones privatae velut `10.30.0.0/24` in interreti non exstant; itaque iter-director eas vertere debet. Hoc **NAT** vocatur, et Linux id duobus gradibus facere potest. Primum nucleo permittendum est ut fasciculos ab una interfacie ad aliam transmittat, quae est optio `net.ipv4.ip_forward`. Deinde regula inscriptionem originis privatam publica substituere debet, et in nftables hoc est verbum `masquerade`. Instrumentum `nft` est hodiernus successor `iptables`, et programmata velut ufw regulas suas eadem arte post scaenam scribunt. Fasciculum regularum proba per `sudo nft -c -f FILE`, quod eum inspicit nec tamen adhibet, deinde eum impone per `sudo nft -f FILE`. Effectum ostende per `sudo nft list ruleset`. Si fasciculus retis non redit, primum transmissionem inspice, quia is est gradus quem omnes obliviscuntur.",
  "k": "Transmissionem per `sysctl` accende, `~/network/nat.nft` inspice, impone eum, et regulas quae valent ostende."
 },
 "nw-capture": {
  "t": "Ipsos fasciculos retis inspice",
  "b": "Interdum utraque pars iurat configurationem suam rectam esse. Tum `tcpdump` disputationem finit, quia ostendit quid re vera in fune sit. Novus nexus TCP a tribus fasciculis incipit: cliens `[S]` mittit, servitor `[S.]` respondet, et cliens per `[.]` confirmat. Si iterum iterumque solum `[S]` vides, petitio advenit sed nullum responsum exit, et murus igneus primus suspectus est. Si `[R.]` vides, machina respondet neminem in hac porta auscultare. Si nihil omnino vides, fasciculus ad te numquam pervenit, et difficultas ante servitorem tuum est. Optiones `-n` pro numeris loco nominum, `-i` pro interfacie et `-c` pro numero fasciculorum responsum breve servant. Captura tesseras et data privata continere potest; itaque eam ut fasciculum secretum tracta.",
  "k": "Clientes situm aperire non possunt, quamquam `curl -I localhost` operatur. Institue `tcpdump`, cape 4 fasciculos in porta 80, causam repara, et iterum cape."
 },
 "dp-site": {
  "t": "Pone nginx in fronte",
  "b": "Programma tuum in porta 3000 auscultat, sed visitatores nomen scribunt et portam 80 exspectant. Servitor interretialis nginx ut **procurator inversus** in fronte stat: visitatorem accipit et petitionem per `proxy_pass` tradit. In Debian et Ubuntu quisque situs suum fasciculum in `/etc/nginx/sites-available` habet, et situs accenditur vinculo symbolico in `/etc/nginx/sites-enabled`. Vinculum creas per `sudo ln -s TARGET LINK`, et situm rursus exstinguis solum vinculum delendo. Age `sudo nginx -t` antequam ulla mutatio in usum venit, quia puncta commata omissa et nomina falsa invenit dum vetus configuratio adhuc operatur. Deinde utere `sudo systemctl reload nginx` potius quam nova inceptione, ne quis visitator nexum amittat.",
  "k": "Exscribe `~/deploy/shop.conf` in `/etc/nginx/sites-available/`, accende eum vinculo, proba per `sudo nginx -t`, nginx recarrica, et aperi `http://shop.example.com` per `curl`."
 },
 "nw-balance": {
  "t": "Laborem divide: onus distribuere",
  "b": "Unus servitor interretialis unicus est locus defectus, et vires eius finitae sunt. **Distributor oneris** ante plures servitores similes stat et petitiones distribuit. Apud nginx gregem in parte `upstream` describis et nomen eius in `proxy_pass` adhibes. Ex instituto servitores vices agunt, quod circuitus vocatur, et `least_conn` quamque petitionem ad servitorem mittit cui paucissimi nexus sunt. Cum unus servitor non respondet, nginx proximum temptat; itaque defectus aut renovatio unius machinae nemini sentitur. Hoc solum operatur si servitores inter se permutari possunt, id est si sessiones et fasciculi impositi non in uno tantum eorum habitant. Inscriptionem saepius roga et responsa mutari specta, quia hoc probat ambos servitores participes esse.",
  "k": "Divulga `~/network/lb.conf` ut situm nginx, configurationem proba et recarrica, et `localhost:8088` saltem bis roga."
 },
 "dp-sc-502": {
  "t": "Casus 1: 502 Bad Gateway",
  "b": "Collega heri servitorem purgavit, et ex eo tempore taberna solum 502 Bad Gateway ostendit. Hic nuntius a nginx venit, et utilis est: servitor interretialis vivit, sed programma post eum non respondet. Petitionem ab exteriore ad interiorem partem sequere, id est situm, deinde portam, deinde ministerium, deinde acta eius. Plus quam unum errorem in eodem parvo fasciculo invenies, et systemd suam sententiam habet de tempore quo eum fasciculum legat.",
  "k": "Tabernam restitue, ut `curl http://shop.example.com` `Shop v1` respondeat. Cura ut ministerium etiam in accensione incipiat. Situm nginx noli mutare."
 },
 "sr-security": {
  "t": "Pone aliquem id temptare",
  "b": "Novum servitorem in interreti pone et post decem minuta acta ingressuum aperi. Ignotos invenies nomina `root`, `admin` et `test` temptantes. Hoc non ad te pertinet. Programmata omnes orbis inscriptiones totum diem perscrutantur, et illam unam machinam quaerunt quam aliquis oblitus est.\n\nBona securitas igitur ex stratis constat, ne unus error finis sit. Claves loco tesserarum, murus igneus cum portis necessariis tantum, programmata quae sine iuribus root currunt, SELinux vel AppArmor ut alterum claustrum, et acta quae ostendunt quid acciderit. Nihil horum perfectum est. Oppugnator omnia vincere debet, et plerique simpliciter alio transeunt.\n\nAlterum principium est **minimum privilegium**. Quaeque ratio, quodque programma, quaeque clavis accipit quod ei opus est, et nihil amplius. Eo die quo id constituis tardum videtur. Fructum fert eo die quo una ex eis surripitur, quia tum damnum finem habet.\n\nTertium minime gratum est: renovationes instituere. Maxima pars impetuum foraminibus utitur quae iam nota et reparata erant, in systematis quae nemo renovaverat. Administrator qui renovationes quaque hebdomade instituit et ea iterum incipit quae incipienda sunt, pluris est quam armarium mercibus securitatis plenum. Probatio in fine a te poscit ut haec omnia coniungas antequam primus cliens advenit."
 },
 "se-ssh": {
  "t": "Ministerium SSH muni",
  "b": "Quisque servitor publicus cotidie milia temptationum ingressus accipit, et paene omnes tesseras divinant. Defensio igitur efficacissima est tesseras omnino non iam accipere: pone `PasswordAuthentication no`, et solae claves ianuam aperire possunt. Pone `PermitRootLogin no`, ne oppugnatores dimidium ingressus iam sciant. Cum `MaxAuthTries 3` servitor nexum post tres temptationes falsas finit. Cura ut tua ipsius clavis operetur **antequam** tesseras exstinguis, et fasciculum per `sudo sshd -t` proba. Deinde ministerium iterum incipe, sessionem tuam apertam tene, et novum ingressum ex altera fenestra tempta. SSH in aliam portam movere strepitum in actis minuit, sed nullum horum graduum supplet, quia scrutator novam portam paucis secundis invenit.",
  "k": "In `/etc/ssh/sshd_config` ingressum root et ingressum per tesseram exstingue, et adde `MaxAuthTries 3`. Fasciculum proba et ssh iterum incipe."
 },
 "se-firewall": {
  "t": "Murus igneus quem explicare potes",
  "b": "Bonus murus igneus brevis est, et cuiusque lineae rationem reddere potes. Incipe ab eo quod patet: `sudo ufw status numbered` regulas ostendit, et `sudo ss -tulpn` ostendit quae programmata auscultent. Regula sine programmate auscultante reliquiae sunt, et programma cui causa publica non est regulam habere non debet. Repositorium datorum numquam orbi patere debet; itaque solum rete servitorum programmatum permitte per `sudo ufw allow from 10.0.0.0/24 to any port 5432`. Postea regulam generalem dele. In systematis Red Hat instrumentum est `firewall-cmd`, et sub utroque eaedem regulae nuclei operantur, quas per `sudo iptables -L -n` aut `sudo nft list ruleset` videre potes. Scribe cur quaeque regula exstet, quia post annum nemo regulam delere audet quam nemo intellegit.",
  "k": "Tolle regulas portarum `3306` et `8080`, quibus nemo eget. Porta `5432` solum ex `10.0.0.0/24` attingi potest. Portas 22 et 80 apertas serva."
 },
 "se-mac": {
  "t": "SELinux et AppArmor: alterum claustrum",
  "b": "Permissiones vulgares quaerunt quis sis. **SELinux** in systematis Red Hat et **AppArmor** in Ubuntu praeterea quaerunt quid programma facere debeat. Si quis servitorem interretialem occupat, is tamen directorium tuum domesticum legere non potest, quia descriptio eius id non continet. Haec tutela etiam aenigma celebre parit: permissiones rectae sunt, et accessus nihilominus negatur. In SELinux quisque fasciculus titulum habet, quem `ls -Z` ostendit, et fasciculus e directorio domestico motus titulum falsum retinet. Mandatum `sudo ausearch -m avc` accessus negatos ostendit, et `sudo restorecon -Rv PATH` fasciculis titulum dat qui ad hunc locum pertinet. Multi duces in interreti `setenforce 0` commendant, quod tutelam totius servitoris exstinguit. Id non est reparatio. In hac machina Ubuntu `sudo aa-status` descriptiones AppArmor ostendit.",
  "k": "Hic AppArmor per `sudo aa-status` inspice. Situs in `rocky01` 403 respondet quamquam fasciculus eius legi potest: titulum falsum in `/var/www/html` inveni et per `restorecon` corrige, SELinux non exstincto."
 },
 "se-patch": {
  "t": "Renovationes cum consilio",
  "b": "Plerique impetus felices foramine utuntur pro quo renovatio iam exstabat. Renovationes igitur instituere opus securitatis omnium efficacissimum est, et etiam minime iucundum. Non omnis renovatio aeque urget: monitum securitatis sarcinam affectam et gravitatem nominat, et `dnf updateinfo list --security` ostendit quae ad hanc machinam pertineant. Graves intra paucos dies institue, et ceteras in statum tempus curationis pone. Optio `--security` solas correctiones securitatis instituit, quod mutationem parvam servat. Renovationes primum in systemate probationis tempta, et ante magnam imaginem momenti cape. Nova bibliotheca iis tantum programmatis prodest quae post renovationem iterum incepta sunt, et novus nucleus novam accensionem poscit; itaque utrumque praepara. In Ubuntu `unattended-upgrades` idem pro renovationibus securitatis sua sponte facit.",
  "k": "In `rocky01` monita securitatis enumera, et solas renovationes securitatis institue."
 },
 "se-mfa": {
  "t": "Alterum indicium pro SSH: PAM et MFA",
  "b": "Clavis una cum computatro portabili surripi potest; itaque servitores magni momenti alteram probationem poscunt, velut codicem e telephono tuo. Linux hoc per **PAM** tractat, copiam modulorum qui statuunt quomodo ingressus inspiciatur, cum uno fasciculo pro quoque ministerio in `/etc/pam.d`. Postquam sarcinam `libpam-google-authenticator` instituisti, mandatum `google-authenticator` secretum tuum proprium creat et codicem pro applicatione ostendit. Linea `auth required pam_google_authenticator.so` in `/etc/pam.d/sshd` inspectionem addit. In `sshd_config` linea `AuthenticationMethods publickey,keyboard-interactive` utrumque poscit, clavem et codicem. Dum probas, alteram sessionem apertam tene, et codices subsidiarios in loco tuto serva, quia error in PAM omnes excludit, te quoque. Claves physicae, quas `ssh-keygen -t ed25519-sk` sustinet, etiam meliores sunt, quia situs falsus eas decipere non potest.",
  "k": "Institue `libpam-google-authenticator` et secretum tuum crea. Modulum ad `/etc/pam.d/sshd` adde. In `sshd_config` pone `KbdInteractiveAuthentication yes` et exige `publickey,keyboard-interactive`. Fasciculum proba et ssh iterum incipe."
 },
 "se-audit": {
  "t": "Vestigium relinque: recognitio actorum",
  "b": "Acta tibi dicunt quid programma scribere statuerit. **Systema recognitionis** intra nucleum operatur et notat quid re vera acciderit, quodcumque programma id fecit. Tu ei dicis quid curae sit: `sudo auditctl -w /etc/passwd -p wa -k identity` indicem rationum observat, si quis eum scribit aut attributa mutat, et quemque eventum clave `identity` signat. Postea `sudo ausearch -k identity` ostendit quis fasciculum mutaverit, quo programmate et quando. Campus `auid` pretiosissimus est, quia nomen primi ingressus servat etiam postquam homo per `sudo` in root transiit. Regulae e linea mandatorum proxima accensione evanescunt; itaque perpetuae ad `/etc/audit/rules.d` pertinent. Acta ad aliam machinam mitte si potes, quia invasor cum iuribus root omnia delere potest quae hic servantur.",
  "k": "Institue `auditd` et `/etc/passwd` clave `identity` observa. Deinde usorem `temp` crea, et eventum per `ausearch` inveni."
 },
 "dp-tls": {
  "t": "HTTPS quod se ipsum renovat",
  "b": "Sine HTTPS quilibet inter visitatorem et servitorem tuum commeatum legere et mutare potest. Societas Let's Encrypt testimonia gratuita dat, et instrumentum `certbot` unum petit, in nginx instituit et renovat. Testimonium tum tantum datur si probare potes te dominium regere; itaque nomen ad servitorem tuum spectare debet et porta 80 extrinsecus attingi debet. Primum portam 443 aperi per `sudo ufw allow 443/tcp`, quia situs cryptatus post portam clausam nemini prodest. Deinde age `sudo certbot --nginx -d shop.example.com`, quod etiam fasciculum situs pro te mutat. Haec testimonia paucas tantum hebdomades vivunt; itaque verum opus renovatio est: `sudo certbot renew --dry-run` hodie probat eam postea successuram esse.",
  "k": "Aperi portam 443, institue `certbot` et `python3-certbot-nginx`, testimonium pro `shop.example.com` accipe, renovationem tantum temptando proba, et `https://shop.example.com` per `curl` inspice."
 },
 "se-sc-harden": {
  "t": "Probatio: Muni eum antequam in usum venit",
  "b": "Haec est probatio practica capitis de securitate. Novus servitor cras veros clientes accipere debet, et adhuc in eo statu est quo traditus est: obsoletus, omnibus apertus, et cum programmate probationis relicto quod in porta insolita auscultat. Indicem percurre et quodque remedium breviter proba. Ordo penes te est, sed ante quamque mutationem SSH bis cogita, quia verus servitor tibi alteram ingrediendi occasionem non daret.",
  "g": [
   "Omnes renovationes et sarcinam `unattended-upgrades` institue.",
   "Administratorem `ops` cum directorio domestico et iuribus `sudo` crea.",
   "Ingressum root et ingressum per tesseram per SSH exstingue, et ministerium currens serva.",
   "Programma probationis in porta 8081 siste, et portas 8081 et 21 in muro igneo claude. Portae 22 et 80 apertae manent.",
   "Tuere `/srv/app/config.env`: dominus `root`, grex `www-data`, et ceteris nulla iura (modus 640).",
   "Institue `fail2ban` et `auditd`, et `/etc/passwd` regula recognitionis observa."
  ]
 },
 "sr-monitor": {
  "t": "Scire antequam usores sciunt",
  "b": "Duae viae sunt ad cognoscendum servitorem iacere. Aut observatio tua tibi dicit, aut cliens. Differentia est paucorum minutorum et multae fiduciae.\n\nObservatio a quaestione insolita incipit: quid est solitum? Onus 4 in una machina terret, in alia sanissimum est. Sine imagine dierum vulgarium omnis numerus numerus tantum est. Haec est vera ratio datorum in Prometheus collectorum et linearum in Grafana. Memoria sunt, et praesens cum ea comparas.\n\nTirones saepe omnia observant quae metiri licet, et deinde pro omnibus signum constituunt. Post duas hebdomades nemo iam nuntios legit, et ille gravis inter quadraginta alios evanescit. Potius ab usoribus incipe. Possuntne ministerium attingere, estne satis celere, suntne responsa recta? Haec sunt signa quae aliquem excitare possunt. Onus processoris indicium est inquisitioni, raro causa surgendi.\n\nEt cum aliquid frangitur, indicia ordine sequere. Primus error in actis plerumque causa est, et centum post eum effectus sunt. Instrumenta huius capitis a signo morbi ad opes ducunt, ab opibus ad processum, et a processu ad causam."
 },
 "mo-io": {
  "t": "Tardus, quamquam processor otiosus est",
  "b": "Usores dicunt servitorem tardum esse, sed `uptime` onus altum ostendit dum processor nihil agendum habet. Haec repugnantia signum est solitum difficultatis disci, quia Linux etiam processus numerat qui discum exspectant. Mandatum `vmstat` id ostendit in columna `wa`, parte temporis in exspectando consumpta, et in columna `b`, numero processuum impeditorum. Mandatum `iostat -x` discum nominat, et numerus prope 100 in `%util` significat eum plus facere non posse. Denique `sudo iotop` programma nominat. His tribus gradibus a sensu ad causam pervenis: exspectatne, qui discus, et quis. Eadem cogitandi ratio pro memoria valet per `free` et pro reti per `ss -s`. Cognosce quid programma faciat antequam id sistis, cum exemplar medio die servatum aliud tempus poscat, non `kill`.",
  "k": "Sequere seriem per `vmstat`, `iostat -x` et `sudo iotop`. Programma nocens est restitutio indicis oblita, quam sistere licet: fini eam, et per `iostat -x` proba."
 },
 "mo-leak": {
  "t": "Programma quod omnem memoriam devorat",
  "b": "**Effluxio memoriae** est cum programma memoriam capit et numquam reddit. Per dies innocens videtur, deinde nucleo memoria deficit et processum necat ut systema servet, saepe media nocte. Acta probationem servant: quaere in nuntiis nuclei `Out of memory`. Per `ps aux --sort=-%mem` maximos consumptores primos vides. Soli programmatores effluxionem reparare possunt, sed tu damnum finire potes. Systemd terminum pro quoque ministerio sustinet: scribe `MemoryMax=300M` in parvo fasciculo addito, qui drop-in vocatur, in directorio `/etc/systemd/system/shop.service.d/`. Tum ministerium iterum incipitur cum terminum excedit, et cetera omnia in servitore vivunt. Drop-in melior est quam mutatio in fasciculo primo, quia renovatio sarcinae eum non superscribit. Denique effluxionem cum numeris tuis nuntia.",
  "k": "Inveni effluxionem per `ps` et probationem in nuntiis nuclei. Ministerium `shop` ad `300M` termina per drop-in `/etc/systemd/system/shop.service.d/limit.conf`, impone eum, et ministerium iterum incipe."
 },
 "mo-prom": {
  "t": "Prometheus: numeri ex omni servitore",
  "b": "Mandata velut `top` unum servitorem uno momento ostendunt. **Prometheus** paucis quibusque secundis numeros ex omnibus servitoribus colligit et servat; itaque quaerere potes quid proxima nocte hora tertia acciderit. In quaque machina parvum programma, **node exporter**, numeros in porta 9100 praebet, et Prometheus eos arcessit; hoc collectio vocatur. Index servitorum in `/etc/prometheus/prometheus.yml` sub `targets` est. Hic fasciculus YAML est, ubi spatia ab initio lineae pars sententiae sunt, et signa tabulationis vetita. Instrumentum `promtool check config` errores invenit antequam nova inceptio eos invenit. Mensura simplicissima et gravissima est `up`: 1 est si ultima collectio successit, 0 si non. Eam per faciem interretialem quaerere potes aut per `curl` ex API, cuius responsum JSON iam scis per `jq` legere.",
  "k": "Institue `prometheus` et `prometheus-node-exporter`, utere `~/monitoring/prometheus.yml` ut configuratione, inspice eam, ministerium iterum incipe, et `up` pro omnibus tribus servitoribus quaere."
 },
 "mo-alert": {
  "t": "Signa quae te excitare merentur",
  "b": "Tabula indicum tantum iuvat dum aliquis eam spectat; itaque systema te vocare debet cum aliquid male se habet. In Prometheus signum quaestio est cum termino temporis: `expr: up == 0` quaerit quae iaceant, et `for: 5m` significat id per quinque minuta verum manere debere, ne brevis intermissio quemquam excitet. Bonum signum **ad agendum aptum** est. Aliquid describit quod usoribus nocet, aliquis nunc aliquid de eo facere potest, et textus dicit unde incipiendum sit. Signa quibus nemo respondet nocent, quia homines omnia neglegere discunt. Limina cum spatio elige, exempli gratia monitum disci ad 80 centesimas, quod tibi dies relinquit, non minuta. Regulas per `promtool check rules` inspice, fasciculum sub `rule_files` Prometheo indica, et recarrica. Uni ex tribus servitoribus iam difficultas est quam nova tua regula inveniet.",
  "k": "Institue `~/monitoring/alerts.yml` ut `/etc/prometheus/alerts.yml`, inspice eum, adde sub `rule_files` in `prometheus.yml`, et Prometheus recarrica. Exemplum quod iacet in `~/down.txt` serva."
 },
 "mo-grafana": {
  "t": "Grafana: imago pro sodalibus",
  "b": "Prometheus numeros servat, et **Grafana** eos in tabulas vertit quas omnes sodales legere possunt. Ipsa nihil colligit; **fontem datorum** rogat, apud nos Prometheus in porta 9090. Fontem manu in facie interretiali addere potes, sed fasciculus melior est, quia repeti et in Git servari potest. Hoc praeparatio vocatur: Grafana fasciculos in `/etc/grafana/provisioning/datasources` legit cum incipit. Bonae tabulae quaestionibus a sinistra ad dextram respondent, incipientes ab eo num usores bene se habeant, et desinentes in rebus subtilibus velut disco unius servitoris. Quattuor numeri paene omne ministerium describunt: quot petitiones adveniant, quot deficiant, quamdiu durent, et quam plena machina sit. Grafana in porta 3000 auscultat, et extrinsecus eam per cuniculum aut HTTPS attingere debes, non per portam apertam.",
  "k": "Institue `grafana`, pone `~/monitoring/datasource.yml` in `/etc/grafana/provisioning/datasources/`, et `grafana-server` iterum incipe. Inspice `/api/health` et `/api/datasources` in porta 3000."
 },
 "mo-check": {
  "t": "Tuam ipsius inspectionem scribe: Nagios",
  "b": "Nagios vetustior est quam Prometheus et adhuc in multis societatibus currit, quia notio eius tam simplex est. Inspectio est quodlibet programma quod unam lineam scribit et codice finitur: **0** significat bene, **1** monitum, **2** grave, et **3** ignotum. Omnia quae in scripto probare potes hoc modo observari possunt, et Icinga, Checkmk aliaque eisdem additamentis utuntur. Utilis inspectio ministerium spectat ut cliens; itaque situm aperit, non solum quaerit num processus exstet. Per `curl -s -o /dev/null -w \"%{http_code}\" URL` nihil nisi codicem status accipis. Numerus 200 bonus est, et cetera omnia gravia. Semper etiam casum malum proba: ministerium consulto siste et inspice quid scribatur et `$?`. Inspectio quae numquam rubra fuit probata non est.",
  "k": "Scribe scriptum exsequibile `~/check_web.sh`. Si `http://shop.example.com` 200 respondet, lineam scribit quae a `OK` incipit et cum 0 finitur. Alioquin `CRITICAL` cum codice scribit et cum 2 finitur."
 },
 "dp-sc-release": {
  "t": "Casus 2: Editio vespere diei Veneris",
  "b": "Hora 18:05 aliquis editionem v3 divulgavit et domum abiit, et hora 18:06 taberna cecidit. Clientes exspectant; itaque ordo operis tui refert: primum tabernam ultima versione quae operabatur restitue, et tum demum causam quaere. Editionem fractam noli delere, quia indicium tuum est. Acta ministerii causam una clara sententia nominant, et haec sententia in relationem tuam pertinet.",
  "k": "Redi ad editionem `v2` ut taberna rursus `Shop v2` respondeat. Serva directorium `/srv/shop/releases/v3`. Deinde scribe `~/incident.txt` cum lineis quae a `Symptom:`, `Cause:` et `Fix:` incipiunt, et in causa optionem quae deest ex actis nomina."
 },
 "sr-automation": {
  "t": "Bis fac, deinde ut codicem scribe",
  "b": "Finge te 50 servitores manu configurare. Diligens es, indicem habes, et singulis decem minuta impendis. Post octo horas omnes perfecti sunt, et saltem tres differunt, quia in numero 23 vox telephonica te interpellavit. Nemo scit qui tres sint.\n\nAutomata minus ad celeritatem quam ad **aequalitatem** pertinent. Scriptum gradum septimum in quinquagesimo servitore prorsus ut in primo facit. Playbook etiam documentum est quod obsolescere non potest, quia est id quod re vera fit. Si servitor comburitur, non reminisceris quomodo factus sit; id iterum agis.\n\nQuodque instrumentum huius capitis suum locum habet. Bash mandata coniungit. Python succedit cum tabulae, JSON aut vera ratio adsunt. Ansible multas machinas iam exstantes in eum statum ducit quem describis. Terraform machinas et retia primum creat. Cron res recto tempore incipit. Git meminit quis quid et cur mutaverit, et ad omnia pertinet.\n\nUnum monitum huc pertinet, quia automata non dubitant. Error quem manu semel faceres nunc quinquagies decem secundis fit. Ideo omne instrumentum serium praeludium habet: `--check` in Ansible, `plan` in Terraform, `--dry-run` in rsync. Eo semper utere, etiam cum certus es. Maxime cum certus es."
 },
 "au-git": {
  "t": "Git pro administratoribus",
  "b": "Quam lineam proximo die Martis mutavimus, et cur? Cum **Git** haec quaestio secunda tantum poscit. Repositorium est directorium vulgare cum memoria: `git init` id creat, `git add` mutationes ad proximum gradum eligit, et `git commit -m \"message\"` eas cum ratione servat. Ante quodque commissum `git diff` accurate ostendit quid mutaveris, et haec consuetudo sola multos casus prohibet. `git log --oneline` historiam enumerat, et `git revert HEAD` ultimum commissum revocat neque id delet. Scribe nuntios qui causam explicent, quia ipsa mutatio iam conspicitur. Secreta numquam in repositorium pertinent, ne unum quidem minutum, cum historia ea in perpetuum servet. Tales fasciculos ante primum commissum in `.gitignore` enumera.",
  "k": "Fac `~/ops` repositorium quod `*.key` neglegat, et id committe. Deinde in `care.sh` muta `LIMIT=90` in `LIMIT=80`, inspice `git diff`, et alterum commissum fac."
 },
 "au-python": {
  "t": "Cum Bash nimis parvum fit: Python",
  "b": "Bash ad mandata coniungenda optimum est, et molestum fit simul ac tabulis, computationibus aut JSON eges. **Python** in paene omni servitore Linux institutum est, ut textus vulgaris legitur, et modulos pro CSV, JSON et ministeriis interretialibus secum habet. Scriptum `~/python/report.py` parvum instrumentum solitum ostendit. Tabulam servitorum legit, usum disci cum termino comparat, servitores supra eum scribit, et codice 1 finitur si saltem unus est, ut cron aut systema observationis respondere possit. Tale programma e nihilo scribere non debes. Magis refert te id legere posse, unum numerum gravem invenire, et eum tuto mutare. Incipe a parvis operibus quae quaque hebdomade manu facis, et scripta in Git serva. Hoc laboratorium interpretem Python plenum non continet; hoc ipsum scriptum cum tuo termino agit.",
  "k": "Lege `~/python/report.py`. Deminue `LIMIT` a 95 ad 80, age scriptum per `python3`, et quod scribit in `~/full.txt` serva."
 },
 "au-ansible": {
  "t": "Ansible: unum mandatum, multi servitores",
  "b": "Cum **Ansible** servitores ex una machina centrali describis, et servitores nihil nisi SSH et Python poscunt. Index machinarum est **inventarium**, hic `~/ansible/inventory.ini`, ubi nomina in uncis quadratis greges faciunt velut `web` et `db`. Fasciculus `ansible.cfg` in eodem directorio Ansible iubet eo uti. Mandatum `ansible all -m ping` non mittit ping retis: in quemque servitorem intrat et inspicit num Ansible ibi laborare possit, quare prima probatio recta est. Per `-a` unum mandatum ubique agis, exempli gratia `ansible all -a \"uptime\"`, et pro `all` gregem ponis ut quosdam tantum servitores attingas. Hoc iam celerius est quam decem fenestrae SSH, et nihil omittit. Si servitor ut `UNREACHABLE` nuntiatur, causa paene semper clavis aut nomen usoris est.",
  "k": "Institue `ansible`. In `~/ansible` inspice inventarium, nexum ad omnes servitores modulo `ping` proba, et omnes de `uptime` eorum roga."
 },
 "au-playbook": {
  "t": "Playbook: describe finem",
  "b": "Mandata singula celeria sunt, sed **playbook** documentum est quod currit. Fasciculus YAML est cum indice operum, et quodque opus modulo utitur, velut `package`, `service` aut `copy`, ut **statum** describat, non actionem. Opus dicit fail2ban adesse, non id instituendum esse. Si status iam rectus est, nihil fit et effectus est `ok`; alioquin Ansible eum corrigit et `changed` nuntiat. Haec proprietas **idempotentia** vocatur, et significat te idem playbook cotidie sine metu agere posse. Semper incipe ab `ansible-playbook --check site.yml`, quod ostendit quid mutaretur. Age id re vera, deinde iterum: si altera actio adhuc mutationes nuntiat, aliquod opus male scriptum est. In YAML res eiusdem gradus in eadem columna incipere debent, et solis spatiis uteris.",
  "k": "In `~/ansible` lege `site.yml`, tempta id cum `--check`, et age. Deinde iterum age et confirma nihil mutari."
 },
 "cl-terraform": {
  "t": "Infrastructura ut codex",
  "b": "Mandata unam rem singulis vicibus creant, et post mensem nemo meminit quae scripta sint. **Terraform** hoc invertit: effectum in fasciculo describis, et instrumentum gradus invenit. Age `terraform init` semel pro quoque incepto ut praebitorem deponas. Deinde `terraform plan` fasciculum cum re vera comparat et ostendit quid mutaretur, ubi `+` creare, `~` mutare et `-` destruere significat. Consilium semper lege, quia linea quae destroy dicit facile praetermittitur et difficile revocatur. Denique `terraform apply` id perficit et fasciculum status scribit, qui secreta continere potest ideoque numquam in Git pertinet. Cum fasciculum mutas et iterum adhibes, Terraform solam differentiam tangit.",
  "k": "In `~/cloud/infra` lege `main.tf`, deinde age `init`, `plan` et `apply -auto-approve`. Magnitudinem in fasciculo a `t3.micro` ad `t3.small` muta, novum consilium inspice, et adhibe id."
 },
 "au-sc-fleet": {
  "t": "Probatio: Quinquaginta servitores ante prandium",
  "b": "Societas 50 novos servitores conduxit, a `node01` ad `node50`, et quisque eorum hodie eandem configurationem primam poscit. Manu id facere hebdomadem requireret, et servitor 37 certe in fine differret. Collega inventarium et playbook in `~/ansible` paravit, sed inventarium quinque tantum primos servitores continet, et playbook cum errore consistit. Ansible intervalla intellegit; itaque quinquaginta nomina scribere non debes. Lege nuntium erroris, playbook repara, et ad omnes extende.",
  "g": [
   "Gregem `fleet` in inventario ad omnes 50 servitores intervallo extende, et eos per `ansible fleet -m ping` proba.",
   "Repara playbook `site.yml` et proba id cum `--check`.",
   "Adhibe id, ut `fail2ban` in omnibus 50 servitoribus currat et in accensione incipiat.",
   "Proba alteram actionem nihil mutare, et quod scribit in `~/proof.txt` serva."
  ]
 },
 "sr-aws": {
  "t": "Computatrum alienum, officium tuum",
  "b": "Nubes saepe explicatur ut computatrum alienum, et hoc verum est, sed partem iucundam celat. Amazon aedificium, vim electricam, funes retis et discos fractos curat. Omnia quae supra sunt adhuc tua sunt: systema operandi, renovationes, regulae muri ignei, iura accessus et ratio solvenda. Haec divisio **exemplar officii communis** vocatur, et multi casus ab aliquo incipiunt qui alteram partem id curare credebat.\n\nAdministratori Linux pleraque nota manent. Exemplum EC2 servitor est, et per SSH intras. VPC rete est cum subretibus et viis. Grex securitatis murus igneus est. EBS discus est. Novum est quod omnia haec uno mandato intra pauca secunda creantur, et aeque celeriter evanescere possunt.\n\nDuae consuetudines in nube pluris sunt quam usquam alibi. Prima est curare **identitatem**, quia in nube iura accessus murus exterior sunt. Prefer testimonia temporaria et partes, et claves perpetuas vita. Altera est curare **sumptum**. Servitor oblitus nullum strepitum facit; simpliciter in ratione apparet. Da omni rei nomen et dominum, et dele eam cum perfeceris.\n\nCum vera ratione te exerces, signum sumptus constitue antequam primum servitorem creas, usorem root altero indicio tuere, et experimenta tua eodem vespere fini."
 },
 "cl-login": {
  "t": "Quis sum in nube?",
  "b": "Praebitor nubis est sedes datorum quam mandatis regis. Pro Amazon Web Services instrumentum est `aws`, et omne mandatum eandem formam habet: `aws SERVICE ACTION --option value`. Intra per `aws login`, quod navigatorem tuum aperit et testimonia temporaria servat quae per se exspirant. Duces vetustiores te iubent clavem accessus perpetuam in `aws configure` ponere, sed talis clavis cuilibet qui eam invenit prodest; itaque eam vita quotiens potes. Deinde regionem elige, quia servitores tui in uno certo loco exstant et mandata illum solum locum ostendunt. Antequam aliquid mutas, roga `aws sts get-caller-identity`, quod rationem et usorem scribit quibus laboras. Multi casus sumptuosi in recto terminali cum falsa ratione acciderunt.",
  "k": "Intra per `aws login`, regionem ad `us-east-1` constitue, et identitatem tuam per `aws sts get-caller-identity` inspice."
 },
 "cl-query": {
  "t": "Accurate interroga",
  "b": "Instrumenta nubis in **JSON** respondent, quod programmatis factum est et homines fatigat. Tres viae sunt ad ea sola accipienda quae tibi opus sunt. Optio `--filters` praebitorem sinit servitores idoneos eligere, exempli gratia solos currentes. Optio `--query` deinde campos e responso eligit, et `--output text` aut `--output table` uncos tollit. Tertia via est `jq`, parvum programma quod JSON ex quolibet fonte percolat; itaque etiam cum Docker, Terraform et ministeriis interretialibus operatur. Colum `jq` ut semita legitur: `.Reservations[].Instances[].State.Name` significat, pro quaque reservatione, pro quoque exemplo, nomen status ostendere. Has formulas in virgulas pone, quia unci et asterisci in testa suam significationem habent.",
  "k": "Serva identitates omnium servitorum **currentium** in `~/running.txt` per `--filters` et `--query`. Deinde statum cuiusque servitoris per `aws ec2 describe-instances | jq` ostende."
 },
 "cl-access": {
  "t": "Claves et greges securitatis",
  "b": "Antequam servitorem incipis, duas res para: clavem quae eum aperit et murum circa eum. Mandatum `aws ec2 create-key-pair` par clavium facit et partem privatam semel tantum ostendit; itaque eam statim in fasciculum mittis. Fasciculum per `chmod 400` tuere, quia ssh clavem privatam recusat quam alii legere possunt. Murus **grex securitatis** vocatur, et velut murus igneus extra servitorem operatur: omnia clausa sunt donec regulam addis. Portam 22 soli inscriptioni tuae aperi, quam `curl https://checkip.amazonaws.com` tibi ostendit, et scribe eam cum `/32` ut unam tantum inscriptionem significes. Intervallum `0.0.0.0/0` totum interrete significat, et scrutatores automatici portam 22 apertam intra pauca minuta inveniunt.",
  "k": "Crea par clavium `lab-key` et clavem privatam in `~/.ssh/lab-key.pem` cum modo 400 serva. Crea gregem securitatis `lab-ssh` et portam 22 soli inscriptioni tuae aperi."
 },
 "cl-launch": {
  "t": "Servitorem incipe, utere eo, tolle eum",
  "b": "Nunc verum servitorem uno mandato incipis. Optio `--image-id` systema operandi eligit, `--instance-type` magnitudinem ideoque pretium eligit, et `--key-name` et `--security-groups` iis utuntur quae parasti. Semper nomen adde per `--tag-specifications`, cum servitor sine nomine aenigma sit in proxima ratione. Deinde inscriptionem publicam per `describe-instances` quaere et intra per `ssh -i KEY ubuntu@ADDRESS`, prorsus ut in aliam quamlibet machinam Linux. Solvis quamdiu servitor currit, sive eo uteris sive non. Itaque ultimus gradus ad exercitationem pertinet: `aws ec2 terminate-instances` servitorem in perpetuum delet, dum `stop-instances` eum tantum exstinguit et discum servat.",
  "k": "Incipe servitorem `t3.micro` nomine `lab-web` cum clave tua et grege `lab-ssh`; identitas imaginis in `~/cloud/ami.txt` est. Age `hostname` in eo per SSH ut `ubuntu`, deinde eum dele."
 },
 "cl-vpc": {
  "t": "Tuum ipsius rete in nube: VPC",
  "b": "Quisque servitor in AWS in **VPC** habitat, reti privato quod ad te solum pertinet. Intervallum inscriptionum eius eligis, exempli gratia `10.50.0.0/16`, et in **subretia** dividis, quodque in una zona sedis datorum. Subrete non propter nomen publicum est. Publicum est si **tabula viarum** eius inscriptiones ignotas, quae `0.0.0.0/0` scribuntur, ad **portam interretis** mittit, et privatum est si haec via deest. Prudens consilium solum distributorem oneris in subretia publica ponit, servitores et repositoria datorum in privata. Cum novus servitor attingi non potest, catenam hoc ordine inspice: inscriptionem publicam, viam ad portam, gregem securitatis, et denique murum igneum et ministerium in ipso servitore. Quodque mandatum identitatem scribit quam proximum poscit, et haec una causa est cur homines mox ad Terraform transeant.",
  "k": "Aedifica subrete publicum: VPC cum `10.50.0.0/16`, subrete cum `10.50.1.0/24`, portam interretis adiunctam, et tabulam viarum cum via communi quae cum subreti coniuncta sit."
 },
 "cl-ebs": {
  "t": "Disci qui servitorem superant: EBS",
  "b": "Discus servitoris in nube est discus retis qui **volumen EBS** vocatur. A servitore liber est; itaque eum seiungere, alii adiungere, et dum in usu est augere potes. **Imago momenti** est exemplar voluminis uno momento, et solae partes mutatae servantur; itaque crebrae imagines parvo constant. Ex imagine quovis tempore novum volumen creas, et sic data restituis aut servitorem exscribis. Ante quamque mutationem periculosam imaginem cape, et descriptionem ei da, cum post mensem nemo meminerit quid `snap-0lab1` fuerit. Ministerium **AWS Backup** imagines statis temporibus pro multis servitoribus creat et veteres delet. In repositoriis datorum scriptiones paulisper siste aut instrumentis repositorii utere, quia imago media in transactione dimidium eius tantum continere potest.",
  "k": "Cape imaginem voluminis `vol-0data` cum descriptione `before upgrade`. Crea ex ea novum volumen in zona `us-east-1a`, et adiunge id ad `web-prod` (`i-0111111lab`)."
 },
 "cl-scale": {
  "t": "Distributores oneris et Auto Scaling",
  "b": "In nube servitorem aegrum non reficis, sed substituis. **Elastic Load Balancer** visitatores accipit et a quoque servitore constanter paginam probationis petit, quae **inspectio valetudinis** est. Servitor qui recte non respondet visitatores non iam accipit. Post eum **grex Auto Scaling** curat ut numerus servitorum optatus currat, inter minimum et maximum quae tu constituis. Si unus evanescit, grex novum ex exemplari incipit; si onus crescit, plures addit. Hoc solum operatur si servitor quovis tempore abici potest; itaque data in repositorium datorum aut in S3 pertinent, numquam in servitorem solum. Mandatum `describe-target-health` statum una cum causa ostendit, et causa tibi dicit ubi quaerendum sit: codex status falsus ad programma spectat, tempus exactum ad rete aut gregem securitatis.",
  "k": "Inveni servitorem aegrum post distributorem oneris, et sine gregem eum substituere per `terminate-instance-in-auto-scaling-group`. Deinde capacitatem optatam gregis `web-asg` ad `4` auge."
 },
 "cl-watch": {
  "t": "CloudWatch: mensurae, acta et signa",
  "b": "AWS quemque servitorem sine auxilio tuo metitur, et **CloudWatch** numeros servat. **Mensura** series numerorum est, velut `CPUUtilization`. **Grex actorum** textus multorum servitorum uno loco colligit, et `aws logs tail NAME --since 1h` novissimas lineas ostendit, paene ut `tail -f`. **Signum** mensuram cum limine comparat et te per thema ministerii nuntiorum SNS certiorem facit. Signum quod infra est ut sententiam lege: si medium onus processoris supra 80 centesimas est, in duobus spatiis 300 secundorum continuis, tum nuntium mitte. Numerus spatiorum te a falsis signis tuetur. Usus memoriae et disci in mensuris communibus desunt, quia AWS in systema tuum inspicere non potest; ad haec procuratorem CloudWatch in servitore instituis.",
  "k": "Inspice gregem actorum `/lab/web`. Deinde crea signum `cpu-high` pro `web-prod` (`i-0111111lab`): media `CPUUtilization` supra 80 in 2 spatiis 300 secundorum, cum nuntio ad thema `oncall`."
 },
 "cl-ssm": {
  "t": "Partes IAM et Systems Manager",
  "b": "Programmata in servitore saepe accessu ad AWS egent, et falsa solutio est clavem accessus in discum exscribere. Recta est **pars IAM**: eam per descriptionem exempli servitori adiungis, et AWS testimonia brevis vitae distribuit quae se ipsa renovant. Nullum secretum est quod effluere possit. Cum tali parte servitor etiam per **Systems Manager** regi potest. Procurator eius ab interiore parte ad AWS conectitur; itaque nulla porta 22 aperta, nullo hospite transitus, nullis clavibus SSH eges, et omne mandatum una cum nomine hominis notatur. Per `aws ssm send-command` scriptum in uno servitore aut in centenis agis, et `start-session` testam aperit. Si servitor in `describe-instance-information` non apparet, plerumque ei pars deest, et haec ipsa est difficultas servitoris `web-prod`.",
  "k": "Cognosce quos servitores Systems Manager noverit. Adiunge descriptionem exempli `ssm-profile` ad `web-prod` (`i-0111111lab`), age `uptime` in eo per `send-command`, et effectum lege."
 },
 "cl-dns": {
  "t": "Route 53 et CloudFormation",
  "b": "**Route 53** est ministerium DNS societatis AWS. Dominium est **zona hospitata**, et tabulas continet, velut tabulam `A` quae nomen cum inscriptione coniungit. Tabulam manu scribere posses, sed incommoda iam nosti. **CloudFormation** est ipsius AWS ministerium infrastructurae ut codicis: exemplar in YAML opes describit, et AWS eas simul ut **acervum** creat. Notio eadem est quae in Terraform. Differunt in eo quod CloudFormation cum AWS solo operatur et statum pro te servat, dum Terraform cum multis praebitoribus operatur. Si gradus deficit, CloudFormation per se ad statum priorem redit. In nuntiis de muneribus utrumque invenies, et cum unum intellegis, alterum unum diem poscit. Unum pro quoque incepto elige, quia duo instrumenta quae eandem rem regunt inter se pugnabunt.",
  "k": "Lege `~/cloud/dns.yml`, explica id ut acervum `lab-dns`, et tabulas zonae hospitatae `Z0LABZONE` enumera."
 },
 "cl-sc-bill": {
  "t": "Casus 1: Ratio inopinata",
  "b": "Ratio nubis huius mensis quater maior est quam solet, et curatores pecuniae hodie responsum volunt. Aliquis servitores probationis ad demonstrationem incepit et oblitus est, et saltem unus eorum machina maxima est. Quisque servitor notam nomine `Env` habet, quae `prod` est in veris systematis et `test` in ceteris omnibus. Enumera omnes servitores cum nomine, magnitudine, statu et nota antequam quicquam tangis. Deletio ultima est; itaque quamque identitatem bis lege, quia repositorium datorum verum in eodem indice est.",
  "k": "Dele omnes servitores cum nota `Env=test`, etiam eum qui sistitur, et servitores veros currentes serva. Nomina servitorum sublatorum in `~/bill.txt` serva."
 },
 "cl-sc-leak": {
  "t": "Casus 2: Clavis divulgata",
  "b": "Hora 06:40 nuntius automaticus advenit: clavis accessus usoris `deploy-bot` in repositorio Git publico inventa est. Commissum delere non iuvat, quia ignoti clavem intra pauca minuta exscripserunt. Recto ordine age, id est primum clavem inutilem fac, deinde alias ianuas apertas quaere. Relatio securitatis duas alias difficultates nominat: situla `customer-exports` a toto orbe legi potest, et grex securitatis `web-sg` SSH undique permittit. Omnes tres claude neque situm ex interreti tolle.",
  "g": [
   "Clavem accessus `LABKEY-BOT-0001` usoris `deploy-bot` exstingue aut dele.",
   "Omnem accessum publicum ad situlam `customer-exports` prohibe, sed fasciculos eius serva.",
   "Tolle regulam in `web-sg` quae portam 22 pro `0.0.0.0/0` aperit.",
   "Permitte portam 22 in `web-sg` solum ex tua ipsius inscriptione (roga `https://checkip.amazonaws.com`), et portas 80 et 443 apertas serva."
  ]
 },
 "sr-backup": {
  "t": "Nemo exemplar servatum vult",
  "b": "Sapiens sententia inter administratores est: nemo exemplar servatum vult, omnes **restitutionem** volunt. Anno 2017 notum pulpitum programmatorum repositorium datorum suum casu delevit. Tum sodales cognoverunt plures ex quinque modis servandi diu non operatos esse, neque quemquam id animadvertisse. Rem palam et honeste narraverunt, et ex eo tempore fabula in omni institutione narratur.\n\nVetus regula adhuc optima est: **3-2-1**. Serva tria exemplaria datorum tuorum, in duobus generibus repositorii diversis, et unum eorum in alio loco. Hodie multi addunt unum exemplar mutari non posse debere, quia programmata extorsionis hodierna primum exemplaria servata quaerunt et ea quoque cryptant.\n\n## Tria quae exemplar servatum non sunt\n\n- **RAID** contra discum fractum tuetur, non contra fasciculum deletum.\n- **Replicatio** omnem errorem statim in alteram machinam exscribit.\n- **Imago momenti** in eodem repositorio una cum illo repositorio perit.\n\nOmnia tria utilia sunt, sed solum exemplar separatum quod iam semel restituisti nomen meretur. Itaque hoc caput omnem exercitationem restitutione finit, et ultimus casus servitorem totum aufert."
 },
 "dp-backup": {
  "t": "Exemplar servatum quod restituisti",
  "b": "Exemplar servatum quod numquam restitutum est spes tantum est. Crea archivum per `tar -czf ~/backups/shop.tar.gz -C /srv shop`, ubi `-C` efficit ut tar primum in `/srv` intret, ut archivum `shop/...` contineat, non longam semitam absolutam. Enumera ea quae insunt per `tar -tzf` ut videas quid re vera intus sit. Deinde directorium in aliam machinam exscribe per `rsync -a ~/backups/ deploy@db01:backups/`, quia exemplar in eodem disco una cum primo perit. Virgula in fine fontis ea significat quae in hoc directorio sunt, et rsync ea sola transfert quae mutata sunt. Denique archivum in directorium vacuum explica et fasciculos inspice, cum haec parva probatio sola valeat.",
  "k": "Collige `/srv/shop` in `~/backups/shop.tar.gz`, enumera archivum, exscribe id in `deploy@db01:backups/` per `rsync` (clavis tua ibi iam instituta est), et explica id in `~/restore` ad probandum."
 },
 "br-restic": {
  "t": "Per incrementa et cryptatum: Restic",
  "b": "Archivum plenum quaque nocte simplex est, sed eadem data iterum iterumque exscribit. Exemplar **per incrementa** ea sola servat quae ab ultimo mutata sunt. Instrumenta hodierna velut **Restic** et **BorgBackup** longius procedunt: fasciculos in partes dividunt, quamque partem semel tantum servant, et omnia cryptant antequam ex servitore exeunt. Quodque exemplar tamen plenum videtur, et imago momenti vocatur. Repositorium esse potest directorium, servitor per SFTP attactus, aut situla in S3. Primum mandatum est `init`, et tesseram poscit. Sine hac tessera exemplar nihil valet; itaque eam etiam extra servitorem serva. Regula retentionis velut `forget --keep-daily 7 --prune` veteres imagines tollit, `check` repositorium probat, et `restore latest --target FOLDER` est mandatum cuius causa cetera omnia exstant.",
  "k": "Crea fasciculum tesserae `~/.restic-pass` cum modo 600 et repositorium `/srv/restic`. Serva `/srv/shop`, adde fasciculum `/srv/shop/news.txt`, iterum serva, repositorium inspice, et novissimam imaginem in `~/restore` restitue. Utere `sudo` pro restic."
 },
 "br-database": {
  "t": "Repositoria datorum suum exemplar poscunt",
  "b": "Fasciculos repositorii datorum currentis simpliciter exscribere non potes, quia ea semper mutat, et exemplar dimidia parte vetus, dimidia novum esset. Utere potius instrumento ipsius repositorii. In PostgreSQL mandatum `pg_dump shopdb > shopdb.sql` imaginem congruentem unius momenti scribit, dum programma laborare pergit. Effectus textus est cum omnibus mandatis quae ad repositorium iterum aedificandum necessaria sunt. Exemplar quod a disco pleno abscissum est primo aspectu bonum videtur; itaque finem fasciculi per `tail` inspice, ubi verbum **complete** apparere debet. Deinde id in repositorium probationis per `createdb` et `psql` restitue, et numerum versuum cum primo compara. Pro repositoriis maximis aut gravissimis est etiam **replicatio**, alter servitor qui omnem mutationem sequitur. Contra machinam fractam iuvat, sed exemplar servatum non est, quia omnem deletionem casu factam intra secundum repetit.",
  "k": "Exscribe `shopdb` in `~/shopdb.sql` et finem fasciculi inspice. Restitue id in novum repositorium `shop_test`, et ibi versus tabulae `orders` numera."
 },
 "cl-s3": {
  "t": "Repositorium sine disco",
  "b": "Repositorium obiectorum fasciculos in **situlis** servat quae numquam implentur, et in AWS ministerium S3 vocatur. Mandata nota videntur: `aws s3 ls` enumerat, `aws s3 cp` exscribit, et `aws s3 rm` delet, nisi quod semita remota a `s3://` incipit. Situlam per `aws s3 mb` creas, et nomen eius in toto orbe unicum esse debet. Ad exemplaria servanda utere `aws s3 sync`, quod solos fasciculos novos et mutatos imponit, sicut rsync. Accende **versiones**, ut fasciculus superscriptus aut deletus revocari possit. Novae situlae privatae sunt, et ita manere debent, quia paene omnis celebris effluxio datorum e nube situla fuit quam aliquis manu publico aperuit.",
  "k": "Crea situlam `shop-backups-lab`, versiones accende, directorium `~/backups` in `s3://shop-backups-lab/daily/` per `sync` impone, et effectum enumera."
 },
 "br-plan": {
  "t": "RPO et RTO: quam male fieri licet?",
  "b": "Antequam instrumentum eligis, duae quaestiones responsum poscunt, et ad negotium pertinent, non ad artificem. **Recovery Point Objective** dicit quantum datorum amitti liceat: RPO 24 horarum significat unum exemplar quaque nocte satis esse. **Recovery Time Objective** dicit quamdiu restitutio durare possit: RTO 4 horarum significat in fine huius temporis omnia rursus operari debere. Utrumque pecuniam constat; itaque taberna interretialis et vetus archivum diversos numeros poscunt. Deinde rem veram cum consilio compara, quia exemplaria servata tacite deficiunt. Hodie est 13 Decembris, et index punctorum restitutionis pro quoque servitore ostendit quando ultimum bonum exemplar factum sit. Consilium scribe cum ordine graduum, loco tesserarum et hominibus vocandis, et serva id ubi legere possis etiam si servitor periit. Exerce id saltem semel in anno.",
  "k": "RPO constitutum est 24 horarum. Inveni servitorem cuius novissimum punctum restitutionis vetustius est, et nomen eius in `~/rpo-broken.txt` serva. Deinde scribe `~/dr-plan.txt` cum lineis quae a `RPO:`, `RTO:`, `Restore:` et `Contact:` incipiunt."
 },
 "dp-sc-restore": {
  "t": "Casus 3: Servitor qui combustus est",
  "b": "In sede datorum incendium fuit, et haec machina vacua in locum successit. Directorium programmatis `/srv/shop` periit, nullum ministerium institutum est, et nginx de taberna nihil scit. Bonus nuntius est aliquem exemplaria servata serio curavisse: novissimum archivum in db01 est, et fasciculi configurationis in `~/deploy` sunt. Omnia ordine prudenti restitue: accessum ad db01 para, archivum arcesse, fasciculos restitue, ministerium incipe, et situm divulga. Hic est dies cuius causa omnes exercitationes taediosae factae sunt.",
  "k": "Arcesse `/home/deploy/backups/shop.tar.gz` ex `deploy@db01`, restitue `/srv/shop`, age `shop` ut ministerium quod in accensione incipit, et `http://shop.example.com` reduc."
 },
 "sr-containers": {
  "t": "A machinis ad capsas",
  "b": "Primo unum programma in quoque servitore erat, et plerique servitores taedio afficiebantur. Circa annum 2000 machinae virtuales effecerunt ut multa systemata plena in uno ferramento currere possent. Anno 2013 Docker aliam notionem vulgavit: cur omnino systema plenum incipere, si programma solis fasciculis suis et paulo separationis eget?\n\n**Machina virtualis** suum nucleum continet et totum computatrum e programmatis factum est. Secunda aut minuta poscit ut incipiat, et systemata severe separat. **Capsa** processus tantum est qui suos fasciculos et suum rete videt. Statim incipit, et centenae in uno hospite locum habent. Neutra alteram substituit. Capsae saepissime intra machinas virtuales currunt, et in nube hoc solitum est.\n\nIn parte machinarum virtualium tribus nominibus occurres. **KVM** pars Linux est et fundamentum plerarumque nubium. **Proxmox VE** id commodum facit et optima electio est laboratorio domestico. **VMware** per viginti annos norma in magnis societatibus fuit; multae nunc propter licentias mutatas alia quaerunt; itaque utriusque partis scientia utilis est.\n\nDe **Kubernetes** tecum honestus esse debes. Difficultates solvit societatum quae multa ministeria et multas machinas habent, et suas difficultates secum fert. Intellege notiones, disce statum examinis machinarum legere, neque id pro uno situ interretiali institue."
 },
 "cl-docker": {
  "t": "In capsam id pone",
  "b": "**Capsa** programma una cum omnibus quibus eget portat; itaque in computatro tuo portabili et in nube eodem modo currit. Praeceptum est fasciculus textus nomine `Dockerfile`, et `docker build -t NAME:VERSION .` id in **imaginem** vertit. Punctum in fine significat fasciculos huius directorii materiam aedificandi esse. Per `docker run -d -p 8080:80` capsam in recessu incipis et portam 8080 servitoris cum porta 80 interiore coniungis. Mandata `docker ps` et `docker logs NAME` prima duo sunt quibus eges cum aliquid male cedit. Ut imagine alibi utaris, da ei inscriptionem repositorii imaginum per `docker tag` et impone eam per `docker push`. Tesseram per canalem trade cum `--password-stdin`, quia tessera in linea mandatorum in historia testae manet.",
  "k": "In `~/cloud/site` aedifica `shop-site:1.0`, age eam ut `site` in porta 8080, et proba eam per `curl`. Intra in `ghcr.io` ut `student` cum tessera in `~/cloud/registry-token`, deinde imaginem ut `ghcr.io/student/shop-site:1.0` impone."
 },
 "ct-compose": {
  "t": "Plures capsae simul: Docker Compose",
  "b": "Verum programma raro solum est; eget repositorio datorum, memoria celeri, aut servitore interretiali in fronte. **Docker Compose** omnia in uno fasciculo describit, `compose.yaml`. Quodque sub `services` scriptum capsa fit, et omnes capsae unius incepti rete privatum communicant in quo inter se nomine inveniunt; itaque programma simpliciter ad `db` conectitur. Ea sola ministeria quae sub `ports` aliquid scriptum habent extrinsecus attingi possunt, et repositorium datorum unum ex eis esse non debet. Data capsae cum ea evanescunt, nisi **volumine** uteris, quod renovationem superat. Mandatum `docker compose up -d` omnia creat aut renovat, `docker compose ps` et `docker compose logs` statum ostendunt, et `docker compose down` capsas tollit sed volumina servat. Scribe versiones fixas velut `postgres:18`, non `latest`, ne proxima inceptio aliquid inopinatum afferat.",
  "k": "In `~/stack` lege `compose.yaml`, inceptum in recessu incipe, inspice num ambo ministeria currant, et situm in porta 8080 aperi."
 },
 "ct-kubernetes": {
  "t": "Kubernetes: gubernator automaticus capsarum",
  "b": "Compose capsas in una machina agit. **Kubernetes** eas in multis agit, et numquam desinit ea quae vis cum iis quae exstant comparare. Minima unitas est **pod**, qui unam aut plures capsas continet. Ipse paene numquam pod creas; **Deployment** scribis, quod dicit quam imaginem velis et quot exemplaria. Si pod moritur, novus apparet, et si tota machina deficit, pod eius ad alias transeunt. **Service** mutantibus pod unum nomen fixum dat. Instrumentum est `kubectl`: `apply -f` fasciculum tuum mittit, `get pods` effectum ostendit, et `scale` numerum exemplarium mutat. Cum imaginem mutas, Kubernetes pod gradatim substituit, et `kubectl rollout undo` ad priorem versionem redit. Primum disce statum eius legere, quia `ImagePullBackOff` et `CrashLoopBackOff` frequentissimi hospites tui erunt.",
  "k": "Adhibe `~/k8s/web.yaml` et `web` ad 4 exemplaria auge. Dele unum pod et specta eum substitui. Deinde imaginem ad `nginx:1.99` renova, quae non exstat, inspice pod, et renovationem revoca."
 },
 "ct-kvm": {
  "t": "Machinae virtuales: KVM, Proxmox et VMware",
  "b": "Capsa nucleum hospitis sui communicat, dum **machina virtualis** suum affert et ut computatrum plenum se gerit. Hoc plus memoriae constat, sed systemata severe separat et etiam alia systemata operandi agit. Linux artem insitam habet: **KVM** pars nuclei est, et `virsh` id e terminali regit. **Proxmox VE** faciem interretialem, examina machinarum et exemplaria servata circa KVM ponit, et in laboratoriis domesticis et societatibus minoribus gratum est. **VMware** in magnis societatibus adhuc frequens est; verba differunt, sed hospites, machinae virtuales, imagines momenti et translatio machinae currentis in alium hospitem ubique exstant. **Imago momenti** statum machinae ante mutationem periculosam servat et eum intra secunda reducit. Exemplar servatum non est, quia in eodem repositorio iacet, et veteres imagines crescunt et machinam tardant. Dele eas cum mutatio se probavit.",
  "k": "Enumera omnes machinas virtuales, incipe `lab-vm`, cape imaginem `before-update`, et imagines enumera."
 },
 "cl-sc-ship": {
  "t": "Casus 3: Emitte id",
  "b": "Cras situs novi producti publicus fit, et collega qui eum paravit in aeroplano sedet. Inceptum Terraform in `~/cloud/infra` et inceptum capsarum in `~/cloud/site` ambo paene perfecta sunt, et paene perfectum significat neutrum operari. Nuntios errorum diligenter lege, quia utrumque instrumentum ipsam difficultatem nominat. Postea cura ut situs quaque nocte in repositorium nubis exscribatur nemine de eo cogitante. Fini parvo indice, ut proximus homo sciat quid currat.",
  "g": [
   "Repara `~/cloud/infra/main.tf` et adhibe id, ut servitor `tf-web` currat.",
   "Repara `~/cloud/site/Dockerfile`, aedifica imaginem `product:1.0`, et age eam ut capsam `product` in porta 8080.",
   "Scribe scriptum exsequibile `~/ship.sh` quod `~/cloud/site` cum `s3://team-assets-lab/site/` congruere faciat, et semel id age.",
   "Constitue `~/ship.sh` per cron quaque nocte hora 03:00 agendum.",
   "Nomina omnium servitorum currentium in `~/inventory.txt` serva."
  ]
 },
 "sr-professional": {
  "t": "Pars quae in terminali non est",
  "b": "Roga administratores peritos cur aliquis tempus probationis non superaverit, et raro audies illum mandatum aliquod nescivisse. Audies neminem scivisse quid ageret, mutationem nuntiatam non esse, aut difficultatem per biduum celatam esse.\n\nIn munere longinquo hoc bis valet. Collegae te laborare non vident; nuntios tuos, tesseras operum et documenta vident. Scribe quid facturus sis, dic cum perfectum est, et mature dic cum haeres. Sententia honesta velut \"has tres res per horam temptavi et auxilio egeo\" signum fortitudinis est, et omnibus diem servat.\n\nLibertas in opere significat te difficultatem ad finem perducere posse, non te numquam rogare. Bonum iudicium in parvis consiliis apparet. Quae tessera operis prima? Nunc reparare an in tempore curationis? Meumne est consilium, an approbatione egeo? Cum duae viae aeque bonae sunt, elige eam quae revocari potest.\n\nEt disce relationem **sine culpa** scribere. \"Scriptum variabilem vacuam permittebat\" ad scriptum melius ducit. \"Petrus erravit\" ad collegas ducit qui errores suos celant. Aliquando tu Petrus eris, omnes sumus."
 },
 "pr-change": {
  "t": "Mutationes regere: primum cogita, deinde scribe",
  "b": "Plures defectus a mutationibus praeparatis quam a ferramentis fractis oriuntur. **Mutationum moderatio** ut scribarum negotium sonat, sed medulla eius quattuor quaestiones honestae sunt quibus respondes antequam incipis. Quid prorsus mutabitur? Quid male cedere potest, et quis id animadverteret? Quomodo probabo id successisse? Quomodo redeo, et quantum temporis id poscit? Collega responsa legit et saepe videt quid praetermiseris. Tesseram operis ita scribe ut alius mutationem perficere possit, tempus elige quo pauci systemate utuntur, et iis dic quos res tangit. Si viam reditus describere non potes, ad incipiendum paratus non es. Et si aliquid inopinatum in mutatione accidit, siste et redi, noli hora secunda noctis progrediendo reparare.",
  "k": "Proxima hebdomade taberna ad editionem `v2` transit. Scribe tesseram mutationis `~/change.txt` cum lineis quae a `Change:`, `Risk:`, `Test:`, `Rollback:` et `Window:` incipiunt. Reditus editionem nominare debet ad quam redis."
 },
 "dp-release": {
  "t": "Editionem emitte, et eam revoca",
  "b": "Numquam novam versionem super veterem exscribe, quia tum nulla via reditus est. Potius quaeque editio suum directorium accipit, velut `/srv/shop/releases/v2`, et vinculum symbolicum nomine `/srv/shop/current` ad eam spectat quae in usu est. Explicatio tum tantum mutatio vinculi est: `sudo ln -sfn /srv/shop/releases/v2 /srv/shop/current`. Optio `-f` vetus vinculum substituit, et `-n` curat ut ipsum vinculum substituas nec in directorium post id scribas. Post mutationem ministerium iterum incipe et effectum per `curl` inspice, quia programma iam currens adhuc veteri codice utitur. Reditus idem mandatum est cum directorio vetere; itaque secunda tantum poscit nec audacia eget.",
  "k": "Exscribe `~/deploy/v2` in `/srv/shop/releases/v2`, fac ut `current` ad id spectet, `shop` iterum incipe et inspice per `curl localhost:3000`. Deinde casum urgentem exerce: fac ut `current` rursus ad `v1` spectet et iterum incipe."
 },
 "pr-docs": {
  "t": "Documenta quibus aliquis utitur",
  "b": "In sodalicio longinquo te vertere et collegam rogare non potes; itaque scientia scripta colloquii locum tenet. Utilissimum documentum est **runbook**: brevia praecepta pro uno casu, cum mandatis quae exscribi possunt. Scribe id homini fesso qui systema non novit, quia aliqua nocte tu is eris. Dic quomodo difficultas agnoscatur, qui gradus faciendi sint, quomodo successus inspiciatur, et quis vocandus sit si non iuvat. Serva id iuxta configurationem in Git, ubi mutationes conspicuae sunt et nemo falsum exemplar mutat. Optimum tempus scribendi est statim postquam aliquid solvisti, et optima probatio est alium textum sequi sinere. Numquam tesseras in eo scribe, sed solum locum ubi servantur.",
  "k": "Crea repositorium `~/runbooks`. Scribe `shop-down.md` cum lineis quae a `Symptom:`, `Steps:`, `Check:` et `Escalate:` incipiunt, et committe id."
 },
 "pr-explain": {
  "t": "Explica id iis qui Linux non curant",
  "b": "Dum aliquid iacet, venditores de procuratore inverso audire nolunt. Quattuor res scire volunt: quid non operetur, quem res tangat, quid fiat, et quando rursus a te audituri sint. Omitte verba artis, nomina programmatum et coniecturas de culpa. Noli horam reparationis promittere si eam nescis, sed semper promitte horam **proximi nuntii**, et hoc promissum serva etiam si nihil novi est. Brevis et tranquillus nuntius quoque spatio 30 minutorum plus fiduciae parit quam explicatio perfecta post tres horas. Eadem ars in opere cotidiano iuvat, cum explicare debes cur renovatio exspectare non possit aut cur servitor pecuniam constet. Primum dic quid lectori significet, et singula iis tantum da qui rogant.",
  "k": "Taberna ab hora 14:10 iacet, clientes emere non possunt, et tu ultimam versionem quae operabatur restituis. Scribe in `~/update.txt` nuntium 15 ad 60 verborum venditoribus: sine verbis artis, et cum hora proximi nuntii, exempli gratia `14:45`."
 },
 "pr-sc-oncall": {
  "t": "Casus: Prima nox tua in statione",
  "b": "Hora est 22:40, solus es, et tres tesserae operum apertae sunt. Tessera 1: collega novum colorem nuntio ingressus vellet. Tessera 2: taberna non respondet, et clientes queruntur. Tessera 3: monitum disci in hoc servitore a meridie viget, et discus paene plenus est. Nemo tibi ordinem dicit, et eum eligere pars operis est. Tesserae 2 et 3 inter se cohaerent. Ministerium restitue, indicia serva, venditoribus verbis simplicibus nuntia, et relationem relinque quam sodales cras mane legere possint.",
  "g": [
   "Scribe numerum tesserae quam primam tractas in `~/first.txt`.",
   "Spatium disci libera (infra 70% occupatum), sed `/var/log/auth.log` et omnia in `/srv` serva.",
   "Tabernam restitue, ut `http://shop.example.com` respondeat.",
   "Scribe nuntium venditoribus in `~/update.txt`: 10 ad 60 verba, sine verbis artis.",
   "Scribe `~/report.txt` cum lineis quae a `Symptom:`, `Cause:`, `Fix:` et `Prevent:` incipiunt, et fasciculum nomina qui discum implevit."
  ]
 },
 "sr-homelab": {
  "t": "Aedifica id, et ostendere possis",
  "b": "Testimonium dicit te probationem superavisse. Laboratorium domesticum dicit te rem fecisse, et quaestioni respondet quae omnem tironem sollicitat: quomodo usum accipio sine munere, et munus sine usu? Ferramentis caris non eges. Computatrum vetustius cum 16 GB memoriae tres parvas machinas virtuales agere potest.\n\n## Consilium\n\n- Tres machinae virtuales Linux in reti privato cum regulis muri ignei.\n- Una earum hospes administrationis est, cum clavibus SSH et Ansible.\n- Prometheus et Grafana omnes tres observant.\n- Parvus situs in uno servitore currit.\n- Exemplaria automatice servata, et probatio restitutionis scripta.\n- Renovationes securitatis, acta et saltem unum signum utile.\n\nProximo gradu haec omnia in simulatione aedificas. Postea fac id re vera, et frange id consulto: imple discum, dele fasciculum, exstingue machinam. **Relatio casus** de tali vespere in colloquio pluris est quam index instrumentorum.\n\nDivulga effectum in repositorio GitHub cum schemate, playbook, imaginibus tabularum et notis restitutionis. Tolle tesseras, claves et veras inscriptiones **ante** primum commissum, quia Git omnia meminit. Qui id legit intra duo minuta intellegere debet quid aedificaveris et cur."
 },
 "hl-final": {
  "t": "Opus finale: Laboratorium domesticum",
  "b": "Hoc est opus quod conductori ostendere potes. Tres machinas habes: haec est hospes centralis administrationis, et `web01` et `db01` sunt servitores quos regit. Nihil adhuc coniunctum est. Aedifica totum ambitum: accessum tutum, automata, murum igneum, observationem, situm, exemplar servatum et probatum, renovationes et documenta. Fasciculi in `~/monitoring` et playbook `~/ansible/site.yml` ad usum parati sunt. Ordo fixus non est, sed quaedam partes aliis egent; itaque ab accessu incipe. Cum hic perfeceris, idem cum tribus veris machinis virtualibus aedifica, quia tum omnis linea documentorum tuorum tua ipsius est.",
  "g": [
   "**Accessus:** crea clavem SSH et institue eam pro `deploy` in `web01` et `db01`.",
   "**Automata:** institue Ansible, et adhibe `~/ansible/site.yml` ad ambos servitores.",
   "**Murus igneus:** in hoc hospite SSH solum ex `192.168.1.0/24` permitte, et portam 80 claude, quae hic necessaria non est.",
   "**Observatio:** age Prometheus cum omnibus tribus machinis `up`, et Grafana cum Prometheus ut fonte datorum.",
   "**Situs:** exscribe `~/homelab/site/index.html` in `/var/www/index.html` in `web01`, et inspice `http://web01`.",
   "**Exemplar servatum:** serva `~/homelab` per Restic in repositorio `~/restic`, et restitue id in `~/restore` ad probandum.",
   "**Renovationes:** institue omnes renovationes et `unattended-upgrades`.",
   "**Documenta:** in `~/homelab` scribe `README.md` cum titulis `# Architecture`, `# Setup` et `# Troubleshooting`, adde exemplar playbook, omnia committe, et mitte ad repositorium remotum nomine `origin`."
  ]
 },
 "sr-career": {
  "t": "Testimonia et via ulterior",
  "b": "Testimonia ianuas aperiunt, praesertim hominibus sine gradu academico aut sine multorum annorum usu. Laboratorium non substituunt, sed studio tuo ordinem dant, et quidam nuntii de muneribus ea nominatim poscunt. Inspice nuntios de muneribus quae vis et numera quae testimonia appareant, antequam pro probatione solvis.\n\n- **CompTIA Linux+** fundamenta lata complectitur, a nulla distributione pendens.\n- **Red Hat RHCSA** probatio practica est in vero systemate, in societatibus magni aestimata.\n- **Red Hat RHCE** in ea nititur et de automatis per Ansible est.\n- **AWS Solutions Architect – Associate** de systematis nubis excogitandis est.\n- **AWS CloudOps Engineer – Associate** de iis regendis est. Usque ad Septembrem anni 2025 SysOps Administrator – Associate vocabatur, et multi duces vetustiores et nuntii de muneribus adhuc eo nomine utuntur.\n\nFortis coniunctio huic cursui est **RHCSA una cum AWS CloudOps Engineer**: altera partem Linux probat, altera partem nubis.\n\n## Tres viae\n\n**Administrator systematum Linux** servitores, accessus, renovationes et casus curat. **Machinator systematum nubis** AWS, retia, automata et securitatem addit. **Machinator DevOps aut fidei systematum** etiam cum programmatis tradendis, capsis et fide magnorum systematum laborat. Hae tres viae inter se tangunt, et plerique eas hoc ordine percurrunt. Hodie statuere non debes. Fundamenta eadem sunt, et ea modo percurristi."
 }
};
