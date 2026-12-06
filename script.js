/* =========================================================
   PENGATURAN UNDANGAN
   Ganti data contoh di bagian ini sebelum undangan dibagikan.
   ========================================================= */
const WEDDING = {
  groom: 'Dimas Raditya, S.T.',
  bride: 'Clarissa Anindya, S.E.',
  displayNames: 'Dimas & Anin',
  date: '2027-09-22T08:00:00+07:00',
  whatsapp: '6281234567890', // Format internasional tanpa tanda +
  mapsAkad: 'https://www.google.com/maps/search/?api=1&query=Masjid+Agung+Al-Barokah+Lampung',
  bank1: '1234567890',
  bank2: '9876543210'
};

// Opsional: isi URL project dan anon/public key Supabase agar RSVP & ucapan
// tersimpan terpusat. JANGAN PERNAH memakai service_role key di website publik.
const SUPABASE = {
  url: '',
  anonKey: ''
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const cover = $('#cover');
const invitation = $('#invitation');
const music = $('#backgroundMusic');
const toast = $('#toast');
let toastTimer;
let isOpening = false;

// Data foto contoh. Ganti URL dengan foto milik sendiri sebelum publikasi.
const albumPhotos = [
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85', alt: 'Momen pernikahan bernuansa hangat' },
  { src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=85', alt: 'Dekorasi pernikahan dengan bunga' },
  { src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85', alt: 'Detail momen pernikahan' },
  { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85', alt: 'Pasangan di hari istimewa' },
  { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85', alt: 'Suasana perayaan pernikahan' },
  { src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85', alt: 'Potret pasangan pengantin' }
];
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
      showToast('Tambahkan file assets/music.mp3 terlebih dahulu');
    }
  } else {
    music.pause();
    $('#musicIcon').textContent = '♪';
    $('#musicToggle').classList.remove('is-playing');
    showToast('Musik dijeda');
  }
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
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
  const stamp = icsDate(new Date());
  const description = `Undangan pernikahan ${WEDDING.displayNames}. Kami menantikan kehadiran Anda.`;
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Undangan Vintage//ID',
    'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', `UID:${Date.now()}@undangan-vintage`,
    `DTSTAMP:${stamp}`, `DTSTART:${icsDate(start)}`, `DTEND:${icsDate(end)}`,
    `SUMMARY:${WEDDING.displayNames} - Akad & Resepsi`,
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
    return showToast('Atur nomor WhatsApp RSVP di script.js terlebih dahulu');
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
    `Assalamu'alaikum, saya ingin mengonfirmasi undangan pernikahan ${WEDDING.displayNames}.`,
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
