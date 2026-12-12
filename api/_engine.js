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

const REFLECTIONS=[
 [/forgive|forgiveness/i,['Matthew 6:14','Luke 17:3','Colossians 3:13'],'Letting go of an old hurt can free the person carrying it. Forgiveness is a practice, not a feeling we wait for.','Pause. Name one resentment quietly, wish that person well, and do one kind thing today.'],
 [/pray|prayer/i,['Matthew 6:6','Luke 11:9','Philippians 4:6'],'A few honest, quiet minutes can settle the mind better than forcing an answer. Ask, listen, then take the next right step.','Sit still for one minute. Breathe slowly, say what is true, and listen before you act.'],
 [/fear|afraid|troubled/i,['Isaiah 41:10','John 14:27','Psalm 56:3'],'Courage is not the absence of fear; it is moving gently through it, one day and sometimes one hour at a time.','Name the fear out loud to a trusted person. Then do the smallest next thing.'],
 [/love|charity/i,['John 13:34','1 Corinthians 13:4','1 John 4:19'],'Love shows up as patience, kindness, and service to the person right in front of us.','Do one useful, unseen kindness for somebody today. Expect nothing back.'],
 [/humble|servant|least|meek/i,['Matthew 20:26','Philippians 2:3','Micah 6:8'],'Humility is not thinking less of ourselves; it is thinking of ourselves less, and letting service lead.','Ask how you can be useful today, then listen more than you talk.'],
 [/give|lend|treasure|rich/i,['Luke 6:38','Acts 20:35','Proverbs 11:25'],'What we give away freely has a way of keeping us free. Generosity loosens the grip of fear and scarcity.','Give time, attention, or help today without keeping score.'],
 [/judge|condemn|hypocrite/i,['Matthew 7:1','Romans 14:13','James 4:11'],'Taking our own inventory first keeps us honest and kind. We can clean our side of the street and leave others to theirs.','Before reacting, ask: what is my part? Make one small amends if one is owed.'],
 [/peace|rest|weary|burden/i,['Matthew 11:28','John 14:27','Psalm 46:10'],'Peace often comes from surrendering what we cannot control and doing only what is ours to do today.','Write down what you can control and what you cannot. Act on the first list only.'],
 [/faith|believe|trust/i,['Matthew 17:20','Hebrews 11:1','Mark 9:24'],'Faith can be as small as willingness: showing up, asking for help, and trusting the process one day at a time.','Take one step you have been putting off, and tell a friend you took it.'],
 [/repent|sin|lost|prodigal/i,['Luke 15:7','Acts 3:19','Psalm 51:10'],'A fresh start begins with honesty. Admitting where we went wrong opens the door to change and repair.','Tell one trusted person the truth about one thing, and make a plan to set it right.'],
 [/light|darkness/i,['John 8:12','Matthew 5:14','Psalm 119:105'],'Bringing things into the light takes away their power. Honesty with ourselves and one other person is a beginning.','Share one hidden worry with a trusted person today.'],
 [/life|eternal|born again/i,['John 10:10','John 3:16','Romans 6:23'],'A new life is built in daily practices: gratitude, honesty, fellowship, and service, repeated quietly.','List three things you are grateful for, and reach out to one person.'],
 [/kingdom|heaven/i,['Matthew 6:33','Luke 17:21','Romans 14:17'],'Seeking first what is right and good puts the rest of life in its proper order, one day at a time.','Choose one right thing over one easy thing today.'],
 [/blessed|mercy|merciful/i,['Matthew 5:7','Micah 6:8','Luke 6:36'],'Mercy received becomes mercy given. Gratitude grows when we pass along the help we were given.','Thank somebody who helped you, and help somebody else in return.'],
 [/truth|free/i,['John 8:32','John 14:6','Ephesians 4:15'],'The truth, faced honestly and spoken kindly, sets people free a little more each day.','Say one true, kind thing you have been avoiding.'],
 [/follow|disciple|cross/i,['Matthew 16:24','Luke 9:23','John 12:26'],'Change is a daily walk, not a single decision. Small faithful steps, repeated, become a new way of living.','Pick one small practice for today and keep it simple.'],
];

const DEFAULT_REFLECTION=[['Psalm 118:24','Lamentations 3:22','Philippians 4:8'],'Gratitude for this one day is enough to begin. We do not have to solve the whole future before breakfast.','Name three good things from the last 24 hours, and do one useful thing for another person.'];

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

function dailyVerse(day) {
  const entry = REFLECTIONS[day % REFLECTIONS.length];
  const pool = VERSES.filter((v) => entry[0].test(v.text));
  if (!pool.length) return VERSES[day % VERSES.length];
  return pool[Math.floor(day / REFLECTIONS.length) % pool.length];
}

function reflectionFor(verse) {
  const hit = REFLECTIONS.find((r) => r[0].test(verse.text));
  const data = hit ? [hit[1], hit[2], hit[3]] : DEFAULT_REFLECTION;
  return { crossReferences: data[0], idea: data[1], practice: data[2] };
}

function getDailyFeed(offset = 0, date = new Date()) {
  const safeOffset = Math.max(0, Math.min(30, Number.parseInt(offset, 10) || 0));
  const day = dayOfYear(date);
  const p = easternParts(date);
  const verse = dailyVerse(day);
  const fact = STINK_FACTS[(day + safeOffset) % STINK_FACTS.length];
  return {
    brand: 'Hope and Humor',
    title: 'Hope and Humor — Dethroning the Crap',
    tagline: 'Inspiring quotes, hilarious notes & maybe a few jokes.',
    foundation: 'The words of Jesus, one verse a day.',
    date: `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`,
    weekday: p.weekday,
    timezone: 'America/New_York',
    access: 'daily-only',
    source: 'Jesus Said verse engine',
    verse,
    ...reflectionFor(verse),
    affirmation: AFFIRMATIONS[day % AFFIRMATIONS.length],
    hopeAndHumor: {
      title: 'Hope and Humor — Dethroning the Crap',
      tagline: 'Inspiring quotes, hilarious notes & maybe a few jokes.',
      paperlessBathroomBook: 'The paperless bathroom book for your commode phone. Bathrooms are never paperless.',
      note: { fact: fact[0], punchline: fact[1] },
      joke: JOKES[(day + safeOffset) % JOKES.length],
    },
  };
}

module.exports = { getDailyFeed };
