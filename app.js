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

// ---------- Today view ----------

function renderToday() {
  const v = todayVerse();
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

function openDetail(v) {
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

  $('#detail-overlay').addEventListener('click', (e) => {
    if (e.target === $('#detail-overlay')) closeDetail();
  });
  $('#sheet-close').addEventListener('click', closeDetail);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
