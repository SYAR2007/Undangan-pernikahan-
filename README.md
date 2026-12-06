# Undangan Pernikahan Vintage Botanical — Versi 2

Website undangan digital responsif dengan HTML, CSS, dan JavaScript murni. Tidak memerlukan Node.js, npm, React, maupun proses build sehingga dapat dikerjakan langsung melalui Termux Android.

## Fitur versi 2

- Amplop 3D dengan animasi flap terbuka, surat terangkat, dan segel lilin menghilang.
- Kelopak bunga animasi ketika undangan dibuka.
- Personalisasi nama tamu melalui tautan `?to=Nama%20Tamu`.
- Efek elemen muncul saat halaman digulir.
- Countdown dan kalender otomatis dari tanggal pada konfigurasi.
- Tombol unduh kalender `.ics` untuk Google Calendar / Apple Calendar.
- Detail akad, resepsi, lokasi, timeline, dresscode, live streaming, dan wedding gift.
- RSVP yang menyiapkan pesan WhatsApp.
- Flipbook foto 3D dengan tombol sebelumnya/berikutnya dan dukungan swipe di ponsel.
- Galeri foto dengan lightbox.
- Salin nomor rekening.
- Musik latar opsional dengan tombol play/pause.
- Pengaturan aksesibilitas dasar dan dukungan `prefers-reduced-motion`.

## Menjalankan di Termux (Android)

1. Download dan ekstrak `undangan-vintage-v2-termux.zip`.
2. Buka Termux, lalu jalankan:

   ```bash
   termux-setup-storage
   pkg update -y
   pkg install python unzip -y
   cd ~/storage/downloads
   unzip undangan-vintage-v2-termux.zip
   cd undangan-vintage
   python -m http.server 8080
   ```

3. Buka Chrome dan akses `http://127.0.0.1:8080`.
4. Untuk menghentikan server, tekan `CTRL + C` di Termux.

Jika ZIP diekstrak dengan aplikasi file manager ke folder lain, masuk ke folder project tersebut dari Termux sebelum menjalankan perintah server.

## Mengganti data acara

Buka `script.js` dan ubah objek `WEDDING` di bagian paling atas:

```javascript
const WEDDING = {
  groom: 'Nama lengkap mempelai pria',
  bride: 'Nama lengkap mempelai wanita',
  displayNames: 'Nama Pria & Nama Wanita',
  date: '2027-09-22T08:00:00+07:00',
  whatsapp: '6281234567890',
  mapsAkad: 'https://maps.google.com/?q=lokasi-acara',
  bank1: '1234567890',
  bank2: '9876543210'
};
```

Ganti teks contoh yang terlihat di `index.html`, terutama nama orang tua, tanggal, alamat, jadwal, link Maps/live streaming, nomor rekening, dan nama pemilik rekening. Nilai yang ditampilkan di HTML tetap perlu diperbarui secara manual.

## Mengganti foto dan musik

- Foto utama/profil/galeri: ganti URL `images.unsplash.com` di `index.html` dengan foto yang Anda miliki atau foto lokal di folder `assets`.
- Foto flipbook: ganti URL pada array `albumPhotos` di `script.js`.
- Musik: simpan MP3 yang Anda punya di `assets/music.mp3`. Browser mewajibkan interaksi pengguna sebelum musik dapat diputar.
- Jangan gunakan foto atau musik tanpa izin pemiliknya.

## Menghubungkan RSVP ke Supabase (opsional)

Tanpa konfigurasi, RSVP akan membuka WhatsApp dan ucapan hanya disimpan di browser pengunjung. Untuk menyimpan RSVP dan ucapan secara online:

1. Buat project di Supabase.
2. Buka **SQL Editor**, lalu jalankan isi file `supabase/schema.sql`.
3. Buka **Project Settings → API** dan salin Project URL serta `anon` / publishable key. Jangan salin `service_role` key.
4. Isi dua nilai berikut di bagian atas `script.js`:

   ```javascript
   const SUPABASE = {
     url: 'https://PROJECT-ID.supabase.co',
     anonKey: 'ANON_PUBLIC_KEY'
   };
   ```

5. Publikasikan ulang website dan uji RSVP. Data kehadiran masuk ke tabel `wedding_rsvps` (tidak dapat dibaca publik); ucapan tampil dari tabel `wedding_wishes`.

Supabase bersifat opsional. Bila URL/key tidak diisi, website tetap berjalan dengan WhatsApp dan penyimpanan ucapan lokal. Jangan pernah menaruh `service_role` key pada website publik.

## Membuat tautan tamu personal

Tambahkan nama tamu di belakang parameter `to`:

`https://alamat-undangan-kamu.com/?to=Bapak%20Andi%20dan%20Keluarga`

## Hosting gratis

Project ini dapat diunggah ke GitHub Pages, Netlify, atau Cloudflare Pages. Unggah isi folder project, termasuk `assets`, tanpa menjalankan proses build. Gunakan HTTPS agar clipboard dan beberapa fitur browser bekerja lebih konsisten.

## Checklist sebelum dibagikan

- [ ] Ganti nama mempelai dan orang tua.
- [ ] Ganti tanggal serta jam acara.
- [ ] Isi alamat dan link Google Maps yang benar.
- [ ] Isi nomor WhatsApp RSVP dengan format `62...`.
- [ ] Ganti foto contoh dengan foto sendiri.
- [ ] Isi nomor rekening dan nama pemilik yang benar.
- [ ] Isi tautan live streaming bila digunakan.
- [ ] Tambahkan musik sendiri bila diperlukan.
- [ ] Uji RSVP, tombol salin rekening, kalender, dan tampilan ponsel.
- [ ] Periksa kembali semua data sebelum tautan disebarkan.
