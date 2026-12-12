// Jesus Said verse engine — server-only.
// The full verse library lives behind this module. Public apps receive
// one daily payload from /api/daily; they never receive the library.
const VERSES = require('./_verses');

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
const MONTHLY_SCHEDULE = [
  { month:'January', step:1, theme:'Honesty and surrender', pattern:/come unto me|weary|heavy laden|poor in spirit|lost sheep|prodigal/i,
    idea:'We begin by telling the truth about what we cannot manage alone. Surrender is not giving up; it is making room for help.',
    practice:'Name one thing you cannot control today, and ask for help with it.',
    crossReferences:['Matthew 11:28','Luke 15:7','Psalm 51:10'],
    reading:{ focus:'Beginnings', book:'Genesis', startChapter:1, chapters:31 } },
  { month:'February', step:2, theme:'Hope and openness', pattern:/believe|faith|ask, and it shall|seek, and ye shall find|knock, and it shall/i,
    idea:'Hope can start as simple openness: maybe help is possible, maybe today can be different. We do not have to feel it first.',
    practice:'Stay open to one helpful suggestion today, even if it is small.',
    crossReferences:['Matthew 7:7','Mark 9:24','Hebrews 11:1'],
    reading:{ focus:'Freedom and hope', book:'Exodus', startChapter:1, chapters:31 } },
  { month:'March', step:3, theme:'Trust and turning it over', pattern:/seek ye first|thy will be done|heavenly Father|take no thought/i,
    idea:'Trust grows when we place our will and our day in bigger hands, then do the next right thing in front of us.',
    practice:'Pause before reacting. Ask for guidance, listen, then act gently.',
    crossReferences:['Matthew 6:33','Luke 22:42','Philippians 4:6'],
    reading:{ focus:'Trust and prayer', book:'Psalms', startChapter:1, chapters:31 } },
  { month:'April', step:4, theme:'Honest inventory', pattern:/beam|mote|hypocrite|judge not|treasure.*heart/i,
    idea:'A fearless look at our own patterns clears the fog. We write it down honestly, without shame and without excuses.',
    practice:'Take ten quiet minutes and note one pattern you want to change.',
    crossReferences:['Matthew 7:3','Psalm 139:23','Lamentations 3:40'],
    reading:{ focus:'Wisdom and inventory', book:'Proverbs', startChapter:1, chapters:31 } },
  { month:'May', step:5, theme:'Admission and being known', pattern:/truth shall make you free|light of the world|darkness|confess/i,
    idea:'Saying the truth out loud to God, ourselves, and one trusted person takes away secrecy’s power. We are known and still loved.',
    practice:'Share one honest thing with a trusted person today.',
    crossReferences:['John 8:32','James 5:16','1 John 1:9'],
    reading:{ focus:'The kingdom up close', book:'Matthew', startChapter:1, chapters:28 } },
  { month:'June', step:6, theme:'Readiness to change', pattern:/born again|follow me|deny himself|take up.*cross|repent/i,
    idea:'Readiness means we stop defending the old ways that hurt us. We become willing, even before we feel able.',
    practice:'Choose one old habit to loosen today and replace it with a helpful one.',
    crossReferences:['Matthew 16:24','John 3:3','Romans 12:2'],
    reading:{ focus:'A new way of living', book:'Acts', startChapter:1, chapters:28 } },
  { month:'July', step:7, theme:'Humility', pattern:/humble|meek|least|servant|little children|lowly/i,
    idea:'Humility is right-sizing ourselves: not better, not worse, just honest and teachable. We ask for help removing what blocks us.',
    practice:'Ask, listen more than you talk, and let somebody else go first.',
    crossReferences:['Matthew 20:26','Micah 6:8','Philippians 2:3'],
    reading:{ focus:'Humility and trust', book:'Psalms', startChapter:42, chapters:31 } },
  { month:'August', step:8, theme:'Willingness to make amends', pattern:/forgive|reconciled|mercy|merciful|peace be/i,
    idea:'Willingness comes before the hard conversation. We list where harm was done and get honest about our part.',
    practice:'Write down one relationship that needs repair, and pray or reflect on your part.',
    crossReferences:['Matthew 5:23','Matthew 6:14','Colossians 3:13'],
    reading:{ focus:'Willingness and warning', book:'Jeremiah', startChapter:1, chapters:31 } },
  { month:'September', step:9, theme:'Repair and amends', pattern:/love your enemies|do good|lend, hoping|restore|lost, and is found/i,
    idea:'Repair is love with its sleeves rolled up. Where we can, we make things right directly and kindly, without causing new harm.',
    practice:'Take one small repair step today: an apology, a repayment, or a kind word.',
    crossReferences:['Luke 6:35','Luke 19:8','Romans 12:18'],
    reading:{ focus:'A new heart', book:'Ezekiel', startChapter:1, chapters:30 } },
  { month:'October', step:10, theme:'Daily inventory', pattern:/daily bread|watch and pray|forgive us our debts|lead us not into temptation/i,
    idea:'A short daily check keeps small things small. We notice quickly, admit promptly, and start fresh without drama.',
    practice:'Tonight, review the day: what went well, what needs repair, what are you grateful for?',
    crossReferences:['Matthew 6:11','Luke 21:36','Psalm 118:24'],
    reading:{ focus:'Mercy in daily life', book:'Luke', startChapter:1, chapters:24 } },
  { month:'November', step:11, theme:'Prayer and meditation', pattern:/when thou prayest|after this manner.*pray|peace I leave|rest unto your souls|pray in secret/i,
    idea:'Quiet time each morning tunes the heart. We ask for guidance, listen in stillness, and carry that calm into the day.',
    practice:'Sit for two quiet minutes. Breathe, listen, and carry one word with you.',
    crossReferences:['Matthew 6:6','John 14:27','Psalm 46:10'],
    reading:{ focus:'Prayer and meditation', book:'Psalms', startChapter:119, chapters:31 } },
  { month:'December', step:12, theme:'Service and carrying hope', pattern:/love one another|light of the world|minister|go ye therefore|witnesses|give, and it shall be given/i,
    idea:'What helped us becomes help for somebody else. Service keeps gratitude alive and turns a good day into a shared one.',
    practice:'Share today’s verse with one person who may need hope before the day gets going.',
    crossReferences:['John 13:34','Matthew 5:14','Acts 20:35'],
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
    crossReferences: schedule.crossReferences,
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
  };
}

module.exports = { getDailyFeed };
