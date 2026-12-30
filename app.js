// Public daily client. The full Jesus Said library stays in the private
// server engine; this file only receives today's payload from /api/daily.
const $ = (sel, el = document) => el.querySelector(sel);
let daily = null;
let noteOffset = 0;
let toastTimer;

function showToast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}


// ---- Bilingual EN/ES: whole page switches, choice persists on this phone.
let LANG = 'en';
try { LANG = localStorage.getItem('throned-lang') === 'es' ? 'es' : 'en'; } catch (e) { /* private mode */ }
const STRINGS = {
  en: {
    christmasBanner: 'Merry Christmas', eyebrow: 'Daily Inspiration & Humor', eyebrow2: 'A Red-Letter Daily',
    subtitle: 'Hope and Humor — Dethroning the Crap', install: 'Install THRONED',
    moodTitle: 'How’s your day going?',
    moodCopy: 'A quick check-in, just for you. Suggestions only — take what helps, leave the rest.',
    moodGood: '👍 Good', moodNeutral: '😐 Neutral', moodRough: '👎 Rough',
    listen: '▶ Listen', shareCard: 'Share card', shareThroned: 'Share THRONED',
    crossRef: 'Cross-reference', reflection: 'A quiet reflection',
    fine1: 'Daily inspiration, not a recovery program. Spiritual, not religious. Take what helps, leave the rest.',
    stepTitle: 'This month’s Step', readingTitle: '12-month Bible reading plan',
    meditationTitle: 'Morning meditation on the throne', morningBtn: '☀ Morning verse',
    sameVerse: 'Same verse for everybody, every morning.',
    fedDaily: 'Fed daily by the Jesus Said verse engine', thronedH2: '🚽 THRONED',
    hopeSub: 'Inspiring quotes, hilarious notes & maybe a few jokes.',
    paperless: 'The paperless bathroom book for your commode phone. Bathrooms are never paperless.',
    noteLabel: 'Today’s hilarious note', jokeLabel: 'And maybe a joke',
    anotherNote: 'Another note', shareHope: 'Share the hope', jesusSaidLink: 'Jesus Said',
    couponMode: 'A little Christmas game', couponH2: 'Pick one. Merry Christmas.',
    couponCopy: 'Pick a card: public gift is 75% off with START75.',
    couponFine: '75% off start: $7.50 today, then $50/mo. Thru Dec 31.',
    noteTitle: 'Your note for this day',
    noteCopy: 'Write one honest line for today. It stays on this phone and comes back on this same date next year.',
    saveNote: 'Save today’s note', noteFine: 'Private on this phone only. Nothing is sent anywhere.',
    manifestoEyebrow: 'A little manifesto',
    todayFooter: 'One verse a day, a little hope, a little humor — pass it on to one person.',
    giftTitle: 'A free gift — thank you for believing',
    giftCopy: 'The foundation is the words of Jesus. One verse a day, free to share. No cost. Given freely — pass it on.',
    shareJesus: 'Share Jesus Said', openThroned: 'Open THRONED',
    greekSummary: 'Original Greek', greekListen: '▶ Listen in Greek',
    greekSource: 'Greek Textus Receptus (public domain) · transliteration is a pronunciation guide',
    verseSource: 'King James Version · red-letter words of Jesus',
    loading: 'Loading today’s verse…',
    footer: 'Free to read today · Subscribe free · Help · Telegram — Hope and Humor daily · An Omega UI gift · Given freely',
    subEyebrow: 'Free daily hope', subTitle: 'Subscribe to THRONED',
    subCopy: 'Join the list for the morning verse, a little hope and humor. We will start sending it soon. Free — given freely.',
    subName: 'Your name', subEmail: 'Email', subPhone: 'Phone (optional)',
    subConsent: 'Yes, send me the daily verse and hope messages. I can unsubscribe anytime.',
    subBtn: 'Subscribe free', subSkip: 'Continue without subscribing',
    subPrivacy: 'We keep your contact private, never sell it, and only message with your permission.',
    subThanks: 'Thank you — you are on the list. We will let you know when the morning verse starts. 💜',
    subAlready: 'You are already subscribed — thank you. 💜',
    subBadEmail: 'Please enter a valid email.', subNeedConsent: 'Please check the consent box.',
    subError: 'That did not go through — please try again in a moment.',
    swipeHint: 'Swipe verse: ← share · listen →',
    notePlaceholder: 'Today I am grateful for… / Today I need… / Today I learned…',
    crownedTitle: '👑 Crowned', crownedCopy: 'Bible memorization journey for families — walk through John, pick your jewel, build your crown.', crownedGo: 'Open Crowned →',
  },
  es: {
    christmasBanner: 'Feliz Navidad', eyebrow: 'Inspiración y humor diarios', eyebrow2: 'Un diario de letras rojas',
    subtitle: 'Esperanza y Humor — Destronando la porquería', install: 'Instalar THRONED',
    moodTitle: '¿Cómo va tu día?',
    moodCopy: 'Un chequeo rápido, solo para ti. Solo sugerencias: toma lo que ayuda y deja el resto.',
    moodGood: '👍 Bien', moodNeutral: '😐 Neutral', moodRough: '👎 Difícil',
    listen: '▶ Escuchar', shareCard: 'Compartir tarjeta', shareThroned: 'Compartir THRONED',
    crossRef: 'Referencia cruzada', reflection: 'Una reflexión tranquila',
    fine1: 'Inspiración diaria, no un programa de recuperación. Espiritual, no religioso. Toma lo que ayuda y deja el resto.',
    stepTitle: 'El Paso de este mes', readingTitle: 'Plan de lectura bíblica de 12 meses',
    meditationTitle: 'Meditación de la mañana en el trono', morningBtn: '☀ Versículo de la mañana',
    sameVerse: 'El mismo versículo para todos, cada mañana.',
    fedDaily: 'Alimentado a diario por el motor de versículos Jesus Said', thronedH2: '🚽 THRONED',
    hopeSub: 'Citas inspiradoras, notas graciosas y quizá algunos chistes.',
    paperless: 'El libro de baño sin papel para tu teléfono. Los baños nunca son sin papel.',
    noteLabel: 'La nota graciosa de hoy', jokeLabel: 'Y quizá un chiste',
    anotherNote: 'Otra nota', shareHope: 'Compartir la esperanza', jesusSaidLink: 'Jesus Said',
    couponMode: 'Un jueguito de Navidad', couponH2: 'Elige uno. Feliz Navidad.',
    couponCopy: 'Elige una tarjeta: el regalo público es 75% de descuento con START75.',
    couponFine: '75% de descuento al empezar: $7.50 hoy, luego $50/mes. Hasta el 31 de dic.',
    noteTitle: 'Tu nota para este día',
    noteCopy: 'Escribe una línea honesta para hoy. Se queda en este teléfono y vuelve en esta misma fecha el próximo año.',
    saveNote: 'Guardar la nota de hoy', noteFine: 'Privado solo en este teléfono. Nada se envía a ningún lugar.',
    manifestoEyebrow: 'Un pequeño manifiesto',
    todayFooter: 'Un versículo al día, un poco de esperanza, un poco de humor: pásalo a una persona.',
    giftTitle: 'Un regalo gratis: gracias por creer',
    giftCopy: 'El fundamento son las palabras de Jesús. Un versículo al día, gratis para compartir. Sin costo. Dado libremente: pásalo.',
    shareJesus: 'Compartir Jesus Said', openThroned: 'Abrir THRONED',
    greekSummary: 'Griego original', greekListen: '▶ Escuchar en griego',
    greekSource: 'Textus Receptus griego (dominio público) · la transliteración es una guía de pronunciación',
    verseSource: 'Reina-Valera 1909 · palabras de Jesús en letras rojas',
    loading: 'Cargando el versículo de hoy…',
    footer: 'Gratis para leer hoy · Suscripción gratis · Ayuda · Telegram — Esperanza y Humor diario · Un regalo de Omega UI · Dado libremente',
    subEyebrow: 'Esperanza diaria gratis', subTitle: 'Suscríbete a THRONED',
    subCopy: 'Únete a la lista del versículo de la mañana, un poco de esperanza y humor. Pronto empezaremos a enviarlo. Gratis — dado libremente.',
    subName: 'Tu nombre', subEmail: 'Correo electrónico', subPhone: 'Teléfono (opcional)',
    subConsent: 'Sí, envíenme el versículo diario y mensajes de esperanza. Puedo cancelar cuando quiera.',
    subBtn: 'Suscribirme gratis', subSkip: 'Continuar sin suscribirme',
    subPrivacy: 'Mantenemos tu contacto privado, nunca lo vendemos y solo escribimos con tu permiso.',
    subThanks: 'Gracias — ya estás en la lista. Te avisaremos cuando empiece el versículo de la mañana. 💜',
    subAlready: 'Ya estás suscrito — gracias. 💜',
    subBadEmail: 'Por favor escribe un correo válido.', subNeedConsent: 'Por favor marca la casilla de consentimiento.',
    subError: 'No se pudo enviar — inténtalo de nuevo en un momento.',
    swipeHint: 'Desliza el versículo: ← compartir · escuchar →',
    notePlaceholder: 'Hoy estoy agradecido por… / Hoy necesito… / Hoy aprendí…',
    crownedTitle: '👑 Coronado', crownedCopy: 'Un viaje familiar para memorizar la Biblia: camina por Juan, elige tu joya, construye tu corona.', crownedGo: 'Abrir Coronado →',
  },
};
const BOOK_ES = { Matthew: 'Mateo', Mark: 'Marcos', Luke: 'Lucas', John: 'Juan', Acts: 'Hechos', '1 Corinthians': '1 Corintios', '2 Corinthians': '2 Corintios', Revelation: 'Apocalipsis' };
function verseText() { return LANG === 'es' && daily.verse.es ? daily.verse.es : daily.verse.text; }
function verseRef() {
  if (LANG !== 'es') return daily.verse.ref;
  return `${BOOK_ES[daily.verse.book] || daily.verse.book} ${daily.verse.chapter}:${daily.verse.verse}`;
}
function applyLang() {
  document.documentElement.lang = LANG;
  const dict = STRINGS[LANG];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  const gs = $('#greek-summary'); if (gs) gs.textContent = dict.greekSummary;
  const gl = $('#greek-listen-btn'); if (gl) gl.textContent = dict.greekListen;
  const gsrc = $('#greek-source'); if (gsrc) gsrc.textContent = dict.greekSource;
  const vs = $('#verse-source'); if (vs) vs.textContent = dict.verseSource;
  const note = $('#personal-note'); if (note) note.placeholder = dict.notePlaceholder;
  const en = $('#lang-en'); const es = $('#lang-es');
  if (en) { en.classList.toggle('active', LANG === 'en'); en.setAttribute('aria-pressed', String(LANG === 'en')); }
  if (es) { es.classList.toggle('active', LANG === 'es'); es.setAttribute('aria-pressed', String(LANG === 'es')); }
  if (daily) renderDaily(daily);
}
function setLang(l) {
  LANG = l;
  try { localStorage.setItem('throned-lang', l); } catch (e) { /* private mode */ }
  applyLang();
}
function pickVoice(langPrefix) {
  try {
    const voices = speechSynthesis.getVoices() || [];
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(langPrefix)) || null;
  } catch (e) { return null; }
}
function speakText(text, lang) {
  if (!('speechSynthesis' in window)) { showToast(LANG === 'es' ? 'Audio no compatible aquí' : 'Audio not supported here'); return; }
  if (speechSynthesis.speaking) { speechSynthesis.cancel(); showToast(LANG === 'es' ? 'Detenido' : 'Stopped'); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  const v = pickVoice(lang.slice(0, 2));
  if (v) u.voice = v;
  u.rate = 0.92;
  speechSynthesis.speak(u);
  showToast(LANG === 'es' ? 'Leyendo en voz alta: toca de nuevo para detener' : 'Reading aloud — tap again to stop');
}

function renderVerseText(text) {
  return `<span class="dropcap">${escapeHtml(text.charAt(0))}</span>${escapeHtml(text.slice(1))}`;
}

function shareText() {
  if (!daily) return '';
  const note = LANG === 'es' && daily.es ? daily.es.hopeAndHumor.note : daily.hopeAndHumor.note;
  return `“${verseText()}” — ${verseRef()}\n\n${STRINGS[LANG].subtitle}\n${note.fact} ${note.punchline}`;
}

async function shareDaily() {
  const text = shareText();
  const url = location.href;
  try {
    if (navigator.share) await navigator.share({ title: 'THRONED — Hope and Humor', text, url });
    else {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      showToast('Copied — send it to one person');
    }
  } catch (e) { /* user cancelled */ }
}

function speakVerse() {
  if (!daily) return;
  speakText(`${verseText()} ${verseRef()}`, LANG === 'es' ? 'es-MX' : 'en-US');
}
function speakGreek() {
  if (!daily || !daily.verse.gr) return;
  speakText(daily.verse.gr, 'el-GR');
}

async function shareCard() {
  if (!daily) return;
  const v = daily.verse;
  const c = document.createElement('canvas');
  c.width = 1080; c.height = 1080;
  const x = c.getContext('2d');
  x.fillStyle = '#ECE1C6'; x.fillRect(0, 0, 1080, 1080);
  x.strokeStyle = '#A9803F'; x.lineWidth = 4; x.strokeRect(48, 48, 984, 984);
  x.fillStyle = '#6B1B17'; x.textAlign = 'center';
  x.font = 'italic 700 64px Georgia'; x.fillText('Jesus Said…', 540, 150);
  x.fillStyle = '#9E2B25'; x.font = '500 46px Georgia';
  const words = (`“${verseText()}”`).split(' ');
  let line = ''; let y = 300;
  for (const w of words) {
    if (x.measureText(line + w).width > 860) { x.fillText(line.trim(), 540, y); y += 64; line = ''; }
    line += `${w} `;
    if (y > 760) break;
  }
  if (y <= 760) x.fillText(line.trim(), 540, y);
  x.fillStyle = '#55483A'; x.font = '600 34px Arial'; x.fillText(verseRef(), 540, 850);
  x.font = '700 32px Arial'; x.fillText('THRONED — Hope and Humor', 540, 925);
  x.font = '28px Arial'; x.fillText('Inspiring quotes, hilarious notes & jokes', 540, 975);
  c.toBlob(async (b) => {
    const f = new File([b], 'hope-and-humor.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) {
      try { await navigator.share({ files: [f], text: shareText() }); } catch (e) { /* cancelled */ }
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = 'hope-and-humor.png'; a.click();
      showToast('Card saved — send it to one person');
    }
  });
}

function renderDaily(payload) {
  daily = payload;
  const es = LANG === 'es' && payload.es ? payload.es : null;
  const date = new Date(`${payload.date}T12:00:00`);
  $('#today-date').textContent = date.toLocaleDateString(LANG === 'es' ? 'es-MX' : 'en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });
  $('#today-text').innerHTML = renderVerseText(verseText());
  $('#today-ref').textContent = verseRef();
  if (window.renderTeaching) window.renderTeaching(payload.verse.ref, payload.verse.text);
  const vs = $('#verse-source'); if (vs) vs.textContent = STRINGS[LANG].verseSource;
  const gbox = $('#greek-box');
  if (gbox) {
    if (payload.verse.gr) {
      gbox.hidden = false;
      $('#greek-text').textContent = payload.verse.gr;
      $('#greek-translit').textContent = payload.verse.grt || '';
    } else gbox.hidden = true;
  }
  $('#cross-ref-list').innerHTML = payload.crossReferences.map((r, i) => {
    const topic = (payload.crossReferenceTopics || [])[i];
    return `<div>• <a href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(r)}&amp;version=${LANG === 'es' ? 'RVR1909' : 'KJV'}" target="_blank" rel="noopener">${escapeHtml(r)}</a>${topic ? ` — ${escapeHtml(topic)}` : ''}</div>`;
  }).join('') + (payload.crossReferenceNote ? `<div class="panel-fine">${escapeHtml(payload.crossReferenceNote)}</div>` : '');
  const sched = es ? es.schedule : payload.schedule;
  $('#reflection-text').textContent = es ? es.idea : payload.idea;
  $('#reflection-ritual').textContent = `${LANG === 'es' ? 'Práctica de hoy' : 'Today’s practice'}: ${es ? es.practice : payload.practice}`;
  $('#schedule-title').textContent = `${sched.month} · ${LANG === 'es' ? 'Paso' : 'Step'} ${sched.step} — ${sched.theme}`;
  $('#schedule-copy').textContent = sched.pattern;
  $('#group-conscience').textContent = `${LANG === 'es' ? 'Conciencia de grupo' : 'Group conscience'}: ${sched.groupConscience}`;
  const rp = es ? es.readingPlan : payload.readingPlan;
  $('#reading-plan').innerHTML = `<strong>${escapeHtml(rp.today)}</strong> — ${escapeHtml(rp.focus)}. ${escapeHtml(rp.note)}`;
  const med = es ? es.morningMeditation : payload.morningMeditation;
  $('#meditation-title').textContent = med.title;
  $('#meditation-copy').textContent = med.suggestion;
  const share = es ? es.share : payload.share;
  $('#share-urgency').textContent = `${share.urgency} ${share.feelGood}`;
  const man = es ? es.manifesto : payload.manifesto;
  $('#manifesto-title').textContent = man.title;
  $('#manifesto-subtitle').textContent = man.subtitle;
  $('#manifesto-lines').innerHTML = man.lines.map((line) => `<p>${escapeHtml(line)}</p>`).join('');
  $('#affirmation').textContent = `✨ ${es ? es.affirmation : payload.affirmation}`;
  const hh = es ? es.hopeAndHumor : payload.hopeAndHumor;
  $('#hope-fact').textContent = hh.note.fact;
  $('#hope-punch').textContent = hh.note.punchline;
  $('#hope-joke').textContent = hh.joke;
  try { localStorage.setItem('hope-humor-daily', JSON.stringify(payload)); } catch (e) { /* private mode */ }
}

async function loadDaily() {
  try {
    const r = await fetch(`/api/daily?offset=${noteOffset}`, { headers: { accept: 'application/json' } });
    if (!r.ok) throw new Error(`daily ${r.status}`);
    renderDaily(await r.json());
  } catch (e) {
    try {
      const cached = JSON.parse(localStorage.getItem('hope-humor-daily') || 'null');
      const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
      if (cached && cached.date === today) { renderDaily(cached); showToast('Showing today’s verse — you are offline'); return; }
    } catch (err) { /* no cache */ }
    $('#today-text').textContent = 'Today’s verse is on its way. Please refresh in a moment.';
    $('#today-ref').textContent = '';
  }
}


// Greeting mood check-in: supportive suggestions, never demands.
// Stored only on this phone; nothing is sent anywhere.
const MOOD_RESPONSES_ES = {
  good: 'Qué bueno que va bien. Quizá pasa un poco de ese bien a alguien: agradece a una persona, comparte el versículo de hoy o haz una cosa amable mientras el día está brillante.',
  neutral: 'Neutral es un buen lugar para empezar. Quizá da un paso pequeño y amable: respirar, un vaso de agua, una caminata corta o la práctica de hoy abajo.',
  rough: 'Lamento que sea un día difícil. No tienes que cargarlo solo: descansa un minuto, busca a una persona de confianza o deja que hoy sea más pequeño y suave. Si podrías hacerte daño, llama o envía un mensaje al 988 en EE. UU. de inmediato.',
};
const MOOD_RESPONSES = {
  good: 'Glad it is going well. Maybe pass a little of that good along — thank somebody, share today’s verse, or do one kind thing while the day is bright.',
  neutral: 'Neutral is a fine place to start. Maybe take one small, kind step: a breath, a glass of water, a short walk, or today’s practice below.',
  rough: 'Sorry it is a rough one. You do not have to carry it alone — maybe rest a minute, reach out to a trusted person, or let today be smaller and gentler. If you might hurt yourself, please call or text 988 in the U.S. right away.',
};
function renderMood(mood) {
  document.querySelectorAll('.mood-btn').forEach((b) => {
    const active = b.dataset.mood === mood;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  const el = $('#mood-response');
  if (el) el.textContent = (LANG === 'es' ? MOOD_RESPONSES_ES : MOOD_RESPONSES)[mood] || '';
}
function initMood() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('hope-humor-mood') || 'null'); } catch (e) { /* ignore */ }
  if (saved && saved.date === today) renderMood(saved.mood);
  document.querySelectorAll('.mood-btn').forEach((b) => {
    b.onclick = () => {
      renderMood(b.dataset.mood);
      try { localStorage.setItem('hope-humor-mood', JSON.stringify({ date: today, mood: b.dataset.mood })); } catch (e) { /* private mode */ }
    };
  });
}


// Personal note for this calendar day. Keyed by month-day (not year), so it
// is visible again on the same date next year. Phone-only, never sent.
function noteKey() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  return { today, key: `hope-humor-note-${today.slice(5)}` };
}
function initPersonalNote() {
  const area = $('#personal-note');
  const savedEl = $('#saved-note');
  if (!area || !savedEl) return;
  const { today, key } = noteKey();
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { /* ignore */ }
  if (saved && saved.text) {
    area.value = saved.text;
    savedEl.textContent = saved.date === today
      ? `Saved for today: “${saved.text}”`
      : `Your note from ${saved.date} — back again this year: “${saved.text}”`;
  }
  const btn = $('#save-note-btn');
  if (btn) btn.onclick = () => {
    const text = area.value.trim();
    if (!text) { showToast('Write one honest line first'); return; }
    try { localStorage.setItem(key, JSON.stringify({ date: today, text })); } catch (e) { /* private mode */ }
    savedEl.textContent = `Saved for today — and for this date next year: “${text}”`;
    showToast('Note saved on this phone');
  };
}


// Subscribe registration: first-visit card, skip keeps the gift free,
// choice remembered on this phone. Server stores; nothing is sent from here.
function initSubscribe() {
  const card = $('#subscribe-card');
  if (!card) return;
  let choice = null;
  try { choice = localStorage.getItem('throned-subscribe'); } catch (e) { /* private mode */ }
  if (choice) { card.hidden = true; return; }
  const form = $('#subscribe-form');
  const msg = $('#subscribe-msg');
  const skip = $('#subscribe-skip');
  if (skip) skip.onclick = () => {
    try { localStorage.setItem('throned-subscribe', 'skipped'); } catch (e) { /* private mode */ }
    card.classList.add('sub-done');
    setTimeout(() => { card.hidden = true; }, 350);
  };
  if (!form) return;
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const dict = STRINGS[LANG];
    const email = ($('#sub-email') || {}).value || '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { msg.textContent = dict.subBadEmail; return; }
    if (!$('#sub-consent').checked) { msg.textContent = dict.subNeedConsent; return; }
    const btn = form.querySelector('.subscribe-btn');
    btn.disabled = true;
    try {
      const r = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: $('#sub-name').value, email, phone: $('#sub-phone').value,
          consent: true, lang: LANG, website: $('#sub-website').value,
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error('subscribe');
      try { localStorage.setItem('throned-subscribe', 'subscribed'); } catch (e) { /* private mode */ }
      form.innerHTML = `<div class="subscribe-thanks">${d.already ? dict.subAlready : dict.subThanks}</div>`;
      if (navigator.vibrate) navigator.vibrate([12, 40, 12]);
    } catch (e) {
      msg.textContent = dict.subError;
      btn.disabled = false;
    }
  });
}

// Quick-press / quick-swipe feel: instant haptic tick on buttons,
// swipe verse card (left share, right listen), swipe hope panel for
// another note, swipe the language toggle to flip English/Español.
// Swiping never changes the verse — same verse for everybody.
function addSwipe(el, onLeft, onRight) {
  if (!el) return;
  let x0 = null; let y0 = null;
  el.addEventListener('touchstart', (e) => {
    x0 = e.changedTouches[0].clientX; y0 = e.changedTouches[0].clientY;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (navigator.vibrate) navigator.vibrate(10);
    if (dx < 0 && onLeft) onLeft();
    if (dx > 0 && onRight) onRight();
  }, { passive: true });
}
function initFeel() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('button, .pill-btn, .coupon-card') && navigator.vibrate) navigator.vibrate(6);
  }, { passive: true });
  addSwipe($('.verse-card'), shareDaily, speakVerse);
  addSwipe($('#hope-humor'), () => { noteOffset = (noteOffset + 1) % 31; loadDaily(); }, shareDaily);
  addSwipe($('.lang-toggle'), () => setLang('es'), () => setLang('en'));
  const extra = $('.today-extra');
  if (extra && !$('#swipe-hint')) {
    const hint = document.createElement('div');
    hint.id = 'swipe-hint'; hint.className = 'swipe-hint';
    hint.setAttribute('data-i18n', 'swipeHint');
    hint.textContent = STRINGS[LANG].swipeHint;
    extra.after(hint);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initSubscribe();
  initFeel();
  initMood();
  initPersonalNote();
  loadDaily();
  const on = (id, fn) => { const el = $(id); if (el) el.onclick = fn; };
  on('#today-share-btn', shareDaily);
  on('#share-app-btn', shareDaily);
  on('#today-listen-btn', speakVerse);
  on('#greek-listen-btn', speakGreek);
  on('#lang-en', () => setLang('en'));
  on('#lang-es', () => setLang('es'));
  applyLang();
  on('#today-card-btn', shareCard);
  on('#hope-another-btn', () => { noteOffset = (noteOffset + 1) % 31; loadDaily(); });
  on('#hope-share-btn', shareDaily);
  on('#morning-btn', async () => {
    if (!daily) return;
    const text = `“${verseText()}” — ${verseRef()}`;
    if (!('Notification' in window)) { showToast('Open THRONED each morning — same verse for everybody'); return; }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      new Notification('THRONED — good morning', { body: text });
      showToast('Morning verse on — same verse for everybody');
    } else showToast('Notifications off — open the app each morning');
  });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then((reg) => reg.update()).catch(() => {});
  }
  initInstallPrompt();
});

// PWA install: capture the browser prompt, offer one clear install button.
// iPhone has no prompt event, so the on-page note covers Add to Home Screen.
let deferredInstallPrompt = null;
function initInstallPrompt() {
  const btn = $('#install-app-btn');
  if (!btn) return;
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  if (standalone) { btn.hidden = true; return; }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    btn.hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    btn.hidden = true;
    showToast('THRONED installed — see you in the morning');
  });
  btn.onclick = async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try { await deferredInstallPrompt.userChoice; } catch (e) { /* dismissed */ }
    deferredInstallPrompt = null;
    btn.hidden = true;
  };
}
