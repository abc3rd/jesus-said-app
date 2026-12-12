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

function renderVerseText(text) {
  return `<span class="dropcap">${escapeHtml(text.charAt(0))}</span>${escapeHtml(text.slice(1))}`;
}

function shareText() {
  if (!daily) return '';
  return `“${daily.verse.text}” — ${daily.verse.ref}\n\nHope and Humor — Dethroning the Crap\n${daily.hopeAndHumor.note.fact} ${daily.hopeAndHumor.note.punchline}`;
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
  if (!('speechSynthesis' in window)) { showToast('Audio not supported here'); return; }
  if (speechSynthesis.speaking) { speechSynthesis.cancel(); showToast('Stopped'); return; }
  const u = new SpeechSynthesisUtterance(`${daily.verse.text} ${daily.verse.ref}`);
  u.rate = 0.92;
  speechSynthesis.speak(u);
  showToast('Reading aloud — tap again to stop');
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
  const words = (`“${v.text}”`).split(' ');
  let line = ''; let y = 300;
  for (const w of words) {
    if (x.measureText(line + w).width > 860) { x.fillText(line.trim(), 540, y); y += 64; line = ''; }
    line += `${w} `;
    if (y > 760) break;
  }
  if (y <= 760) x.fillText(line.trim(), 540, y);
  x.fillStyle = '#55483A'; x.font = '600 34px Arial'; x.fillText(v.ref, 540, 850);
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
  const date = new Date(`${payload.date}T12:00:00`);
  $('#today-date').textContent = date.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });
  $('#today-text').innerHTML = renderVerseText(payload.verse.text);
  $('#today-ref').textContent = payload.verse.ref;
  $('#cross-ref-list').innerHTML = payload.crossReferences.map((r) =>
    `<div>• <a href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(r)}&amp;version=KJV" target="_blank" rel="noopener">${escapeHtml(r)}</a></div>`
  ).join('');
  $('#reflection-text').textContent = payload.idea;
  $('#reflection-ritual').textContent = `Today’s practice: ${payload.practice}`;
  $('#schedule-title').textContent = `${payload.schedule.month} · Step ${payload.schedule.step} — ${payload.schedule.theme}`;
  $('#schedule-copy').textContent = payload.schedule.pattern;
  $('#group-conscience').textContent = `Group conscience: ${payload.schedule.groupConscience}`;
  $('#reading-plan').innerHTML = `<strong>${escapeHtml(payload.readingPlan.today)}</strong> — ${escapeHtml(payload.readingPlan.focus)}. ${escapeHtml(payload.readingPlan.note)}`;
  $('#meditation-title').textContent = payload.morningMeditation.title;
  $('#meditation-copy').textContent = payload.morningMeditation.suggestion;
  $('#share-urgency').textContent = `${payload.share.urgency} ${payload.share.feelGood}`;
  $('#manifesto-title').textContent = payload.manifesto.title;
  $('#manifesto-subtitle').textContent = payload.manifesto.subtitle;
  $('#manifesto-lines').innerHTML = payload.manifesto.lines.map((line) => `<p>${escapeHtml(line)}</p>`).join('');
  $('#affirmation').textContent = `✨ ${payload.affirmation}`;
  $('#hope-fact').textContent = payload.hopeAndHumor.note.fact;
  $('#hope-punch').textContent = payload.hopeAndHumor.note.punchline;
  $('#hope-joke').textContent = payload.hopeAndHumor.joke;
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
  if (el) el.textContent = MOOD_RESPONSES[mood] || '';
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

document.addEventListener('DOMContentLoaded', () => {
  initMood();
  initPersonalNote();
  loadDaily();
  const on = (id, fn) => { const el = $(id); if (el) el.onclick = fn; };
  on('#today-share-btn', shareDaily);
  on('#share-app-btn', shareDaily);
  on('#today-listen-btn', speakVerse);
  on('#today-card-btn', shareCard);
  on('#hope-another-btn', () => { noteOffset = (noteOffset + 1) % 31; loadDaily(); });
  on('#hope-share-btn', shareDaily);
  on('#morning-btn', async () => {
    if (!daily) return;
    const text = `“${daily.verse.text}” — ${daily.verse.ref}`;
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
