// Jesus Said verse engine — server-only.
// The full verse library lives behind this module. Public apps receive
// one daily payload from /api/daily; they never receive the library.
const VERSES = require('./_verses');
const CROSSREFS = require('./_crossrefs');
// A cross-reference is labelled 'Words of Jesus' only when that reference is itself
// in the red-letter library; otherwise the generic label is dropped (left blank).
const RED_LETTER_REFS = new Set(VERSES.map((v) => v.ref));
function honestTopics(refs, topics) {
  if (!Array.isArray(refs) || !Array.isArray(topics)) return topics;
  return topics.map((t, i) => (t === 'Words of Jesus' && !RED_LETTER_REFS.has(refs[i]) ? '' : t));
}

const STINK_FACTS=[
 ['Honey found in ancient Egyptian tombs, thousands of years old, was still edible.','Nature packed a lunch with no expiration date.'],
 ['An octopus has three hearts and blue blood.','And still only needs one good morning.'],
 ['Botanically, bananas are berries — but strawberries are not.','Labels are not always the whole story.'],
 ['Wombats produce cube-shaped droppings.','Even nature likes things neatly stacked.'],
 ['Sea otters often hold hands while floating so they do not drift apart.','Hold on to your people.'],
 ['The Eiffel Tower can grow about 6 inches taller in summer heat as the iron expands.','Warmth helps things stand taller.'],
 ['A group of flamingos is called a flamboyance.','Some mornings deserve a little flamboyance.'],
 ['Hot and cold water can sound different when poured, because temperature changes viscosity.','Listen closely; small differences matter.'],
 ['Cows have best friends and get calmer around them.','Choose your herd wisely.'],
 ['The unicorn is the national animal of Scotland.','Dream a little. It is official somewhere.'],
 ['Mammoths were still alive when the Great Pyramid of Giza was being built.','History overlaps more than we think.'],
 ['A day on Venus lasts longer than a year on Venus.','Some days feel like that. Keep going anyway.'],
 ['Bananas are slightly radioactive because they contain potassium-40.','You are glowing. Just a tiny bit.'],
 ['The inventor of the Pringles can is buried in one.','Commitment to the brand, to the end.'],
 ['Octopuses can taste with their arms.','Reach out — you might learn something.'],
 ['There are more possible chess games than atoms in the observable universe.','Your next move matters.'],
 ['A bolt of lightning is about five times hotter than the surface of the sun.','Small spark, big energy.'],
 ['Reindeer eyes change color with the seasons, from gold in summer to blue in winter.','A new season can mean new eyes.'],
 ['The first oranges were not orange — Southeast Asian varieties were green.','Ripening does not always look how we expect.'],
 ['A shrimp\u2019s heart is in its head.','Lead with both.'],
 ['Sloths can hold their breath longer than dolphins can, by slowing their heart rate.','Slow down. You can last.'],
 ['The wood frog can freeze solid in winter and thaw back to life in spring.','Frozen seasons are not the end.'],
 ['Humans and giraffes have the same number of neck vertebrae: seven.','We have more in common than it looks.'],
 ['A jiffy is an actual unit of time in physics — about a hundredth of a second in some definitions.','Back in a jiffy is a real promise.'],
 ['Sea cucumbers breathe through their rear ends.','Everybody has their own way of getting through the day.'],
 ['The moon is drifting away from Earth about 1.5 inches every year.','Give things a little space.'],
 ['Koalas have fingerprints remarkably similar to human fingerprints.','You are one of a kind. Mostly.'],
 ['A group of porcupines is called a prickle.','Approach gently.'],
 ['The heart of a blue whale is so large a small child could swim through its arteries.','Big heart, big life.'],
 ['Carrots were originally purple before Dutch growers bred orange varieties.','Original is beautiful too.'],
 ['Your nose can remember tens of thousands of different scents.','Something to stink about, indeed.'],
];

const AFFIRMATIONS=[
 'Yes, we can — one honest step today.',
 'Today is enough. Start where you are.',
 'Gratitude first. Then the next right thing.',
 'You are not alone in this day.',
 'A fresh start can begin this morning.',
 'Be useful, be kind, keep it simple.',
 'Hope is a practice. Practice today.',
];

const JOKES = [
  'Why did the toilet paper roll down the hill? It was on a roll.',
  'I told my bathroom scale we needed space. It said, “I am already under a lot of pressure.”',
  'Why did the plunger get promoted? It always rose to the occasion.',
  'My shower and I are in a committed relationship. We see each other every morning and neither of us sings in key.',
  'Why did the soap go to school? It wanted to make a clean start.',
  'I asked the mirror for motivation. It said, “You are looking at the problem and the solution.”',
  'Why did the towel retire? It was tired of being thrown in.',
  'The toilet seat and I had a falling out. We are working on lifting each other up.',
  'Why did the toothbrush break up with the toothpaste? Too much pressure.',
  'I tried to catch some fog this morning. I mist.',
  'Why did the sink blush? It saw the salad dressing.',
  'My calendar says today is a fresh start. My laundry says, “Prove it.”',
  'Why did the candle apply for a job? It wanted a brighter future.',
  'Hope is like toilet paper: best to have it before you really need it.',
];

// Daily Reflections pattern: Steps in month order (January = Step One ...
// December = Step Twelve). Ideas are paraphrased in our own words, never
// quoted from AA literature. Group-conscience voice throughout: we listen,
// we share, nobody is in charge, unity first.
// Monthly theme references (labeled theme, NOT the verse's cross-references).
// Per-verse suggested cross-references live in api/_crossrefs.js (OpenBible.info
// CC-BY / Treasury of Scripture Knowledge; Thompson-margin overrides from Brad's
// photos). Brad norm 2026-12-13: cross-references are a great guess at correlation,
// a matter of opinion, not truth. The verse text is truth/ultimate: exact KJV
// red-letter. Never present cross-references as verified truth or Thompson apparatus.
const MONTHLY_SCHEDULE = [
  { month:'January', step:1, theme:'Honesty and surrender', pattern:/come unto me|weary|heavy laden|poor in spirit|lost sheep|prodigal/i,
    idea:'We begin by telling the truth about what we cannot manage alone. Surrender is not giving up; it is making room for help.',
    practice:'Name one thing you cannot control today, and ask for help with it.',
    themeReferences:['Matthew 11:28','Luke 15:7','Psalms 51:10'],
    themeReferenceTopics:["Rest for the weary", "Joy over the found", "A clean heart"],
    reading:{ focus:'Beginnings', book:'Genesis', startChapter:1, chapters:31 } },
  { month:'February', step:2, theme:'Hope and openness', pattern:/believe|faith|ask, and it shall|seek, and ye shall find|knock, and it shall/i,
    idea:'Hope can start as simple openness: maybe help is possible, maybe today can be different. We do not have to feel it first.',
    practice:'Stay open to one helpful suggestion today, even if it is small.',
    themeReferences:['Matthew 7:7','Mark 9:24','Hebrews 11:1'],
    themeReferenceTopics:["Ask, seek, knock", "Help thou mine unbelief", "Faith defined"],
    reading:{ focus:'Freedom and hope', book:'Exodus', startChapter:1, chapters:31 } },
  { month:'March', step:3, theme:'Trust and turning it over', pattern:/seek ye first|thy will be done|heavenly Father|take no thought/i,
    idea:'Trust grows when we place our will and our day in bigger hands, then do the next right thing in front of us.',
    practice:'Pause before reacting. Ask for guidance, listen, then act gently.',
    themeReferences:['Matthew 6:33','Luke 22:42','Philippians 4:6'],
    themeReferenceTopics:["Seek first the kingdom", "Thy will be done", "Care cast on God in prayer"],
    reading:{ focus:'Trust and prayer', book:'Psalms', startChapter:1, chapters:31 } },
  { month:'April', step:4, theme:'Honest inventory', pattern:/beam|mote|hypocrite|judge not|treasure.*heart/i,
    idea:'A fearless look at our own patterns clears the fog. We write it down honestly, without shame and without excuses.',
    practice:'Take ten quiet minutes and note one pattern you want to change.',
    themeReferences:['Matthew 7:3','Psalms 139:23','Lamentations 3:40'],
    themeReferenceTopics:["The beam and the mote", "Search me, O God", "Self-examination"],
    reading:{ focus:'Wisdom and inventory', book:'Proverbs', startChapter:1, chapters:31 } },
  { month:'May', step:5, theme:'Admission and being known', pattern:/truth shall make you free|light of the world|darkness|confess/i,
    idea:'Saying the truth out loud to God, ourselves, and one trusted person takes away secrecy’s power. We are known and still loved.',
    practice:'Share one honest thing with a trusted person today.',
    themeReferences:['John 8:32','James 5:16','1 John 1:9'],
    themeReferenceTopics:["Truth makes free", "Confess and pray", "Confession and cleansing"],
    reading:{ focus:'The kingdom up close', book:'Matthew', startChapter:1, chapters:28 } },
  { month:'June', step:6, theme:'Readiness to change', pattern:/born again|follow me|deny himself|take up.*cross|repent/i,
    idea:'Readiness means we stop defending the old ways that hurt us. We become willing, even before we feel able.',
    practice:'Choose one old habit to loosen today and replace it with a helpful one.',
    themeReferences:['Matthew 16:24','John 3:3','Romans 12:2'],
    themeReferenceTopics:["Deny self, take up the cross", "Born again", "Renewing of the mind"],
    reading:{ focus:'A new way of living', book:'Acts', startChapter:1, chapters:28 } },
  { month:'July', step:7, theme:'Humility', pattern:/humble|meek|least|servant|little children|lowly/i,
    idea:'Humility is right-sizing ourselves: not better, not worse, just honest and teachable. We ask for help removing what blocks us.',
    practice:'Ask, listen more than you talk, and let somebody else go first.',
    themeReferences:['Matthew 20:26','Micah 6:8','Philippians 2:3'],
    themeReferenceTopics:["Greatness in serving", "Walk humbly", "Lowliness of mind"],
    reading:{ focus:'Humility and trust', book:'Psalms', startChapter:42, chapters:31 } },
  { month:'August', step:8, theme:'Willingness to make amends', pattern:/forgive|reconciled|mercy|merciful|peace be/i,
    idea:'Willingness comes before the hard conversation. We list where harm was done and get honest about our part.',
    practice:'Write down one relationship that needs repair, and pray or reflect on your part.',
    themeReferences:['Matthew 5:23','Matthew 6:14','Colossians 3:13'],
    themeReferenceTopics:["Reconciled before offering", "Forgive to be forgiven", "Forbearing and forgiving"],
    reading:{ focus:'Willingness and warning', book:'Jeremiah', startChapter:1, chapters:31 } },
  { month:'September', step:9, theme:'Repair and amends', pattern:/love your enemies|do good|lend, hoping|restore|lost, and is found/i,
    idea:'Repair is love with its sleeves rolled up. Where we can, we make things right directly and kindly, without causing new harm.',
    practice:'Take one small repair step today: an apology, a repayment, or a kind word.',
    themeReferences:['Luke 6:35','Luke 19:8','Romans 12:18'],
    themeReferenceTopics:["Love your enemies", "Restitution", "Live peaceably"],
    reading:{ focus:'A new heart', book:'Ezekiel', startChapter:1, chapters:30 } },
  { month:'October', step:10, theme:'Daily inventory', pattern:/daily bread|watch and pray|forgive us our debts|lead us not into temptation/i,
    idea:'A short daily check keeps small things small. We notice quickly, admit promptly, and start fresh without drama.',
    practice:'Tonight, review the day: what went well, what needs repair, what are you grateful for?',
    themeReferences:['Matthew 6:11','Luke 21:36','Psalms 118:24'],
    themeReferenceTopics:["Daily bread", "Watch and pray", "This is the day"],
    reading:{ focus:'Mercy in daily life', book:'Luke', startChapter:1, chapters:24 } },
  { month:'November', step:11, theme:'Prayer and meditation', pattern:/when thou prayest|after this manner.*pray|peace I leave|rest unto your souls|pray in secret/i,
    idea:'Quiet time each morning tunes the heart. We ask for guidance, listen in stillness, and carry that calm into the day.',
    practice:'Sit for two quiet minutes. Breathe, listen, and carry one word with you.',
    themeReferences:['Matthew 6:6','John 14:27','Psalms 46:10'],
    themeReferenceTopics:["Pray in secret", "Peace I leave with you", "Be still"],
    reading:{ focus:'Prayer and meditation', book:'Psalms', startChapter:119, chapters:31 } },
  { month:'December', step:12, theme:'Service and carrying hope', pattern:/love one another|light of the world|minister|go ye therefore|witnesses|give, and it shall be given/i,
    idea:'What helped us becomes help for somebody else. Service keeps gratitude alive and turns a good day into a shared one.',
    practice:'Share today’s verse with one person who may need hope before the day gets going.',
    themeReferences:['John 13:34','Matthew 5:14','Acts 20:35'],
    themeReferenceTopics:["Love one another", "Light of the world", "More blessed to give"],
    reading:{ focus:'Comfort and service', book:'Isaiah', startChapter:40, chapters:27 } },
];
const GROUP_CONSCIENCE = [
  'We listen first. Everybody’s voice matters, and nobody is in charge.',
  'Unity first: we can disagree kindly and still walk together.',
  'Group conscience means patience — we hear each other out before deciding.',
  'We share experience, not orders. Take what helps, leave the rest.',
  'Anonymity keeps the focus on hope, not personalities.',
  'We carry the message, not the mess. Service keeps us humble.',
  'Principles before personalities, today and every day.',
];



// Spanish daily content (our own translation of the English daily panels).
const STINK_FACTS_ES=[
 ['La miel hallada en tumbas egipcias antiguas, de miles de años, todavía era comestible.','La naturaleza empacó un almuerzo sin fecha de vencimiento.'],
 ['Un pulpo tiene tres corazones y sangre azul.','Y aun así solo necesita una buena mañana.'],
 ['Botánicamente, los plátanos son bayas, pero las fresas no.','Las etiquetas no siempre cuentan toda la historia.'],
 ['Los wombats producen excrementos en forma de cubo.','Hasta la naturaleza le gusta todo bien apilado.'],
 ['Las nutrias marinas suelen tomarse de las manos al flotar para no separarse.','Aférrate a tu gente.'],
 ['La Torre Eiffel puede crecer unos 15 centímetros en el calor del verano al expandirse el hierro.','El calor ayuda a mantenerse más alto.'],
 ['Un grupo de flamencos se llama una extravagancia.','Algunas mañanas merecen un poco de extravagancia.'],
 ['El agua caliente y la fría pueden sonar distinto al servirse, porque la temperatura cambia la viscosidad.','Escucha con atención; los pequeños detalles importan.'],
 ['Las vacas tienen mejores amigas y se calman cerca de ellas.','Elige bien tu manada.'],
 ['El unicornio es el animal nacional de Escocia.','Sueña un poco. En algún lugar es oficial.'],
 ['Los mamuts aún vivían cuando se construía la Gran Pirámide de Guiza.','La historia se cruza más de lo que creemos.'],
 ['Un día en Venus dura más que un año en Venus.','Algunos días se sienten así. Sigue adelante de todos modos.'],
 ['Los plátanos son ligeramente radiactivos porque contienen potasio-40.','Estás brillando. Solo un poquito.'],
 ['El inventor de la lata de Pringles está enterrado en una.','Compromiso con la marca, hasta el final.'],
 ['Los pulpos pueden saborear con los brazos.','Extiende la mano: podrías aprender algo.'],
 ['Hay más partidas de ajedrez posibles que átomos en el universo observable.','Tu próximo movimiento importa.'],
 ['Un rayo es unas cinco veces más caliente que la superficie del sol.','Chispa pequeña, energía grande.'],
 ['Los ojos de los renos cambian de color con las estaciones, de dorado en verano a azul en invierno.','Una nueva estación puede traer ojos nuevos.'],
 ['Las primeras naranjas no eran anaranjadas: las variedades del sudeste asiático eran verdes.','Madurar no siempre se ve como esperamos.'],
 ['El corazón de un camarón está en su cabeza.','Guía con ambos.'],
 ['Los perezosos pueden contener la respiración más que los delfines, al bajar su ritmo cardíaco.','Ve despacio. Puedes durar.'],
 ['La rana de bosque puede congelarse sólida en invierno y revivir en primavera.','Las temporadas congeladas no son el final.'],
 ['Los humanos y las jirafas tienen el mismo número de vértebras en el cuello: siete.','Tenemos más en común de lo que parece.'],
 ['Un «jiffy» es una unidad real de tiempo en física: cerca de una centésima de segundo en algunas definiciones.','«Vuelvo en un instante» es una promesa real.'],
 ['Los pepinos de mar respiran por el trasero.','Cada quien tiene su manera de pasar el día.'],
 ['La luna se aleja de la Tierra unos 3,8 centímetros cada año.','Dale un poco de espacio a las cosas.'],
 ['Los koalas tienen huellas dactilares muy parecidas a las humanas.','Eres único. Casi.'],
 ['Un grupo de puercoespines se llama una «prickle».','Acércate con suavidad.'],
 ['El corazón de una ballena azul es tan grande que un niño pequeño podría nadar por sus arterias.','Corazón grande, vida grande.'],
 ['Las zanahorias eran moradas antes de que los agricultores holandeses criaran variedades anaranjadas.','Lo original también es hermoso.'],
 ['Tu nariz puede recordar decenas de miles de olores distintos.','Algo en qué pensar, sin duda.'],
];
const AFFIRMATIONS_ES=[
 'Sí, podemos: un paso honesto hoy.',
 'Hoy es suficiente. Empieza donde estás.',
 'Primero gratitud. Luego lo siguiente correcto.',
 'No estás solo en este día.',
 'Un nuevo comienzo puede empezar esta mañana.',
 'Sé útil, sé amable, mantenlo simple.',
 'La esperanza es una práctica. Practícala hoy.',
];
const JOKES_ES=[
 '¿Por qué el papel higiénico bajó rodando la colina? Porque iba en racha.',
 'Le dije a mi báscula del baño que necesitábamos espacio. Dijo: «Ya estoy bajo mucha presión».',
 '¿Por qué ascendieron al destapacaños? Siempre estaba a la altura de la ocasión.',
 'Mi ducha y yo tenemos una relación seria. Nos vemos cada mañana y ninguno canta afinado.',
 '¿Por qué fue el jabón a la escuela? Quería empezar limpio.',
 'Le pedí motivación al espejo. Dijo: «Estás viendo el problema y la solución».',
 '¿Por qué se jubiló la toalla? Estaba cansada de que la tiraran.',
 'La tapa del inodoro y yo tuvimos una pelea. Estamos trabajando en levantarnos el ánimo.',
 '¿Por qué rompió el cepillo con la pasta de dientes? Demasiada presión.',
 'Traté de atrapar niebla esta mañana. Se me escapó.',
 '¿Por qué se sonrojó el fregadero? Vio el aderezo de la ensalada.',
 'Mi calendario dice que hoy es un nuevo comienzo. Mi ropa sucia dice: «Pruébalo».',
 '¿Por qué la vela pidió un trabajo? Quería un futuro más brillante.',
 'La esperanza es como el papel higiénico: mejor tenerla antes de necesitarla de verdad.',
];
const SCHEDULE_ES=[
 {month:'Enero',theme:'Honestidad y rendición',idea:'Empezamos diciendo la verdad sobre lo que no podemos manejar solos. Rendirse no es darse por vencido; es hacer espacio para la ayuda.',practice:'Nombra una cosa que hoy no puedes controlar y pide ayuda con ella.',focus:'Comienzos',book:'Génesis'},
 {month:'Febrero',theme:'Esperanza y apertura',idea:'La esperanza puede empezar como simple apertura: quizá la ayuda es posible, quizá hoy puede ser distinto. No tenemos que sentirlo primero.',practice:'Mantente abierto a una sugerencia útil hoy, aunque sea pequeña.',focus:'Libertad y esperanza',book:'Éxodo'},
 {month:'Marzo',theme:'Confianza y soltar',idea:'La confianza crece cuando ponemos nuestra voluntad y nuestro día en manos más grandes, y luego hacemos lo siguiente correcto que tenemos enfrente.',practice:'Pausa antes de reaccionar. Pide guía, escucha y actúa con suavidad.',focus:'Confianza y oración',book:'Salmos'},
 {month:'Abril',theme:'Inventario honesto',idea:'Mirar con valentía nuestros propios patrones despeja la niebla. Lo escribimos con honestidad, sin vergüenza y sin excusas.',practice:'Toma diez minutos en silencio y anota un patrón que quieres cambiar.',focus:'Sabiduría e inventario',book:'Proverbios'},
 {month:'Mayo',theme:'Admisión y ser conocido',idea:'Decir la verdad en voz alta a Dios, a nosotros mismos y a una persona de confianza le quita poder al secreto. Somos conocidos y aun así amados.',practice:'Comparte hoy una cosa honesta con una persona de confianza.',focus:'El reino de cerca',book:'Mateo'},
 {month:'Junio',theme:'Disposición a cambiar',idea:'Estar dispuestos significa dejar de defender las viejas costumbres que nos dañan. Nos volvemos dispuestos, aun antes de sentirnos capaces.',practice:'Elige hoy un hábito viejo para aflojar y reemplázalo por uno útil.',focus:'Una nueva manera de vivir',book:'Hechos'},
 {month:'Julio',theme:'Humildad',idea:'La humildad es vernos en nuestro tamaño justo: ni mejores ni peores, solo honestos y enseñables. Pedimos ayuda para quitar lo que nos bloquea.',practice:'Pide, escucha más de lo que hablas y deja que otro pase primero.',focus:'Humildad y confianza',book:'Salmos'},
 {month:'Agosto',theme:'Disposición a reparar',idea:'La disposición viene antes de la conversación difícil. Anotamos dónde hubo daño y somos honestos sobre nuestra parte.',practice:'Escribe una relación que necesita reparación y reflexiona sobre tu parte.',focus:'Disposición y advertencia',book:'Jeremías'},
 {month:'Septiembre',theme:'Reparación y enmiendas',idea:'Reparar es amor con las mangas remangadas. Donde podemos, arreglamos las cosas directamente y con amabilidad, sin causar nuevo daño.',practice:'Da hoy un paso pequeño de reparación: una disculpa, un pago o una palabra amable.',focus:'Un corazón nuevo',book:'Ezequiel'},
 {month:'Octubre',theme:'Inventario diario',idea:'Una revisión diaria corta mantiene pequeño lo pequeño. Notamos pronto, admitimos pronto y empezamos de nuevo sin drama.',practice:'Esta noche revisa el día: qué salió bien, qué necesita reparación, por qué estás agradecido.',focus:'Misericordia en la vida diaria',book:'Lucas'},
 {month:'Noviembre',theme:'Oración y meditación',idea:'Un tiempo en silencio cada mañana afina el corazón. Pedimos guía, escuchamos en quietud y llevamos esa calma al día.',practice:'Siéntate dos minutos en silencio. Respira, escucha y lleva una palabra contigo.',focus:'Oración y meditación',book:'Salmos'},
 {month:'Diciembre',theme:'Servicio y llevar esperanza',idea:'Lo que nos ayudó se vuelve ayuda para otra persona. El servicio mantiene viva la gratitud y convierte un buen día en un día compartido.',practice:'Comparte el versículo de hoy con una persona que pueda necesitar esperanza antes de que el día arranque.',focus:'Consuelo y servicio',book:'Isaías'},
];
const GROUP_CONSCIENCE_ES=[
 'Escuchamos primero. La voz de todos importa y nadie manda.',
 'La unidad primero: podemos discrepar con amabilidad y seguir caminando juntos.',
 'La conciencia de grupo significa paciencia: nos escuchamos antes de decidir.',
 'Compartimos experiencia, no órdenes. Toma lo que ayuda y deja el resto.',
 'El anonimato mantiene el enfoque en la esperanza, no en las personalidades.',
 'Llevamos el mensaje, no el desastre. El servicio nos mantiene humildes.',
 'Principios antes que personalidades, hoy y todos los días.',
];
const MANIFESTO_ES=[
 'Santo cielo. Eso no es maldecir a Dios. Es lo que se escapa cuando la gracia aparece donde nadie la esperaba, quizá incluso en el baño, teléfono en mano, antes de que el café haga efecto.',
 'No estamos construyendo una biblioteca para presumir. El fundamento son las palabras de Jesús, y el público recibe un versículo al día. Solo diario. Suficiente para llevar, suficiente para compartir, suficiente para empezar de nuevo.',
 'Este es el libro de baño sin papel para tu teléfono: porque los baños nunca son sin papel. Esperanza en el trono, humor debajo y un poco de luz antes de que el día se ponga ruidoso.',
 'Escuchamos primero. Conciencia de grupo, no una sola voz fuerte. Nadie manda, todos importan, y tomamos lo que ayuda y dejamos el resto.',
 'Sin exigencias. Sin coordinar tu vida. Solo una sugerencia, una reflexión, una risa y la oportunidad de pasarlo.',
 'Compártelo hoy. Alguien puede necesitar esta esperanza antes del mediodía.',
];

function easternParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric',
    weekday: 'long',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type).value;
  return { year: +get('year'), month: +get('month'), day: +get('day'), weekday: get('weekday') };
}

function dayOfYear(date = new Date()) {
  const p = easternParts(date);
  return Math.floor((Date.UTC(p.year, p.month - 1, p.day) - Date.UTC(p.year, 0, 0)) / 86400000);
}

function dailyVerse(day, schedule) {
  const alternatives = schedule.pattern.source.split('|').map((part) => new RegExp(part, 'i'));
  const scored = VERSES.map((v) => ({
    v,
    score: alternatives.reduce((n, re) => n + (re.test(v.text) ? 1 : 0), 0),
  })).filter((x) => x.score > 0).sort((a, b) => b.score - a.score || a.v.ref.localeCompare(b.v.ref));
  if (!scored.length) return VERSES[day % VERSES.length];
  const pool = scored.slice(0, Math.min(40, scored.length)).map((x) => x.v);
  return pool[day % pool.length];
}

function readingFor(schedule, dayOfMonth) {
  const r = schedule.reading;
  const chapter = r.startChapter + ((dayOfMonth - 1) % r.chapters);
  return {
    month: schedule.month,
    focus: r.focus,
    today: `${r.book} ${chapter}`,
    note: 'One chapter a day, all year. Read a little, reflect a little, carry one line with you.',
  };
}

function getDailyFeed(offset = 0, date = new Date()) {
  const safeOffset = Math.max(0, Math.min(30, Number.parseInt(offset, 10) || 0));
  const day = dayOfYear(date);
  const p = easternParts(date);
  const schedule = MONTHLY_SCHEDULE[p.month - 1];
  const verse = dailyVerse(day, schedule);
  const fact = STINK_FACTS[(day + safeOffset) % STINK_FACTS.length];
  return {
    brand: 'THRONED',
    title: 'THRONED',
    tagline: 'Hope and Humor — Dethroning the Crap',
    subtitle: 'Inspiring quotes, hilarious notes & maybe a few jokes.',
    foundation: 'The words of Jesus, one verse a day.',
    date: `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`,
    weekday: p.weekday,
    timezone: 'America/New_York',
    access: 'daily-only',
    source: 'Jesus Said verse engine',
    verse,
    schedule: {
      month: schedule.month,
      step: schedule.step,
      theme: schedule.theme,
      pattern: 'Daily Reflections schedule: Steps by month, in order. Ideas paraphrased in our own words, never quoted.',
      groupConscience: GROUP_CONSCIENCE[day % GROUP_CONSCIENCE.length],
    },
    crossReferences: (CROSSREFS[verse.ref] || {}).refs || schedule.themeReferences,
    crossReferenceTopics: CROSSREFS[verse.ref] ? honestTopics(CROSSREFS[verse.ref].refs, CROSSREFS[verse.ref].topics) : schedule.themeReferenceTopics,
    crossReferenceSource: (CROSSREFS[verse.ref] || {}).source || 'monthly-theme-fallback',
    crossReferenceNote: 'Suggested cross-references \u2014 correlations for study; the verse above is exact KJV red-letter.',
    themeReferences: schedule.themeReferences,
    themeReferenceTopics: schedule.themeReferenceTopics,
    idea: schedule.idea,
    practice: schedule.practice,
    readingPlan: readingFor(schedule, p.day),
    morningMeditation: {
      title: 'Morning meditation on the throne',
      suggestion: 'Sit a minute before the day gets loud. Breathe slowly, read the verse twice, sit with the reflection, write one honest note, then enjoy the humor.',
    },
    share: {
      urgency: 'Share it today — somebody may need this hope before noon.',
      feelGood: 'A small share can turn somebody’s whole morning around.',
    },
    manifesto: {
      title: 'Holy Sh*t',
      subtitle: 'A Brad-voice manifesto, tastefully dethroned',
      lines: [
        'Holy sh*t. That is not cussing at God. That is what slips out when grace shows up where nobody expected it — maybe even on the commode, phone in hand, before the coffee kicks in.',
        'We are not building a library to show off. The foundation is the words of Jesus, and the public gets one verse a day. Daily only. Enough to carry, enough to share, enough to start again.',
        'This is the paperless bathroom book for your commode phone — because bathrooms are never paperless. Hope on the throne, humor underneath, and a little light before the day gets loud.',
        'We listen first. Group conscience, not one loud voice. Nobody is in charge, everybody matters, and we take what helps and leave the rest.',
        'No demands. No coordinating your life. Just a suggestion, a reflection, a laugh, and a chance to pass it on.',
        'Share it today. Somebody may need this hope before noon.',
      ],
    },
    affirmation: AFFIRMATIONS[day % AFFIRMATIONS.length],
    hopeAndHumor: {
      title: 'THRONED',
      tagline: 'Hope and Humor — Dethroning the Crap',
      subtitle: 'Inspiring quotes, hilarious notes & maybe a few jokes.',
      paperlessBathroomBook: 'The paperless bathroom book for your commode phone. Bathrooms are never paperless.',
      note: { fact: fact[0], punchline: fact[1] },
      joke: JOKES[(day + safeOffset) % JOKES.length],
    },
    es: {
      schedule: {
        month: SCHEDULE_ES[p.month - 1].month,
        step: schedule.step,
        theme: SCHEDULE_ES[p.month - 1].theme,
        pattern: 'Programa de Reflexiones Diarias: los Pasos en orden de mes. Ideas parafraseadas en nuestras propias palabras, nunca citadas.',
        groupConscience: GROUP_CONSCIENCE_ES[day % GROUP_CONSCIENCE_ES.length],
      },
      idea: SCHEDULE_ES[p.month - 1].idea,
      practice: SCHEDULE_ES[p.month - 1].practice,
      readingPlan: {
        focus: SCHEDULE_ES[p.month - 1].focus,
        today: `${SCHEDULE_ES[p.month - 1].book} ${schedule.reading.startChapter + ((p.day - 1) % schedule.reading.chapters)}`,
        note: 'Un capítulo al día, todo el año. Lee un poco, reflexiona un poco, lleva una línea contigo.',
      },
      morningMeditation: {
        title: 'Meditación de la mañana en el trono',
        suggestion: 'Siéntate un minuto antes de que el día se ponga ruidoso. Respira despacio, lee el versículo dos veces, quédate con la reflexión, escribe una nota honesta y luego disfruta el humor.',
      },
      share: {
        urgency: 'Compártelo hoy: alguien puede necesitar esta esperanza antes del mediodía.',
        feelGood: 'Un pequeño compartir puede cambiar toda la mañana de alguien.',
      },
      manifesto: { title: 'Santo cielo', subtitle: 'Un manifiesto, con el trono destronado con gusto', lines: MANIFESTO_ES },
      affirmation: AFFIRMATIONS_ES[day % AFFIRMATIONS_ES.length],
      hopeAndHumor: {
        note: { fact: STINK_FACTS_ES[(day + safeOffset) % STINK_FACTS_ES.length][0], punchline: STINK_FACTS_ES[(day + safeOffset) % STINK_FACTS_ES.length][1] },
        joke: JOKES_ES[(day + safeOffset) % JOKES_ES.length],
      },
    },
  };
}

module.exports = { getDailyFeed };
