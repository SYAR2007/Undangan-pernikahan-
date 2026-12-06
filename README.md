# Undangan Ngunduh Mantu — Dhani & Apni

Website undangan digital statis berbasis HTML, CSS, dan JavaScript murni. Tidak membutuhkan Node.js, npm, React, atau proses build. Project dapat diedit langsung dari Android/Termux dan diterbitkan melalui GitHub Pages.

## Data acara yang sudah diatur

- Mempelai pria: Muhamad Ramadhani
- Mempelai wanita: Siti Nur Apni Optapia
- Acara: Ngunduh Mantu
- Tanggal: Kamis, 31 Desember 2026
- Waktu: 09.00 WIB – Selesai
- Lokasi: Kediaman Mempelai Pria
- Alamat: Jl. Jendral Sudirman Gg. Dadali 5 No. 102, Cimahi Atas, Kel. Tanjung Aman (belakang Pemda)

## Fitur

- Sampul dan amplop 3D yang terbuka saat tombol undangan ditekan.
- Animasi kelopak bunga, transisi, dan elemen yang muncul ketika digulir.
- Nama tamu dari parameter URL `?to=Nama%20Tamu`.
- Countdown otomatis ke waktu acara.
- Kalender bulanan otomatis dan tombol unduh kalender `.ics`.
- Detail Ngunduh Mantu dan tombol lokasi Google Maps.
- Timeline acara yang disesuaikan untuk satu acara Ngunduh Mantu.
- RSVP dan ucapan yang disiapkan untuk dikirim melalui WhatsApp.
- Penyimpanan RSVP/ucapan terpusat via Supabase (opsional).
- Flipbook foto 3D, galeri foto, dan lightbox.
- Tombol play/pause musik latar; musik mulai setelah pengunjung menekan tombol Buka Undangan.
- Wedding gift/rekening, dresscode, dan live streaming otomatis disembunyikan sampai datanya diisi.
- Tampilan responsif untuk HP dan desktop serta dukungan reduced motion.

## File yang paling penting untuk diedit

### 1. `config.js` — data utama

Ini file yang paling sering perlu kamu edit. Buka `config.js`, lalu ubah nilai berikut:

```javascript
window.WEDDING_CONFIG = {
  groom: 'Muhamad Ramadhani',
  bride: 'Siti Nur Apni Optapia',
  displayNames: 'Dhani & Apni',
  eventName: 'Ngunduh Mantu',
  date: '2026-12-31T09:00:00+07:00',
  timeLabel: '09.00 WIB – Selesai',
  venueName: 'Kediaman Mempelai Pria',
  address: 'Alamat lengkap acara',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alamat',
  whatsapp: '628xxxxxxxxxx'
};
```

Nomor WhatsApp harus memakai format internasional tanpa tanda `+`, contoh bentuknya `62812...`. Nomor belum diisi pada versi ini karena belum diberikan.

`calendarDurationHours` adalah perkiraan lama acara yang dipakai hanya untuk file kalender `.ics`; ubah bila keluarga sudah menentukan durasi.

### 2. Foto

Foto utama, foto mempelai, dan enam foto galeri sementara menggunakan gambar contoh dari Unsplash. Sebelum undangan dibagikan ke tamu, ganti URL foto di `index.html` dan daftar `photos` di `config.js` dengan foto yang sudah mendapat izin dari pasangan.

Untuk memakai foto lokal, simpan misalnya ke `assets/pria.jpg`, `assets/wanita.jpg`, dan `assets/galeri-1.jpg`, lalu ubah `src` gambar menjadi path tersebut.

### 3. Musik

Folder `assets/music.mp3` sudah berisi audio yang dipisahkan dari video referensi yang kamu unggah. File itu dipasang sebagai musik latar dan dapat diputar/jeda melalui tombol musik. Putar musik hanya setelah pengunjung menekan **Buka Undangan** karena browser membatasi autoplay tanpa interaksi.

Pastikan kamu dan pasangan mempunyai izin untuk menggunakan audio tersebut pada undangan publik. Untuk menggantinya, timpa `assets/music.mp3` dengan MP3 yang boleh digunakan, atau ubah `musicFile` di `config.js` ke path file audio lain.

### 4. Teks, cerita, dan desain

- `index.html`: teks Love Story, doa, ucapan, timeline, label, dan struktur bagian undangan.
- `styles.css`: warna, font, ukuran, jarak, animasi, dan tata letak.
- `script.js`: fungsi interaktif. Sebaiknya tidak perlu diedit untuk perubahan data biasa.

### 5. WhatsApp, rekening, dresscode, live streaming

- Isi `whatsapp` di `config.js` agar tombol RSVP dapat membuka WhatsApp tujuan.
- Isi `bank1` dan/atau `bank2` jika ingin menampilkan rekening. Bagian Wedding Gift disembunyikan jika nomor belum ada.
- Isi `dressCode` jika ada aturan pakaian. Bagian dresscode disembunyikan jika kosong.
- Isi `liveStreamingUrl` jika ada tautan siaran langsung. Bagian live streaming disembunyikan jika kosong.
- Isi `groomParents` dan `brideParents` untuk menampilkan nama orang tua.

### 6. Supabase (opsional)

Untuk menyimpan RSVP/ucapan secara online:

1. Buat project Supabase.
2. Buka SQL Editor dan jalankan `supabase/schema.sql`.
3. Isi `supabase.url` dan `supabase.anonKey` di `config.js` dengan Project URL dan anon/publishable key.
4. Jangan pernah memasukkan `service_role` key ke file website publik.

Tanpa Supabase, RSVP masih dapat membuka WhatsApp. Ucapan hanya disimpan secara lokal di browser pengunjung, bukan dibagikan kepada semua orang.

## Menjalankan secara lokal di Termux

Masuk ke folder project, lalu jalankan:

```bash
pkg install python -y
python -m http.server 8080
```

Buka browser HP dan akses `http://127.0.0.1:8080`.

## Memperbarui website di GitHub Pages

Setelah kamu mengganti file project di folder repository Termux:

```bash
git status
git add .
git commit -m "Update undangan Dhani dan Apni"
git push
```

GitHub Pages akan memperbarui website pada alamat yang sama setelah proses deployment selesai.

## Tautan nama tamu

Format:

`https://syar2007.github.io/Undangan-pernikahan-/?to=Nama%20Tamu`

Contoh:

`https://syar2007.github.io/Undangan-pernikahan-/?to=Bapak%20Andi%20dan%20Keluarga`

## Checklist sebelum tautan disebarkan

- [ ] Pastikan ejaan nama kedua mempelai.
- [ ] Pastikan tanggal, jam, dan alamat.
- [ ] Isi nomor WhatsApp RSVP.
- [ ] Ganti semua foto contoh dengan foto yang disetujui pasangan.
- [ ] Pastikan penggunaan musik memiliki izin yang sesuai.
- [ ] Isi nama orang tua, rekening, dresscode, dan live streaming bila diperlukan.
- [ ] Uji link peta, musik, countdown, kalender, RSVP, galeri, dan tampilan HP.
- [ ] Jangan letakkan password, `service_role` key, atau data rahasia di repository publik.
