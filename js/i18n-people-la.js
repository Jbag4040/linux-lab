/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 11 in Latin. s: per step what the customer says, then three times [answer, reaction, note], in the order of srv-people.js.
export default {
  'ppl-intro': { t: 'Nemo vocat quia omnia bene se habent', b: `Servitoria reficere didicisti. Hoc caput de altera parte officii agit. Die bono nemo te vocat. Homines vocant cum laborare non possunt, cum sero veniunt, cum timent ne ipsi in culpa sint. Vox quam audis saepe non ad te pertinet. Ad duas horas proximas diei eorum pertinet.

Clientes difficiles aliquid commune habent: **intellegi** volunt priusquam iuvari volunt. Si primam partem omittis, eam repetunt, sed clarius. Una sententia satis est. Dic tuis verbis quid desit et quid hoc illis significet, deinde quid agas et quando iterum a te audituri sint.

## Tria instrumenta quae semper conveniunt

- **Repete.** «Taberna iacet, et epistula ante decem minuta missa est.» Nunc sciunt te audivisse.
- **Tempus dic.** «Media hora te vocabo, etiam si nihil novi habeo.» Et deinde fac.
- **Viam offer.** Si negandum est, nega petitionem, non necessitatem: «Root tibi dare non possum, sed hoc directorium possum.»

In colloquiis huius capitis eligis quid dicas. Sententia perfecta non est, et plura responsa bona sunt. Quaedam nocent, et videbis cur. In duobus casibus ultimis utrumque simul facis: cum homine loqueris **et** servitorium reficis. Tale est hoc officium.` },
  'ppl-angry': { t: 'Illa quae clamat', b: 'Epistula tabernae hora nona ad omnes clientes missa est. Decem minutis post taberna respondere desiit. Dana ex mercatura vocat, neque salutat.', w: 'Dana, mercatura', s: [
    ['Quadraginta milia hominum nunc nexum mortuum premunt! De hac epistula vos ante DUAS HEBDOMADES monui! Legitne quisquam apud vos litteras?',
      ['Primum quaeso te compone, deinde ut adulti loqui possumus.', 'Noli mihi dicere ut me componam!', 'Nemo umquam hac sententia placatus est. Dicit enim: animus tuus difficultas est, non taberna.'],
      ['Quadraginta milia hominum et taberna mortua. Intellego. Iam in servitorio sum, mane mecum si vis.', 'Ita. Bene. Maneo.', 'Repetivisti quod illi grave est, et iam coepisti. Non iam ei clamandum est.'],
      ['Potesne quaeso tesseram aperire? Ita ad rectum gregem perveniet.', 'TESSERAM? Pulchre. Et quid fit donec aliquis eam legat?', 'Tesserae rectae sunt, et alio tempore ipsa consentiret. Nunc ut ianua clausa sonat.']],
    ['Quid ergo est? Quinque minuta an quinque horas? Aliquid praefectae meae dicendum est.',
      ['Intra quinque minuta iterum curret, id tibi promitto. Dic praefectae.', 'Quinque minuta. Hoc scribo.', 'Id nondum scis. Post sex minuta bis decepta erit.'],
      ['Id nondum dicere possum. Nunc quidvis esse potest, etiam machina ipsa.', 'Quidvis. Mirabile.', 'Verum est. Sed sententia praefectae danda ei opus est, et haec non est.'],
      ['Nondum scio. Hora 9:25 tibi dicam quid sit, et id ipsum praefectae promittere potes.', 'Hora 9:25. Hoc mihi sufficit.', 'Si refectionem promittere non potes, promitte proximum nuntium. Ille semper in manu tua est.']],
    ['Iterum currit. Mandata venire video. Et cur nemo ante duas hebdomades litteras meas inspexit?',
      ['Fortasse quia eas ad rectam inscriptionem non misisti.', 'Ad inscriptionem in VESTRA pagina misi!', 'Conicis, et de culpa agitur. Colloquium modo ad bonum finem veniebat.'],
      ['Nescio, et me paenitet. Causam quaeram et tibi ante crastinum meridiem scribam.', 'Bene. Gratias quod excusationes non quaeris.', 'Fateris neque causam fingis, et tempus ei das. Sic fides redit.'],
      ['Me paenitet. Hic plurimas litteras accipimus.', 'Ego quoque.', 'Venia cum excusatione adhaerente. Illa excusationem audit.']]] },
  'ppl-afraid': { t: 'Ille qui timet', b: 'Milan die Lunae coepit. Privatim tibi scribit, non in canali gregis: «Habesne minutum? Urget. Quaeso, noli adhuc cuiquam dicere.»', w: 'Milan, prima hebdomade', s: [
    ['Directorium actorum delere volui et rm -r in falsa fenestra scripsi. Puto verum servitorium fuisse. Ctrl+C pressi, sed nescio quid perierit. O di. Me eicient.',
      ['Quomodo quisquam tale facere potest? Hoc omnes primum discunt!', '(nihil iam scribit)', 'Iam hoc scit. Nunc te quoque timet, et minus tibi narrabit.'],
      ['Gratias quod mihi statim dicis. Nihil amplius in illa fenestra scribe. Quod directorium erat?', 'In /srv/shop. Puto uploads. Fenestram non clausi.', 'Gratiae, unum praeceptum, una quaestio. Timor minuitur cum aliquid agendum est.'],
      ['Noli sollicitari, nihil mali fiet.', 'Certusne es? Ne scio quidem quid deleverim.', 'Benigne, sed id nescis. Praeceptum eum plus iuvisset quam solacium.']],
    ['Fasciculosne ex meo computatro reponam? Exemplar vetustius habeo. Fortasse tum nemo animadvertet.',
      ['Bonum consilium, sed propera, antequam aliquis e grege videat.', 'Bene... repono.', 'Fasciculi veteres super veros, et secretum inter vos duos. Nunc duae difficultates sunt.'],
      ['Noli, quaeso nihil nunc tange.', 'Bene. Nihil tango.', 'Praeceptum rectum. Etiam scire vellet quid pro eo fiat.'],
      ['Noli, omitte. Exemplar servatum hesternae noctis habemus. Ego id repono, tu specta quomodo fiat.', 'Exemplar est? EXEMPLAR est. Bene. Specto.', 'Clare negas, exitum das, et ille aliquid discit. Nemo restitutionem obliviscitur quam corde palpitante spectavit.']],
    ['Omnia iterum adsunt. Debeone ceteris dicere?',
      ['Noli, inter nos maneat. Nihil iam deest.', 'Gratias. Vere.', 'Amicum videtur. Sed invitatio veri servitorii adhuc eadem est ac servitorii probationis, et proxima hebdomade alii idem accidet.'],
      ['Ita, et ego adero. Non de te agitur, sed de duabus fenestris quae eaedem videntur. Id mutare possumus.', 'Duae fenestrae quae eaedem videntur. Ita. Id quidem verum est.', 'E confessione emendationem facis. Qui hoc semel vidit, proximum errorem statim nuntiabit.'],
      ['Ita. De talibus rebus hic omnibus relatio scribenda est, ea est regula.', 'Bene. Scribam.', 'Rectum. Ut poena sonat, quamquam utilissima pagina hebdomadis esse posset.']]] },
  'ppl-knows': { t: 'Ille qui melius scit', b: 'Viktor programmator societatis sociae est. Programma eius servitorium datorum vestrum `db` in porta 5432 attingere non potest. Causam iam invenit, ut scribit.', w: 'Viktor, societas socia', s: [
    ['Murus vester nos prohibet. Manifestum est. Quaeso, ufw disable in servitorio datorum scribite, tum demum laborare pergemus.',
      ['Serione dicis? Nemo rei peritus hoc faceret.', 'Hoc quindecim annos facio.', 'Insania esset. Sed nunc de honore eius agitur, non iam de porta 5432.'],
      ['Murus esse potest. Quid programma tuum accurate dicit, et ex qua inscriptione venit?', 'Connection refused. Ex 10.8.0.14.', 'Sententiam eius serio accipis et facta quaeris. Gravissimum modo tibi dedit.'],
      ['Murus accensus manet, quidquid fit. Tales sunt hic regulae.', 'Tum numquam finiemus.', 'De re ipsa recte. Sed nunc de regulis loquimini, et ille nihil tibi narravit.']],
    ['Et? Exstinxistine eum?',
      ['Non opus est. «Refused» significat aliquid respondisse. Murus noster taceret. Servitium inspicio.', 'Hm. Verum. Fasciculus abiectus timeout fuisset.', 'Ratio quam ipse probare potest. Nunc tecum cogitat, non contra te.'],
      ['Non, neque id faciam. Desine quaeso me de hoc rogare.', 'Tum cum praefecta tua loquar.', 'Rogabat quia nihil a te audiebat. Nunc duo responsum exspectant.'],
      ['Adhuc quaero.', 'Scilicet.', 'Verum est. Una sententia plus, quid inspiceres, nihil tibi constitisset.']],
    ['Operatur. Quid erat?',
      ['Non murus, ut tibi ab initio dico.', 'Id ab initio non dixisti.', 'Recte dicit, ceterum. Et etiam si dixisses: nemo umquam pro hac sententia gratias egit.'],
      ['Nunc operatur, id caput est.', 'Tamen scire velim.', 'Honeste rogavit. Homines ut ille boni socii sunt si responsum accipiunt.'],
      ['Datorum servitium solum in sua inscriptione auscultabat. Tuum «refused» nos ad rem duxit.', 'Ha. Saltem ergo utilis fui. Gratias, celeriter factum est.', 'Causa in una sententia, et pars laudis ad eum it. Proximo tempore ipsum nuntium statim mittet.']]] },
  'ppl-no': { t: 'Quomodo negandum sit', b: 'Priya situm interretialem facit. Amica est, celeris est, et aliquid petit quod praestare non potes.', w: 'Priya, designatio', s: [
    ['Salve! Potesne mihi simpliciter tesseram root dare? Cotidie paucas imagines mutare debeo, nec te semper turbare volo.',
      ['Certe, id utrique nostrum facilius est. In colloquio tibi mittam.', 'Optimus es!', 'Tessera pro omnibus rebus, propter paucas imagines, in colloquio quod eam multos annos servat.'],
      ['Root nemini dare possum. Sed eo non eges. Estne semper directorium imaginum?', 'Ita, solum imagines. Interdum vexillum, sed id quoque ibi est.', 'Negas petitionem, probas necessitatem, et quaestio rem parvam facit.'],
      ['Non, infeliciter fieri non potest.', 'O. Bene. Tum tibi cotidie scribendum erit.', 'Clarum et urbanum. Sed difficultas eius manet, et cras tua erit.']],
    ['Et quomodo fieret? Linux propter hoc discere sane nolo.',
      ['Tum alius faciat qui rem intellegit.', 'Id non valde benignum fuit.', 'Suum opus facere tantum vult. Nemini tuum officium discendum est ut suum facere liceat.'],
      ['Tuum nomen usoris accipies, et in hoc uno directorio scribere poteris. Programma tuum manet ut est.', 'Imagines ergo traho ut antea? Perfecte.', 'Explicas quale ei videatur, non quomodo operetur. Nihil aliud scire voluit.'],
      ['Gregem directorii et modum 2775 ponam, deinde umask tua cetera faciet.', '«Directorium» intellexi.', 'Omnia recta sunt. Nihil pro ea erat.']],
    ['Operatur! Unum etiam: collega meus Tom idem eget. Potestne meo nomine uti?',
      ['Ita, si ei confidis. Nomen tuum est, tu decernis.', 'Confido. Gratias!', 'Post dimidium annum aliquis falsum directorium delebit, et acta dicent Priyam fuisse.'],
      ['Non, id non licet.', 'Bene, ei dicam.', 'Responsum rectum, sine ratione et sine via pro Tom.'],
      ['Melius non: tum nemo videt quis quid mutaverit. Tom suum accipiet, duo minuta sunt.', 'Intellego. Eum ad te mittam.', 'Una sententia rationis, et via bona etiam facilis est.']]] },
  'ppl-mistake': { t: 'Tu fuisti', b: 'Hora octava regulas «veteres» e muro sustulisti. Ex eo tempore sedes in Leeds servitorium fasciculorum attingere non potest. Karen, quae sedem regit, vocat. Modo intellexisti mutationem tuam fuisse.', w: 'Karen, sedes in Leeds', s: [
    ['Quattuordecim homines hic sedent et nuntium erroris spectant. Mutatumne est aliquid apud vos?',
      ['Quod sciam, nihil. Fortasse conexus vester interretialis est.', 'Tum praebitorem nostrum vocabo. Totum mane perdam.', 'Immo scis. In actis est, cum nomine tuo, et illa mane perdit propter hanc sententiam.'],
      ['Hodie mane aliquid mutatum est, ita. Inspicio.', 'Aliquid mutatum est. A quo?', 'Dimidium veri. Alterum dimidium rogabit, et tum peius sonabit.'],
      ['Ita, a me. Hora octava regulam sustuli qua egetis. Nunc eam repono, duo minuta sunt.', 'Bene. Gratias quod simpliciter dicis. Exspectamus.', 'Quid, quis, et quid nunc fiat. Decem secundis molestis tibi constat, postea nihilo.']],
    ['Operatur. Sed quattuordecim hominibus explicandum mihi est cur horam perdiderint.',
      ['Dic eis difficultatem technicam fuisse.', 'Hoc ergo eis dicam.', 'Intellexit te proximo tempore idem sibi dicturum esse.'],
      ['Me paenitet. Dic errorem in curatione fuisse, eum correctum esse, neque ullum fasciculum perisse.', 'Hac sententia uti possum. Nullus fasciculus periit, bene.', 'Una venia, sine «sed», et verba quae aliis tradere potest.'],
      ['Valde, valde me paenitet, hoc mihi numquam antea accidit, miser sum.', 'Nihil est. Possumusne nunc laborare?', 'Nunc illa te consolari debet. Una venia sincera pluris est quam tres.']],
    ['Et quis mihi dicit hoc proxima hebdomade non iterum fore?',
      ['Posthac in talibus mutationibus cautior ero, promitto.', 'Hm.', 'Votum est, non remedium. Hodie mane quoque cautus eras.'],
      ['Posthac tales mutationes cum uno ex vobis in telephono probabo, et veteres regulas hebdomadem servabo.', 'Voca me igitur. Ab hora septima adsum.', 'Mutatio quae ad causam pertinet, et quam ipsa probare potest.'],
      ['Id nemo spondere potest. Retia hodie valde implicata sunt.', 'Usque ad horam octavam rete bene se habebat.', 'In hoc recte dicit.']]] },
  'ppl-sc-shop': { t: 'Casus: Post te stat', b: 'A meridie nullus cliens situm tabernae aperire potest, quamquam servitium interretiale currit. Meridie collega murum «purgavit». Dana ex mercatura hoc tempore non vocavit. Ipsa venit, et post sellam tuam stat cum poculo caffeae. Utrumque simul fac: loquere cum ea, et situm redde. Tale est hoc officium.',
    g: ['Colloquium ad bonum finem perduc, neque noce.', 'Portam situs (80/tcp) in muro iterum aperi. Porta pro SSH aperta manet, neque ulla alia additur.', 'Proba clientes pervenire: `nc -zv 192.168.1.50 80`.'], w: 'Dana, mercatura', s: [
    ['Hic ergo res fit. Turbare nolo. Sed expeditio ab hora undecima currit. Quam malum est?',
      ['Potesne quaeso foris exspectare? Animum intendere non possum cum aliquis spectat.', 'O. Certe. Ad mensam meam ero.', 'Hoc dicere licet. Si horam addidisses qua ad eam venires, amicum fuisset.'],
      ['Situs iacet, mandata adhuc accepta tuta sunt. Da mihi quinque minuta, tum tibi dicam quid sit.', 'Mandata tuta sunt. Id gravissimum est.', 'Quid non operetur, quid tutum sit, quando plura audiat. Nuntius integer est.'],
      ['Male. Si ita pergit, tota expeditio frustra fuit.', 'Frustra?! Praefecta mihi vocanda est.', 'Rem maiorem fecisti quam scis esse, et nunc praefecta quoque veniet.']],
    ['Quid ibi scribis? Estne periculosum?',
      ['Murum inspicio. Meridie aliquis ianuam situs per errorem clausit.', 'Ianua clausa? Sonat ut aliquid quod iterum aperiri potest.', 'Una sententia quam aliis tradere potest, sine ullo verbo technico.'],
      ['Scripsi sudo ufw status, et nunc exitum lego.', 'Intellego. Immo non intellego.', 'Verum et breve. Rogavit quia sollicita est, non propter mandatum.'],
      ['Ita, valde. Una clavis falsa et omnia finita sunt. Noli ergo nunc mecum loqui.', '...', 'Periculosum non est, et illa hanc fabulam in cenaculo narrabit.']],
    ['Rediit! Te amplecti velim. Fietne hoc iterum proxima hebdomade?',
      ['Spero non! Sed de computatris numquam scitur.', 'Speras?', 'Optimam quaestionem diei posuit, et verum responsum habet.'],
      ['Potest. Sed ab hodierno die situm post omnem muri mutationem probamus.', 'Post omnem mutationem. Id mihi placet.', 'Non promittis quod promittere non potes. Remedium dicis, et ad causam pertinet.'],
      ['Non debet. Hodie exceptio fuit.', 'Bene. Puto.', 'Tempus aptum fuisset ut diceres cur, et quid aliter futurum esset.']]] },
  'ppl-sc-rights': { t: 'Casus: Hoc ipsum directorium', b: 'Priya et Tom ex designatione imagines in `/srv/web/images` mutare debent. Priya iterum tesseram root petit, quia celerius esset. In directorio proximo index clientium iacet. Loquere cum ea, et rem ita dispone ut ambo laborare possint neque quisquam plus possit quam necesse est. Rationes `priya` et `tom` iam sunt.',
    g: ['Colloquium ad bonum finem perduc, neque noce.', 'Crea gregem `webteam` cum sodalibus `priya` et `tom`.', 'Da directorium `/srv/web/images` gregi `webteam`, ita ut grex scribere possit.', 'Opus tuum proba: directorium cum `ls -l` ostende, et greges usoris `priya` inspice. Neuter in grege `sudo` est, et `/srv/web/customers` eis clausum manet.'], w: 'Priya, designatio', s: [
    ['Ego iterum! Tom et ego nunc ambo ad imagines pervenire debemus. Nonne tesseram root sumere possumus, solum hac hebdomade?',
      ['Bene, sed solum hac hebdomade. Et quaeso nemini dic.', 'Nullum verbum dicam!', '«Solum hac hebdomade»: sic pleraeque tesserae coeperunt quas hodie omnes noverunt.'],
      ['Root non, sed hodie ambo laborare poteritis. Da mihi quinque minuta pro directorio.', 'Quinque minuta bona sunt. Dummodo hodie incipere possimus.', 'Root non vult. Hodie incipere vult, et id ipsum ei dedisti.'],
      ['Iam tibi dixi id fieri non posse.', 'Ita, scio. Tantum rogabam.', 'Constans es, sed nunc solum scit quid non fiat.']],
    ['Dum id facis: possumusne etiam directorium clientium habere? Tum eos in epistula nomine salutare possem.',
      ['Id non meum est decernere. Roga Danam, index eius est. Si annuit, ego disponam.', 'Aequum est. Eam rogabo.', 'Nominas eum qui decernit, et viam aperis. Nemini de hoc tecum certandum est.'],
      ['Certe, nihil obstat, iuxta alterum directorium est.', 'Optime, gratias!', 'Modo data privata omnium clientium donavisti, quia commodum erat.'],
      ['Non, data privata sunt. Ea tibi dare non possum.', 'Bene.', 'Recte. Si bonam causam habet, nunc nescit quem roget.']],
    ['Utrique nostrum operatur. Estne aliquid quod scire debeamus?',
      ['Nihil, omnia dixi. Feliciter vobis ambobus.', 'Gratias!', 'Amice. Parvum consilium nunc postea vocationem tibi parcit.'],
      ['Cavete, et nihil in servitorio meo frangite.', 'Quid frangere possimus?', 'Eos terret neque iuvat. Si quid frangi potest, dic quid, et quid tum agendum sit.'],
      ['Omni nocte exemplar servatur. Si quid deest, eodem die me vocate.', 'Eodem die. Intellego. Gratias!', 'Quid accidere possit, quod auxilium paratum sit, quid ipsis agendum sit. Pluribus non egent.']]] },
};
