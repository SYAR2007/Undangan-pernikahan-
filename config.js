/* =========================================================
   KONFIGURASI UNDANGAN — EDIT FILE INI UNTUK MENGUBAH DATA
   Tidak perlu mengubah script.js untuk mengganti nama, tanggal,
   alamat, nomor WhatsApp, foto, rekening, atau musik.
   ========================================================= */
window.WEDDING_CONFIG = {
  groom: 'Muhamad Ramadhani',
  bride: 'Siti Nur Apni Optapia',
  displayNames: 'Dhani & Apni',
  eventName: 'Ngunduh Mantu',

  // Tanggal dan jam menggunakan zona waktu WIB (UTC+7).
  date: '2026-12-31T09:00:00+07:00',
  timeLabel: '09.00 WIB – Selesai',
  calendarDurationHours: 4, // Perkiraan durasi kalender; ubah bila diperlukan.

  venueName: 'Kediaman Mempelai Pria',
  address: 'Jl. Jendral Sudirman Gg. Dadali 5 No. 102, Cimahi Atas, Kel. Tanjung Aman (belakang Pemda)',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl.+Jendral+Sudirman+Gg.+Dadali+5+No.+102%2C+Cimahi+Atas%2C+Kel.+Tanjung+Aman',

  // Isi nomor WhatsApp dengan format internasional tanpa tanda +.
  // Contoh format: 6281234567890
  whatsapp: '',

  // Isi jika ingin menampilkan nama orang tua atau akun media sosial.
  groomParents: '',
  brideParents: '',
  groomSocial: '',
  brideSocial: '',

  // Data rekening kosong secara default agar tidak menampilkan nomor contoh.
  bank1: { label: 'BNI', number: '', accountName: '' },
  bank2: { label: 'MANDIRI', number: '', accountName: '' },

  // Bagian ini otomatis disembunyikan jika belum diisi.
  dressCode: '',
  liveStreamingUrl: '',

  // Musik latar diekstrak dari video referensi yang kamu unggah.
  // Ganti dengan path MP3 lain bila ingin mengganti lagunya.
  musicFile: 'assets/music.mp3',

  // Foto contoh sementara. Ganti URL ini dengan foto asli pasangan sebelum dibagikan.
  photos: [
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85', alt: 'Momen pernikahan bernuansa hangat' },
    { src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=85', alt: 'Dekorasi pernikahan dengan bunga' },
    { src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85', alt: 'Detail momen pernikahan' },
    { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85', alt: 'Pasangan di hari istimewa' },
    { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85', alt: 'Suasana perayaan pernikahan' },
    { src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85', alt: 'Potret pasangan pengantin' }
  ],

  // Opsional: isi hanya dengan Supabase URL dan anon/publishable key.
  // JANGAN PERNAH memasukkan service_role key di website publik.
  supabase: {
    url: '',
    anonKey: ''
  }
};
