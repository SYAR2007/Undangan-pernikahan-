/* Data utama berada di config.js supaya mudah diedit tanpa menyentuh kode. */
const WEDDING = window.WEDDING_CONFIG || {};
const SUPABASE = WEDDING.supabase || { url: '', anonKey: '' };

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const cover = $('#cover');
const invitation = $('#invitation');
const music = $('#backgroundMusic');
const toast = $('#toast');
let toastTimer;
let isOpening = false;

function formatWeddingDate(dateString, options = {}) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    ...options
  }).format(date);
}

function setCoupleTitle(element, groom, bride) {
  if (!element) return;
  element.replaceChildren(
    document.createTextNode(`${groom} `),
    Object.assign(document.createElement('span'), { textContent: '&' }),
    document.createTextNode(` ${bride}`)
  );
}

function applyWeddingConfig() {
  const fullTitle = `Undangan ${WEDDING.eventName || 'Pernikahan'} | ${WEDDING.displayNames || ''}`;
  document.title = fullTitle;
  const ogTitle = $('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', fullTitle);

  const groom = WEDDING.groom || 'Nama Mempelai Pria';
  const bride = WEDDING.bride || 'Nama Mempelai Wanita';
  const displayNames = WEDDING.displayNames || `${groom} & ${bride}`;
  const initials = `${groom.trim().charAt(0)}&${bride.trim().charAt(0)}`;
  const date = new Date(WEDDING.date);
  const dateLabel = formatWeddingDate(WEDDING.date).toLocaleUpperCase('id-ID');
  const shortDate = Number.isNaN(date.getTime()) ? '' : `${String(date.getDate()).padStart(2, '0')} · ${String(date.getMonth() + 1).padStart(2, '0')} · ${date.getFullYear()}`;

  $('.cover-monogram').innerHTML = `${initials.charAt(0)} <span>&</span> ${initials.charAt(2)}`;
  $('.envelope-card strong').textContent = displayNames;
  $('.envelope-card em').textContent = shortDate;
  $('.wax-seal').innerHTML = `${initials.charAt(0)}<span>&</span>${initials.charAt(2)}`;
  const shortParts = displayNames.split('&');
  setCoupleTitle($('.couple-title'), shortParts[0].trim(), shortParts.slice(1).join('&').trim() || bride);
  $('.date-line').textContent = dateLabel;
  const personCards = $$('.person-card');
  if (personCards[0]) $('h3', personCards[0]).textContent = groom;
  if (personCards[1]) $('h3', personCards[1]).textContent = bride;
  const parentValues = [WEDDING.groomParents || '', WEDDING.brideParents || ''];
  const socialValues = [WEDDING.groomSocial || '', WEDDING.brideSocial || ''];
  personCards.forEach((card, index) => {
    const parentLine = $('.parent-name', card);
    if (parentLine) {
      parentLine.textContent = parentValues[index];
      parentLine.hidden = !parentValues[index];
      const parentIntro = parentLine.previousElementSibling;
      if (parentIntro) parentIntro.hidden = !parentValues[index];
    }
    const social = $('.social-handle', card);
    if (social) {
      social.textContent = socialValues[index];
      social.hidden = !socialValues[index];
    }
  });

  const monogram = `${initials.charAt(0)} <span>&</span> ${initials.charAt(2)}`;
  $('.closing-monogram').innerHTML = monogram;
  $('.closing-names').textContent = displayNames;
  $('#albumCoverDesign small').textContent = displayNames;

  const eventCard = $('.event-card');
  if (eventCard) {
    $('h3', eventCard).textContent = WEDDING.eventName || 'Acara';
    $('.event-date', eventCard).textContent = dateLabel;
    $('.event-time', eventCard).textContent = WEDDING.timeLabel || 'Waktu menyusul';
    $('.event-place', eventCard).textContent = WEDDING.venueName || 'Lokasi acara';
    $('.event-address', eventCard).textContent = WEDDING.address || 'Alamat menyusul';
    const mapLink = $('a', eventCard);
    if (mapLink) mapLink.href = WEDDING.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(WEDDING.address || '')}`;
  }

  const dressCodeBlock = $('#dresscodeBlock');
  if (dressCodeBlock) {
    if (WEDDING.dressCode) $('.tiny-note', dressCodeBlock).textContent = WEDDING.dressCode;
    else dressCodeBlock.hidden = true;
  }
  const streamingBlock = $('.streaming-block');
  if (streamingBlock) {
    if (WEDDING.liveStreamingUrl) $('a', streamingBlock).href = WEDDING.liveStreamingUrl;
    else streamingBlock.hidden = true;
  }
  const informationSection = $('.information-section');
  if (informationSection && !informationSection.querySelector('.info-block:not([hidden])')) informationSection.hidden = true;

  const gift = $('#gift');
  const bankCards = $$('.bank-card');
  const bankValues = [WEDDING.bank1 || {}, WEDDING.bank2 || {}];
  bankCards.forEach((card, index) => {
    const bank = bankValues[index] || {};
    const number = String(bank.number || '').trim();
    card.hidden = !number;
    if (number) {
      $('.bank-top strong', card).textContent = bank.label || 'BANK';
      $('.account-number', card).textContent = number;
      $('.account-name', card).textContent = bank.accountName ? `a.n. ${bank.accountName}` : '';
      $('.copy-btn', card).dataset.copy = number;
    }
  });
  if (gift && !bankCards.some(card => !card.hidden)) {
    const giftNav = $('#quickMenu a[href="#gift"]');
    if (giftNav) giftNav.hidden = true;
    gift.hidden = true;
  }

  const audioSource = $('#backgroundMusicSource');
  if (audioSource && WEDDING.musicFile) {
    audioSource.src = WEDDING.musicFile;
    music.load();
  } else if (!WEDDING.musicFile) {
    $('#musicToggle').hidden = true;
  }
}
applyWeddingConfig();

// Foto album dibaca dari config.js agar mudah diganti.
const albumPhotos = Array.isArray(WEDDING.photos) ? WEDDING.photos : [];
let photoIndex = 0;
let pageIsTurning = false;

// Personalisasi nama tamu dari tautan: ?to=Nama%20Tamu
const params = new URLSearchParams(window.location.search);
const guest = (params.get('to') || '').replace(/[<>]/g, '').trim().slice(0, 70);
if (guest) {
  $('#guestName').textContent = guest;
  $('#guestGreeting').textContent = `Kepada Yth. ${guest}, kami menantikan kehadiran Anda`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function announce(message) {
  const region = $('#announcement');
  if (region) region.textContent = message;
}

function createPetals() {
  const layer = $('#petalLayer');
  if (!layer || layer.childElementCount) return;
  const symbols = ['✿', '❀', '✾', '·'];
  for (let i = 0; i < 15; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'falling-petal';
    petal.textContent = symbols[i % symbols.length];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDelay = `${Math.random() * 1.8}s`;
    petal.style.animationDuration = `${5 + Math.random() * 4}s`;
    petal.style.setProperty('--petal-drift', `${-55 + Math.random() * 110}px`);
    layer.append(petal);
  }
  setTimeout(() => { layer.replaceChildren(); }, 10500);
}

// Buka amplop: flap terangkat, surat keluar, lalu cover menghilang.
$('#openInvitation').addEventListener('click', () => {
  if (isOpening) return;
  isOpening = true;
  $('#openInvitation').disabled = true;
  cover.classList.add('opening');
  createPetals();

  // Browser hanya mengizinkan autoplay setelah interaksi pengguna.
  music.play().then(() => {
    $('#musicIcon').textContent = '♫';
    $('#musicToggle').classList.add('is-playing');
  }).catch(() => {
    $('#musicIcon').textContent = '♪';
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(() => {
    cover.classList.add('hidden');
    invitation.classList.add('visible');
    invitation.setAttribute('aria-hidden', 'false');
    document.body.classList.remove('locked');
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    announce('Undangan telah dibuka. Selamat membaca.');
  }, reduceMotion ? 100 : 1450);
});

// Kontrol musik
$('#musicToggle').addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      $('#musicIcon').textContent = '♫';
      $('#musicToggle').classList.add('is-playing');
      showToast('Musik diputar');
    } catch (error) {
      showToast('File musik belum tersedia. Periksa musicFile di config.js dan folder assets.');
    }
  } else {
    music.pause();
    $('#musicIcon').textContent = '♪';
    $('#musicToggle').classList.remove('is-playing');
    showToast('Musik dijeda');
  }
});

music.addEventListener('error', () => {
  showToast('Musik tidak dapat dimuat. Periksa file di folder assets.');
});

music.addEventListener('ended', () => {
  $('#musicIcon').textContent = '♪';
  $('#musicToggle').classList.remove('is-playing');
});

// Menu navigasi
const quickMenu = $('#quickMenu');
$('#menuToggle').addEventListener('click', () => {
  const open = quickMenu.classList.toggle('open');
  $('#menuToggle').setAttribute('aria-expanded', String(open));
});
$$('#quickMenu a').forEach(link => link.addEventListener('click', () => {
  quickMenu.classList.remove('open');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
}));
document.addEventListener('click', event => {
  if (!quickMenu.contains(event.target) && !$('#menuToggle').contains(event.target)) {
    quickMenu.classList.remove('open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  }
});

// Efek elemen masuk ketika discroll
const revealTargets = $$('.section, .person-card, .event-card, .story-item, .timeline-item, .bank-card');
revealTargets.forEach(element => element.classList.add('reveal-on-scroll'));
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('revealed'));
}

// Countdown menuju waktu akad
const targetDate = new Date(WEDDING.date).getTime();
function updateCountdown() {
  let distance = targetDate - Date.now();
  if (!Number.isFinite(distance) || distance < 0) distance = 0;
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);
  $('#days').textContent = String(days).padStart(3, '0');
  $('#hours').textContent = String(hours).padStart(2, '0');
  $('#minutes').textContent = String(minutes).padStart(2, '0');
  $('#seconds').textContent = String(seconds).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Kalender otomatis sesuai tanggal di konfigurasi
function renderCalendar(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return;
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();
  const calendar = $('#calendarDates');
  calendar.replaceChildren();
  for (let i = 0; i < firstDay; i += 1) calendar.append(document.createElement('span'));
  for (let number = 1; number <= lastDate; number += 1) {
    const cell = document.createElement('span');
    cell.textContent = number;
    if (number === day) {
      cell.className = 'special-date';
      cell.setAttribute('aria-label', `Tanggal acara ${number}`);
    }
    calendar.append(cell);
  }
  $('.calendar-heading span').textContent = date.toLocaleDateString('id-ID', { month: 'long' }).toUpperCase();
  $('.calendar-heading strong').textContent = year;
}
renderCalendar(WEDDING.date);

// Unduh file kalender .ics agar acara bisa disimpan ke Google/Apple Calendar
function icsDate(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}
$('#addCalendar').addEventListener('click', () => {
  const start = new Date(WEDDING.date);
  if (Number.isNaN(start.getTime())) return showToast('Tanggal acara belum valid');
  const durationHours = Number(WEDDING.calendarDurationHours) > 0 ? Number(WEDDING.calendarDurationHours) : 4;
  const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);
  const stamp = icsDate(new Date());
  const description = `Undangan ${WEDDING.eventName || 'pernikahan'} ${WEDDING.displayNames}. ${WEDDING.address || ''}`;
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Undangan Vintage//ID',
    'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', `UID:${Date.now()}@undangan-vintage`,
    `DTSTAMP:${stamp}`, `DTSTART:${icsDate(start)}`, `DTEND:${icsDate(end)}`,
    `SUMMARY:${WEDDING.displayNames} - ${WEDDING.eventName || 'Acara'}`,
    `DESCRIPTION:${description.replace(/[,;\\]/g, '\\$&')}`,
    `URL:${window.location.href.split('?')[0]}`, 'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'undangan-pernikahan.ics';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  showToast('File kalender berhasil dibuat');
});

// Koneksi REST Supabase opsional. Tetap berfungsi tanpa konfigurasi.
function supabaseReady() {
  return /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(SUPABASE.url.trim()) && SUPABASE.anonKey.trim().length > 20;
}
function supabaseEndpoint(table) {
  return `${SUPABASE.url.replace(/\/$/, '')}/rest/v1/${table}`;
}
function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE.anonKey,
    Authorization: `Bearer ${SUPABASE.anonKey}`,
    'Content-Type': 'application/json',
    ...extra
  };
}
async function sendToSupabase(table, data, extraHeaders = {}) {
  const response = await fetch(supabaseEndpoint(table), {
    method: 'POST',
    headers: supabaseHeaders({ Prefer: 'return=minimal', ...extraHeaders }),
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Supabase ${response.status}: ${detail.slice(0, 180)}`);
  }
}
async function loadOnlineWishes() {
  if (!supabaseReady()) return null;
  const url = `${supabaseEndpoint('wedding_wishes')}?select=name,wish,created_at&order=created_at.desc&limit=20`;
  const response = await fetch(url, { headers: supabaseHeaders() });
  if (!response.ok) throw new Error(`Gagal memuat ucapan (${response.status})`);
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}
let onlineWishes = null;
async function refreshOnlineWishes() {
  if (!supabaseReady()) return;
  try {
    onlineWishes = await loadOnlineWishes();
    renderWishes();
  } catch (error) {
    onlineWishes = null;
    showToast('Ucapan online belum dapat dimuat. Periksa konfigurasi Supabase.');
  }
}

// RSVP dikirim ke WhatsApp. Jika Supabase diatur, salinan RSVP dan ucapan
// juga disimpan online agar dapat dikumpulkan di satu dashboard.
$('#rsvpForm').addEventListener('submit', async event => {
  event.preventDefault();
  const name = $('#rsvpName').value.trim();
  const attendance = $('#attendance').value;
  const count = $('#guestCount').value;
  const wish = $('#wishText').value.trim();
  if (!name || !attendance) return showToast('Lengkapi nama dan konfirmasi kehadiran');
  if (!/^62\d{8,14}$/.test(WEDDING.whatsapp)) {
    return showToast('Nomor WhatsApp RSVP belum diisi di config.js');
  }
  const submitButton = $('#rsvpForm button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Menyiapkan konfirmasi…';
  let onlineSaved = false;
  try {
    if (supabaseReady()) {
      await sendToSupabase('wedding_rsvps', [{ name, attendance, guest_count: count, wish: wish || null }]);
      if (wish) await sendToSupabase('wedding_wishes', [{ name, wish }]);
      onlineSaved = true;
      await refreshOnlineWishes();
    } else if (wish) {
      saveWish(name, wish);
    }
  } catch (error) {
    console.error(error);
    showToast('Database belum terhubung; konfirmasi tetap dibuka di WhatsApp');
    if (wish) saveWish(name, wish);
  }
  const message = [
    `Assalamu'alaikum, saya ingin mengonfirmasi undangan ${WEDDING.eventName || 'pernikahan'} ${WEDDING.displayNames}.`,
    '', `Nama: ${name}`, `Kehadiran: ${attendance}`, `Jumlah tamu: ${count}`,
    `Ucapan: ${wish || '-'}`, '', 'Terima kasih.'
  ].join('\n');
  const whatsappUrl = `https://wa.me/${WEDDING.whatsapp}?text=${encodeURIComponent(message)}`;
  const newWindow = window.open(whatsappUrl, '_blank');
  if (newWindow) newWindow.opener = null;
  else window.location.href = whatsappUrl;
  showToast(onlineSaved ? 'RSVP dan ucapan tersimpan online' : 'Konfirmasi disiapkan melalui WhatsApp');
  submitButton.disabled = false;
  submitButton.textContent = 'Kirim Konfirmasi via WhatsApp';
});

// Ucapan lokal. Data ini hanya tersimpan di browser pengunjung tersebut.
function readWishes() {
  try {
    const value = JSON.parse(localStorage.getItem('wedding-wishes') || '[]');
    return Array.isArray(value) ? value.filter(item => item && typeof item.name === 'string' && typeof item.wish === 'string') : [];
  } catch (error) {
    return [];
  }
}
function saveWish(name, wish) {
  const items = readWishes();
  items.unshift({ name: name.slice(0, 70), wish: wish.slice(0, 500), time: Date.now() });
  try { localStorage.setItem('wedding-wishes', JSON.stringify(items.slice(0, 20))); } catch (error) { /* Penyimpanan lokal dapat dinonaktifkan browser. */ }
  renderWishes();
}
function renderWishes() {
  const list = $('#wishesList');
  const items = onlineWishes !== null ? onlineWishes : readWishes();
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-wish';
    empty.textContent = 'Jadilah bagian dari kebahagiaan kami dengan meninggalkan doa terbaik.';
    list.append(empty);
    return;
  }
  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'wish-card';
    const name = document.createElement('strong');
    name.textContent = item.name;
    const text = document.createElement('p');
    text.textContent = item.wish;
    card.append(name, text);
    list.append(card);
  });
}
renderWishes();
refreshOnlineWishes();

// Salin nomor rekening
async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return true;
  }
  const input = document.createElement('textarea');
  input.value = value;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.append(input);
  input.select();
  const copied = document.execCommand('copy');
  input.remove();
  return copied;
}
$$('.copy-btn').forEach(button => button.addEventListener('click', async () => {
  const value = button.dataset.copy;
  try {
    const copied = await copyText(value);
    showToast(copied ? 'Nomor rekening berhasil disalin' : `Nomor rekening: ${value}`);
  } catch (error) {
    showToast(`Nomor rekening: ${value}`);
  }
}));

// Flipbook foto dengan animasi halaman 3D
function renderAlbum() {
  const current = albumPhotos[photoIndex];
  $('#albumImage').src = current.src;
  $('#albumImage').alt = current.alt;
  $('#pageNumber').textContent = `${String(photoIndex + 1).padStart(2, '0')} / ${String(albumPhotos.length).padStart(2, '0')}`;
  const leftPage = $('#albumLeftPage');
  if (photoIndex === 0) {
    leftPage.classList.remove('has-photo');
    $('#albumLeftImage').removeAttribute('src');
    $('#albumCoverDesign').hidden = false;
  } else {
    leftPage.classList.add('has-photo');
    $('#albumLeftImage').src = albumPhotos[photoIndex - 1].src;
    $('#albumLeftImage').alt = albumPhotos[photoIndex - 1].alt;
    $('#albumCoverDesign').hidden = true;
  }
}
function turnPage(direction) {
  if (pageIsTurning) return;
  const nextIndex = (photoIndex + direction + albumPhotos.length) % albumPhotos.length;
  if (nextIndex === photoIndex) return;
  pageIsTurning = true;
  const book = $('#albumBook');
  const turn = $('#pageTurn');
  const front = $('#pageTurnFront');
  const back = $('#pageTurnBack');
  const isNext = direction > 0;
  const leftPage = $('#albumLeftPage');

  front.src = isNext ? albumPhotos[photoIndex].src : albumPhotos[nextIndex].src;
  back.src = isNext ? albumPhotos[nextIndex].src : albumPhotos[photoIndex].src;
  turn.className = `page-turn ${isNext ? 'turn-next' : 'turn-previous'}`;
  turn.setAttribute('aria-hidden', 'false');
  // Paksa browser menerapkan posisi awal sebelum menjalankan transisi.
  void turn.offsetWidth;
  turn.classList.add('is-turning');
  book.classList.add('is-turning');

  setTimeout(() => {
    photoIndex = nextIndex;
    renderAlbum();
    turn.className = 'page-turn';
    turn.setAttribute('aria-hidden', 'true');
    book.classList.remove('is-turning');
    pageIsTurning = false;
  }, 760);
}
renderAlbum();
$('#prevPhoto').addEventListener('click', () => turnPage(-1));
$('#nextPhoto').addEventListener('click', () => turnPage(1));
$('#albumBook').addEventListener('click', event => {
  if (!event.target.closest('button')) turnPage(1);
});
let touchStartX = null;
$('#albumBook').addEventListener('touchstart', event => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
$('#albumBook').addEventListener('touchend', event => {
  if (touchStartX === null) return;
  const delta = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) > 35) turnPage(delta < 0 ? 1 : -1);
  touchStartX = null;
}, { passive: true });

// Lightbox galeri
const lightbox = $('#lightbox');
$$('.gallery-grid img').forEach(image => {
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  image.setAttribute('aria-label', `Perbesar ${image.alt}`);
  const openImage = () => {
    $('#lightboxImage').src = image.src;
    $('#lightboxImage').alt = image.alt;
    lightbox.classList.add('show');
    document.body.classList.add('lightbox-open');
    $('#closeLightbox').focus();
  };
  image.addEventListener('click', openImage);
  image.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openImage(); }
  });
});
function closeLightbox() {
  lightbox.classList.remove('show');
  document.body.classList.remove('lightbox-open');
}
$('#closeLightbox').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLightbox();
    quickMenu.classList.remove('open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  }
});
