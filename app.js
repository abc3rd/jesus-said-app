// ---------- Utilities ----------

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

const BOOK_ORDER = ['Matthew', 'Mark', 'Luke', 'John', 'Acts', '1 Corinthians', '2 Corinthians', 'Revelation'];

function dayOfYear(d) {
  const start = new Date(d.getFullYear(), 0, 0);
  const diff = d - start;
  return Math.floor(diff / 86400000);
}

function todayVerse() {
  const idx = dayOfYear(new Date()) % VERSES.length;
  return VERSES[idx];
}

function fmtDate() {
  return new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
}

// ---------- Favorites (localStorage) ----------

const FAV_KEY = 'jesus-said-favorites';

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
  } catch { return []; }
}
function setFavorites(arr) {
  localStorage.setItem(FAV_KEY, JSON.stringify(arr));
}
function isFavorite(ref) {
  return getFavorites().includes(ref);
}
function toggleFavorite(ref) {
  const favs = getFavorites();
  const i = favs.indexOf(ref);
  if (i === -1) { favs.push(ref); } else { favs.splice(i, 1); }
  setFavorites(favs);
  return favs.includes(ref);
}

// ---------- Toast ----------

let toastTimer;
function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

// ---------- Share ----------

const TOPICS=[['Love','love'],['Faith','faith'],['Peace','peace'],['Pray','pray'],['Forgive','forgive'],['Fear not','fear not'],['Light','light'],['Life','life'],['Kingdom','kingdom'],['Blessed','blessed']];
let currentVerse=null, sheetVerse=null;
function speakVerse(v){ if(!('speechSynthesis' in window)){showToast('Audio not supported here');return;} if(speechSynthesis.speaking){speechSynthesis.cancel();showToast('Stopped');return;} const u=new SpeechSynthesisUtterance(v.text+' '+v.ref); u.rate=0.92; speechSynthesis.speak(u); showToast('Reading aloud — tap again to stop'); }
async function shareCard(v){
  const c=document.createElement('canvas'); c.width=1080; c.height=1080; const x=c.getContext('2d');
  x.fillStyle='#ECE1C6'; x.fillRect(0,0,1080,1080); x.strokeStyle='#A9803F'; x.lineWidth=4; x.strokeRect(48,48,984,984);
  x.fillStyle='#6B1B17'; x.textAlign='center'; x.font='italic 700 64px Georgia'; x.fillText('Jesus Said…',540,150);
  x.fillStyle='#9E2B25'; x.font='500 46px Georgia';
  const words=('“'+v.text+'”').split(' '); let line='',y=300;
  for(const w of words){ if(x.measureText(line+w).width>860){x.fillText(line.trim(),540,y); y+=64; line='';} line+=w+' '; if(y>820) break; }
  if(y<=820) x.fillText(line.trim(),540,y);
  x.fillStyle='#55483A'; x.font='600 34px Arial'; x.fillText(v.ref,540,920);
  x.font='28px Arial'; x.fillText('jesus-said-app.omegaui.com — free',540,975);
  c.toBlob(async b=>{ const f=new File([b],'jesus-said.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){ try{await navigator.share({files:[f],text:'“'+v.text+'” — '+v.ref});}catch(e){} }
    else { const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='jesus-said.png'; a.click(); showToast('Card saved — send it to one person'); }
  });
}
function shareVerse(v) {
  const text = `"${v.text}" \u2014 ${v.ref}`;
  if (navigator.share) {
    navigator.share({ text }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard'));
  } else {
    showToast(text);
  }
}


// ---------- Cross-reference + reflection (paraphrased, no AA text quoted) ----------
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

// Daily calendar: topic rotates each day (Daily Reflections pattern), verse drawn from that topic so verse + reflection fit.
function dailyTopicVerse(){
  const day=dayOfYear(new Date());
  const entry=REFLECTIONS[day % REFLECTIONS.length];
  const pool=VERSES.filter(v=>entry[0].test(v.text));
  if(!pool.length) return todayVerse();
  return pool[Math.floor(day/REFLECTIONS.length) % pool.length];
}
function renderCrossRef(v){
  const hit=REFLECTIONS.find(r=>r[0].test(v.text))||null;
  const refs=hit?hit[1]:DEFAULT_REFLECTION[0];
  const idea=hit?hit[2]:DEFAULT_REFLECTION[1];
  const ritual=hit?hit[3]:DEFAULT_REFLECTION[2];
  const list=$('#cross-ref-list'); if(!list) return;
  list.innerHTML=refs.map(r=>'<div>• <a href="https://www.biblegateway.com/passage/?search='+encodeURIComponent(r)+'&version=KJV" target="_blank" rel="noopener">'+r+'</a></div>').join('');
  $('#reflection-text').textContent=idea;
  $('#reflection-ritual').textContent='Today’s practice: '+ritual;
}

// ---------- Today view ----------

function renderToday(override) {
  const v = override || dailyTopicVerse(); currentVerse=v;
  $('#today-date').textContent = fmtDate();
  $('#today-text').innerHTML = renderVerseText(v.text);
  $('#today-ref').textContent = v.ref;
  const favBtn = $('#today-fav-btn');
  favBtn.classList.toggle('active', isFavorite(v.ref));
  favBtn.onclick = () => {
    const nowFav = toggleFavorite(v.ref);
    favBtn.classList.toggle('active', nowFav);
    showToast(nowFav ? 'Added to favorites' : 'Removed from favorites');
    if ($('#favorites-view').classList.contains('active')) renderFavorites();
  };
  $('#today-share-btn').onclick = () => shareVerse(v);
  $('#today-listen-btn').onclick = () => speakVerse(v);
  $('#today-card-btn').onclick = () => shareCard(v);
  renderCrossRef(v);
  $('#today-another-btn').onclick = () => renderToday(VERSES[Math.floor(Math.random()*VERSES.length)]);
}

function renderVerseText(text) {
  const first = text.charAt(0);
  const rest = escapeHtml(text.slice(1));
  return `<span class="dropcap">${escapeHtml(first)}</span>${rest}`;
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ---------- Library view ----------

let libraryOpenBooks = new Set([BOOK_ORDER[0]]);

function groupByBook(list) {
  const map = new Map();
  for (const v of list) {
    if (!map.has(v.book)) map.set(v.book, []);
    map.get(v.book).push(v);
  }
  return map;
}

function highlight(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const q = escapeHtml(query);
  const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
  return escaped.replace(re, '<mark>$1</mark>');
}

function renderLibrary() {
  const query = $('#search-input').value.trim().toLowerCase();
  let list = VERSES;
  if (query) {
    list = VERSES.filter(v =>
      v.text.toLowerCase().includes(query) ||
      v.ref.toLowerCase().includes(query)
    );
  }

  const countEl = $('#result-count');
  countEl.textContent = query
    ? `${list.length} verse${list.length === 1 ? '' : 's'} found`
    : `${VERSES.length} verses, red-letter collection`;

  const container = $('#library-list');
  container.innerHTML = '';

  if (list.length === 0) {
    container.innerHTML = `<div class="empty-state"><span class="glyph">&mdash;</span>No verses found. Try another word.</div>`;
    return;
  }

  const grouped = groupByBook(list);
  const booksToShow = BOOK_ORDER.filter(b => grouped.has(b));

  // if searching, auto-open all groups with results
  if (query) {
    booksToShow.forEach(b => libraryOpenBooks.add(b));
  }

  for (const book of booksToShow) {
    const verses = grouped.get(book);
    const isOpen = libraryOpenBooks.has(book);
    const group = document.createElement('div');
    group.className = 'book-group' + (isOpen ? ' open' : '');
    group.innerHTML = `
      <div class="book-header" data-book="${book}">
        <svg class="chev" viewBox="0 0 24 24" fill="none" width="16" height="16"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h3>${book}</h3>
        <span class="count">${verses.length}</span>
      </div>
      <div class="verse-list"></div>
    `;
    const listEl = group.querySelector('.verse-list');
    verses.forEach(v => {
      const row = document.createElement('div');
      row.className = 'verse-row';
      row.dataset.ref = v.ref;
      row.innerHTML = `
        <div class="ref-tag">${v.ref}</div>
        <div class="snippet">${highlight(v.text, query)}</div>
      `;
      row.addEventListener('click', () => openDetail(v));
      listEl.appendChild(row);
    });
    group.querySelector('.book-header').addEventListener('click', () => {
      group.classList.toggle('open');
      if (group.classList.contains('open')) libraryOpenBooks.add(book);
      else libraryOpenBooks.delete(book);
    });
    container.appendChild(group);
  }
}

// ---------- Favorites view ----------

function renderFavorites() {
  const favs = getFavorites();
  const container = $('#favorites-list');
  container.innerHTML = '';

  if (favs.length === 0) {
    container.innerHTML = `<div class="empty-state"><span class="glyph">&hearts;</span>No favorites yet.<br>Tap the heart on a verse to save it here.</div>`;
    return;
  }

  const list = VERSES.filter(v => favs.includes(v.ref));
  const grouped = groupByBook(list);
  const booksToShow = BOOK_ORDER.filter(b => grouped.has(b));

  const group = document.createElement('div');
  group.className = 'book-group open';
  const listEl = document.createElement('div');
  listEl.className = 'verse-list';
  for (const book of booksToShow) {
    grouped.get(book).forEach(v => {
      const row = document.createElement('div');
      row.className = 'verse-row';
      row.innerHTML = `
        <div class="ref-tag">${v.ref}</div>
        <div class="snippet">${escapeHtml(v.text)}</div>
      `;
      row.addEventListener('click', () => openDetail(v));
      listEl.appendChild(row);
    });
  }
  group.appendChild(listEl);
  container.appendChild(group);
}

// ---------- Detail sheet ----------

function openDetail(v) { sheetVerse=v;
  $('#sheet-text').innerHTML = renderVerseText(v.text);
  $('#sheet-ref').textContent = v.ref;
  const favBtn = $('#sheet-fav-btn');
  favBtn.classList.toggle('active', isFavorite(v.ref));
  favBtn.onclick = () => {
    const nowFav = toggleFavorite(v.ref);
    favBtn.classList.toggle('active', nowFav);
    showToast(nowFav ? 'Added to favorites' : 'Removed from favorites');
    if ($('#library-view').classList.contains('active')) renderLibrary();
    if ($('#favorites-view').classList.contains('active')) renderFavorites();
  };
  $('#sheet-share-btn').onclick = () => shareVerse(v);
  $('#sheet-listen-btn').onclick = () => speakVerse(v);
  $('#sheet-card-btn').onclick = () => shareCard(v);
  $('#detail-overlay').classList.add('open');
}

function closeDetail() {
  $('#detail-overlay').classList.remove('open');
}

// ---------- Tab navigation ----------

function switchTab(name) {
  $$('.view').forEach(v => v.classList.remove('active'));
  $(`#${name}-view`).classList.add('active');
  $$('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  if (name === 'library') renderLibrary();
  if (name === 'favorites') renderFavorites();
  window.scrollTo(0, 0);
}

// ---------- Init ----------

function init() {
  renderToday();

  $$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $('#search-input').addEventListener('input', () => renderLibrary());
  const topicsEl=$('#topics'); TOPICS.forEach(([label,q])=>{const b=document.createElement('button');b.className='topic-chip';b.textContent=label;b.onclick=()=>{$('#search-input').value=q;renderLibrary();};topicsEl.appendChild(b);});

  $('#detail-overlay').addEventListener('click', (e) => {
    if (e.target === $('#detail-overlay')) closeDetail();
  });
  $('#sheet-close').addEventListener('click', closeDetail);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
