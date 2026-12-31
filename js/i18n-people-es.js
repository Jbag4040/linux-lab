/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 11 in Spanish. s: per step what the customer says, then three times [answer, reaction, note], in the order of srv-people.js.
export default {
  'ppl-intro': { t: 'Nadie llama porque todo va bien', b: `Has aprendido a reparar servidores. Este capítulo trata de la otra mitad del oficio. Nadie te llama en un buen día. La gente llama cuando no puede trabajar, cuando va con retraso o cuando teme que algo sea culpa suya. El tono que oyes muchas veces no va contigo. Va con las últimas dos horas de su día.

Los clientes difíciles tienen algo en común: quieren que los **entiendan** antes de que los ayuden. Si te saltas la primera parte, la repiten, solo que más alto. Basta una frase. Di con tus palabras qué falla y qué significa para ellos, y después qué estás haciendo y cuándo volverán a saber de ti.

## Tres herramientas que siempre sirven

- **Repetir.** «La tienda está caída y el boletín salió hace diez minutos.» Ahora saben que estabas escuchando.
- **Decir una hora.** «Le llamo a y media, aunque no tenga novedades.» Y luego lo haces.
- **Ofrecer un camino.** Si tienes que decir que no, díselo a la petición y no a la necesidad: «No puedo darle root, pero sí esta carpeta.»

En las conversaciones de este capítulo eliges qué decir. No existe la frase perfecta, y varias respuestas están bien. Algunas hacen daño, y verás por qué. En los dos escenarios del final haces las dos cosas a la vez: hablar con una persona **y** reparar el servidor. Así es este trabajo.` },
  'ppl-angry': { t: 'La que grita', b: 'El boletín de la tienda salió a las nueve para todos los clientes. A las nueve y diez, la tienda dejó de responder. Al teléfono está Dana, de marketing, y no dice hola.', w: 'Dana, marketing', s: [
    ['¡Cuarenta mil personas están haciendo clic ahora mismo en un enlace muerto! ¡Os avisé de este boletín hace DOS SEMANAS! ¿Alguien en vuestro departamento lee el correo?',
      ['Cálmese primero, por favor, y luego podemos hablarlo como adultos.', '¡No me diga que me calme!', 'Nadie se ha calmado nunca con esta frase. Dice: el problema es lo que sientes, y no la tienda.'],
      ['Cuarenta mil personas y una tienda muerta. Lo entiendo. Ya estoy en el servidor, quédese en línea si quiere.', 'Sí. Bien. Me quedo.', 'Has repetido lo que le importa y ya has empezado. Ya no necesita gritar.'],
      ['¿Podría abrir un tique, por favor? Así llega al equipo adecuado.', '¿Un TIQUE? Estupendo. ¿Y qué pasa hasta que alguien lo lea?', 'Los tiques están bien, y en otro momento hasta te daría la razón. Ahora mismo suena a puerta cerrada.']],
    ['¿Y entonces qué es? ¿Van a ser cinco minutos o cinco horas? Tengo que decirle algo a mi jefa.',
      ['En cinco minutos estará en marcha, se lo prometo. Dígaselo a su jefa.', 'Cinco minutos. Lo apunto.', 'Eso todavía no lo sabes. Dentro de seis minutos le habréis fallado dos veces.'],
      ['Aún no puedo decirlo. En este momento puede ser cualquier cosa, incluso el hardware.', 'Cualquier cosa. Maravilloso.', 'Es sincero. Pero ella necesita una frase para su jefa, y esta no lo es.'],
      ['Todavía no lo sé. A las 9:25 le digo qué es, y eso es exactamente lo que puede prometerle a su jefa.', 'A las 9:25. Con eso puedo trabajar.', 'Si no puedes prometer la reparación, promete el próximo mensaje. Ese siempre está en tus manos.']],
    ['Vuelve a funcionar. Veo entrar pedidos. ¿Y por qué nadie miró mi correo hace dos semanas?',
      ['Seguramente porque no lo envió a la dirección correcta.', '¡Lo envié a la dirección que pone en VUESTRA página!', 'Estás adivinando, y se trata de culpas. La conversación iba justo hacia un buen final.'],
      ['No lo sé, y lo siento. Lo averiguaré y le escribiré antes de mañana a mediodía.', 'Vale. Gracias por no poner excusas.', 'Lo admites sin inventar un motivo y le das una hora. Así vuelve la confianza.'],
      ['Lo siento. Aquí recibimos muchísimos correos.', 'Yo también.', 'Una disculpa con una excusa pegada. Ella oye la excusa.']]] },
  'ppl-afraid': { t: 'El que tiene miedo', b: 'Milan empezó el lunes. Te escribe en privado, no en el canal del equipo: «¿Tienes un minuto? Es urgente. Por favor, no se lo digas a nadie todavía.»', w: 'Milan, primera semana', s: [
    ['Quería borrar una carpeta de registros y escribí rm -r en la ventana equivocada. Creo que era el servidor de verdad. Pulsé Ctrl+C, pero no sé qué ha desaparecido. Dios mío. Me van a despedir.',
      ['¿Cómo se puede hacer algo así? ¡Es lo primero que aprende todo el mundo!', '(deja de escribir)', 'Eso ya lo sabe. Ahora además te tiene miedo a ti, y te contará menos.'],
      ['Gracias por decírmelo enseguida. No escribas nada más en esa ventana. ¿Qué carpeta era?', 'En /srv/shop. Creo que uploads. No he cerrado la ventana.', 'Un gracias, una instrucción, una pregunta. El miedo encoge cuando hay algo que hacer.'],
      ['No te preocupes, no va a pasar nada malo.', '¿Seguro? Ni siquiera sé qué he borrado.', 'Es amable, pero no lo sabes. Una instrucción le habría ayudado más que el consuelo.']],
    ['¿Copio los archivos desde mi portátil? Tengo una copia más antigua. Quizá así nadie se dé cuenta.',
      ['Buena idea, pero hazlo rápido, antes de que lo vea alguien del equipo.', 'Vale... estoy copiando.', 'Archivos viejos encima de los buenos y un secreto entre los dos. Ahora hay dos problemas.'],
      ['No, por favor, no toques nada ahora.', 'Vale. No toco nada.', 'La instrucción correcta. También le gustaría saber qué va a pasar en su lugar.'],
      ['No, déjalo. Tenemos una copia de seguridad de anoche. Yo la recupero y tú miras cómo se hace.', '¿Hay una copia? HAY UNA COPIA. Vale. Miro.', 'Un no claro, una salida, y él aprende algo. Nadie olvida una restauración que vio con el corazón desbocado.']],
    ['Está todo otra vez. ¿Tengo que contárselo a los demás?',
      ['No, que quede entre nosotros. Ya no falta nada.', 'Gracias. De verdad.', 'Parece amable. Pero el prompt del servidor real sigue siendo igual que el de pruebas, y la semana que viene le pasa a otra persona.'],
      ['Sí, y yo estaré contigo. No se trata de ti, se trata de dos ventanas que parecen iguales. Eso lo podemos cambiar.', 'Dos ventanas que parecen iguales. Sí. La verdad es que es cierto.', 'Conviertes una confesión en una mejora. Quien ve esto una vez avisará enseguida del próximo error.'],
      ['Sí. Aquí todo el mundo tiene que escribir un informe sobre estas cosas, es la norma.', 'Vale. Escribiré uno.', 'Correcto. Suena a castigo, aunque podría ser la página más útil de la semana.']]] },
  'ppl-knows': { t: 'El que sabe más que tú', b: 'Viktor es desarrollador en una empresa asociada. Su programa no llega a vuestro servidor de base de datos `db` en el puerto 5432. La causa ya la ha encontrado, escribe.', w: 'Viktor, empresa asociada', s: [
    ['Vuestro cortafuegos nos bloquea. Es evidente. Ejecutad ufw disable en el servidor de la base de datos y por fin podremos seguir trabajando.',
      ['¿Lo dice en serio? Nadie que sepa del tema haría eso.', 'Llevo quince años haciendo esto.', 'Sería una locura. Pero ahora se trata de su honor, y ya no del puerto 5432.'],
      ['Puede ser el cortafuegos. ¿Qué dice exactamente su programa, y desde qué dirección se conecta?', 'Connection refused. Desde 10.8.0.14.', 'Te tomas en serio su teoría y pides datos. Acaba de darte el más importante.'],
      ['El cortafuegos se queda encendido, pase lo que pase. Aquí las normas son esas.', 'Entonces no acabaremos nunca.', 'En el fondo tienes razón. Pero ahora habláis de normas, y él no te ha contado nada.']],
    ['¿Y bien? ¿Lo ha apagado?',
      ['No hace falta. «Refused» significa que algo respondió. Nuestro cortafuegos se quedaría callado. Estoy revisando el servicio.', 'Hum. Cierto. Un paquete descartado habría sido un timeout.', 'Una razón que él mismo puede comprobar. Ahora piensa contigo, y no contra ti.'],
      ['No, y tampoco lo voy a hacer. Deje de preguntármelo, por favor.', 'Entonces hablaré con su jefa.', 'Preguntaba porque no sabía nada de ti. Ahora hay dos personas esperando respuesta.'],
      ['Sigo buscando.', 'Claro.', 'Es verdad. Una frase más sobre lo que estás mirando no te habría costado nada.']],
    ['Funciona. ¿Qué era?',
      ['No era el cortafuegos, como le digo desde el principio.', 'Eso no lo dijo desde el principio.', 'Por cierto, tiene razón. Y aunque lo hubieras dicho: nadie ha dado nunca las gracias por esta frase.'],
      ['Ya funciona, que es lo importante.', 'Aun así me gustaría saberlo.', 'Ha hecho una pregunta sincera. La gente como él es una buena aliada si recibe respuesta.'],
      ['La base de datos solo escuchaba en su propia dirección. Su «refused» fue la pista que nos llevó hasta ahí.', 'Ja. Entonces al menos he servido de algo. Gracias, ha sido rápido.', 'La causa en una frase, y parte del mérito es suyo. La próxima vez te enviará directamente el mensaje exacto.']]] },
  'ppl-no': { t: 'Cómo decir que no', b: 'Priya hace el sitio web. Es amable, es rápida, y tiene una petición que no puedes cumplir.', w: 'Priya, diseño web', s: [
    ['¡Hola! ¿Me puedes dar la contraseña de root? Tengo que cambiar unas imágenes cada día y no quiero molestarte cada vez.',
      ['Claro, así es más fácil para los dos. Te la mando por el chat.', '¡Eres un sol!', 'Una contraseña para todo, por unas pocas imágenes, en un chat que la guarda durante años.'],
      ['Root no se lo puedo dar a nadie. Pero tampoco lo necesitas. ¿Es siempre la carpeta de las imágenes?', 'Sí, solo imágenes. A veces el banner, pero también está ahí.', 'No a la petición, sí a la necesidad, y una pregunta que hace pequeño el problema.'],
      ['No, lamentablemente no es posible.', 'Ah. Vale. Entonces tendré que escribirte todos los días.', 'Claro y educado. Pero su problema sigue ahí, y mañana será tuyo.']],
    ['¿Y cómo funcionaría? De verdad que no quiero aprender Linux para esto.',
      ['Pues entonces tendrá que hacerlo alguien que entienda.', 'Eso no ha sido muy amable.', 'Solo quiere hacer su trabajo. Nadie tiene que aprender tu oficio para poder ejercer el suyo.'],
      ['Tendrás tu propio usuario y podrás escribir en esa carpeta. Tu programa para subir archivos se queda como está.', '¿O sea que arrastro las imágenes, como antes? Perfecto.', 'Explicas cómo lo verá ella, y no cómo funciona. Era todo lo que quería saber.'],
      ['Pongo el grupo de la carpeta y el modo 2775, y tu umask hará el resto.', 'He entendido «carpeta».', 'Todo es correcto. Nada de eso era para ella.']],
    ['¡Funciona! Otra cosa: mi compañero Tom también lo necesita. ¿Puede usar mi usuario?',
      ['Sí, si te fías de él. Es tu usuario, así que tú decides.', 'Me fío. ¡Gracias!', 'Dentro de medio año alguien borrará la carpeta equivocada, y el registro dirá que fue Priya.'],
      ['No, eso no está permitido.', 'Bueno, se lo diré.', 'La respuesta correcta, sin el motivo y sin un camino para Tom.'],
      ['Mejor no: nadie podría ver quién cambió qué. Tom tendrá el suyo, son dos minutos.', 'Tiene sentido. Te lo mando.', 'Una frase con el motivo, y el buen camino es además el cómodo.']]] },
  'ppl-mistake': { t: 'Fuiste tú', b: 'A las ocho quitaste reglas «viejas» del cortafuegos. Desde entonces, la sucursal de Leeds no llega al servidor de archivos. Karen, que dirige la sucursal, está al teléfono. Acabas de entender que fue tu cambio.', w: 'Karen, sucursal de Leeds', s: [
    ['Aquí hay catorce personas mirando un mensaje de error. ¿Habéis cambiado algo por vuestra parte?',
      ['Que yo sepa, no. Puede que sea su conexión a internet.', 'Entonces llamo a nuestro proveedor. Se me irá la mañana entera.', 'Sí que lo sabes. Está en el registro, con tu nombre, y por esta frase ella pierde una mañana.'],
      ['Esta mañana se cambió algo, sí. Lo estoy mirando.', 'Se cambió algo. ¿Quién?', 'La mitad de la verdad. Preguntará por la otra mitad, y entonces sonará peor.'],
      ['Sí, yo. A las ocho quité una regla que ustedes necesitan. La estoy volviendo a poner, son dos minutos.', 'Vale. Gracias por decirlo sin más. Esperamos.', 'Qué, quién, y qué pasa ahora. Te cuesta diez segundos desagradables y nada después.']],
    ['Ya funciona. Pero tengo que explicar a catorce personas por qué han perdido una hora.',
      ['Dígales que hubo un problema técnico.', 'Así que eso es lo que debo decirles.', 'Ha entendido que la próxima vez le dirías lo mismo a ella.'],
      ['Lo siento. Dígales que fue un error de mantenimiento, que está arreglado y que no se ha perdido ningún archivo.', 'Esa frase me sirve. Ningún archivo perdido, bien.', 'Una disculpa, sin «pero», y palabras que ella puede repetir.'],
      ['Lo siento muchísimo, de verdad, nunca me había pasado, me siento fatal.', 'No pasa nada. ¿Podemos seguir trabajando?', 'Ahora tiene que consolarte ella. Un «lo siento» sincero vale más que tres.']],
    ['¿Y quién me dice que no volverá a pasar la semana que viene?',
      ['En el futuro tendré más cuidado con estos cambios, se lo prometo.', 'Hum.', 'Un deseo, y no una medida. Esta mañana también tenías cuidado.'],
      ['Desde ahora pruebo esos cambios con uno de ustedes al teléfono, y guardo las reglas viejas una semana.', 'Pues llámeme. Estoy desde las siete.', 'Un cambio que afecta a la causa y que ella misma puede comprobar.'],
      ['Eso no lo puede garantizar nadie. Hoy en día las redes son muy complicadas.', 'Hasta las ocho, la red iba bien.', 'En eso tiene razón.']]] },
  'ppl-sc-shop': { t: 'Escenario: Está detrás de ti', b: 'Desde el mediodía ningún cliente puede abrir el sitio web de la tienda, aunque el servicio web funciona. A mediodía, un compañero «ordenó» el cortafuegos. Esta vez Dana, de marketing, no ha llamado. Ha venido, y está detrás de tu silla con una taza de café. Haz las dos cosas a la vez: habla con ella y recupera el sitio web. Así es este trabajo.',
    g: ['Lleva la conversación a un buen final, sin hacer daño.', 'Vuelve a abrir el puerto del sitio web (80/tcp) en el cortafuegos. El puerto de SSH sigue abierto y no se añade ningún otro.', 'Demuestra que los clientes pueden entrar: `nc -zv 192.168.1.50 80`.'], w: 'Dana, marketing', s: [
    ['Así que es aquí donde pasa todo. No quiero molestar. Pero la campaña empezó a las once. ¿Es muy grave?',
      ['¿Podría esperar fuera, por favor? No me concentro cuando me miran.', 'Ah. Claro. Estaré en mi mesa.', 'Puedes decirlo. Con una hora a la que vas a pasar habría sido amable.'],
      ['El sitio web está caído, los pedidos hasta ahora están a salvo. Deme cinco minutos y le digo qué es.', 'Los pedidos están a salvo. Eso es lo más importante.', 'Qué no funciona, qué está a salvo y cuándo sabrá más. Es un mensaje completo.'],
      ['Mucho. Si esto sigue así, la campaña entera se ha ido al traste.', '¡¿Al traste?! Tengo que llamar a mi jefa.', 'Lo has hecho más grande de lo que sabes que es, y ahora viene también su jefa.']],
    ['¿Qué está escribiendo ahí? ¿Es peligroso?',
      ['Estoy mirando el cortafuegos. A mediodía alguien cerró por error la puerta del sitio web.', '¿Una puerta cerrada? Eso suena a algo que se puede volver a abrir.', 'Una frase que ella puede repetir, sin una sola palabra técnica.'],
      ['He escrito sudo ufw status y ahora leo la salida.', 'Entiendo. En realidad, no.', 'Verdadero y breve. Preguntó porque está preocupada, y no por el comando.'],
      ['Sí, mucho. Una tecla mal y se acabó todo. Así que mejor no me hable ahora.', '...', 'No es peligroso, y ella contará esa historia en el comedor.']],
    ['¡Ha vuelto! Le daría un abrazo. ¿Volverá a pasar la semana que viene?',
      ['¡Espero que no! Pero con los ordenadores nunca se sabe.', '¿Espera?', 'Ha hecho la mejor pregunta del día, y tiene una respuesta de verdad.'],
      ['Puede pasar. Pero desde hoy probamos el sitio web después de cada cambio en el cortafuegos.', 'Después de cada cambio. Me parece bien.', 'No prometes lo que no puedes prometer. Nombras una medida, y afecta a la causa.'],
      ['No, no debería. Lo de hoy ha sido una excepción.', 'Bien. Creo.', 'Era el momento de decir por qué, y qué va a cambiar.']]] },
  'ppl-sc-rights': { t: 'Escenario: Exactamente esta carpeta', b: 'Priya y Tom, de diseño web, tienen que cambiar imágenes en `/srv/web/images`. Priya vuelve a pedir la contraseña de root, porque sería más rápido. En la carpeta de al lado está la lista de clientes. Habla con ella, y prepáralo para que los dos puedan trabajar y nadie pueda hacer más de lo necesario. Las cuentas `priya` y `tom` ya existen.',
    g: ['Lleva la conversación a un buen final, sin hacer daño.', 'Crea el grupo `webteam` con `priya` y `tom` como miembros.', 'Da la carpeta `/srv/web/images` al grupo `webteam`, con permiso de escritura para el grupo.', 'Comprueba tu trabajo: lista la carpeta con `ls -l` y mira los grupos de `priya`. Ninguno de los dos está en el grupo `sudo`, y `/srv/web/customers` sigue cerrada para ellos.'], w: 'Priya, diseño web', s: [
    ['¡Soy yo otra vez! Ahora Tom y yo tenemos que llegar a las imágenes. ¿No podemos usar la contraseña de root, solo esta semana?',
      ['Bueno, pero solo esta semana. Y no se lo digas a nadie, por favor.', '¡No diré ni una palabra!', '«Solo esta semana»: así empezaron casi todas las contraseñas que hoy conoce todo el mundo.'],
      ['Root no, pero hoy podréis trabajar los dos. Dame cinco minutos para la carpeta.', 'Cinco minutos está bien. Con tal de empezar hoy.', 'No quiere root. Quiere empezar hoy, y eso es lo que le has dado.'],
      ['Ya te dije que eso no es posible.', 'Sí, ya lo sé. Solo preguntaba.', 'Coherente, pero ahora solo sabe lo que no se puede.']],
    ['Ya que estás: ¿podríamos tener también la carpeta de los clientes? Así podría saludarlos por su nombre en el boletín.',
      ['Eso no lo decido yo. Pregunta a Dana, la lista es suya. Si dice que sí, lo preparo.', 'Me parece justo. Le pregunto.', 'Nombras a la persona que decide y abres un camino. Nadie tiene que discutirlo contigo.'],
      ['Claro, sin problema, está justo al lado de la otra.', '¡Genial, gracias!', 'Acabas de regalar los datos personales de todos los clientes porque era cómodo.'],
      ['No, son datos privados. No te los puedo dar.', 'Vale.', 'Correcto. Si tiene un buen motivo, ahora no sabe a quién preguntar.']],
    ['Nos funciona a los dos. ¿Hay algo que debamos saber?',
      ['No, eso es todo. Que os vaya muy bien con ello a los dos.', '¡Gracias!', 'Amable. Un pequeño aviso ahora te ahorra una llamada después.'],
      ['Tened cuidado y no me rompáis nada en el servidor.', '¿Qué podríamos romper?', 'Los asusta y no ayuda. Si algo se puede romper, di qué, y qué hacer entonces.'],
      ['Cada noche se hace una copia de seguridad. Si falta algo, llamadme el mismo día.', 'El mismo día. Entendido. ¡Gracias!', 'Qué puede pasar, cuál es la red de seguridad y qué tienen que hacer. No necesitan más.']]] },
};
