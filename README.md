# Lughati — Platform Belajar Bahasa Arab

Aplikasi pembelajaran bahasa Arab interaktif berbasis React, TypeScript, Vite, Tailwind CSS, Motion, dan Supabase.

## Fitur MVP

- Dashboard belajar dan ringkasan progres.
- Modul Mufradat: mencocokkan kosakata Arab dengan arti dan ilustrasi emoji.
- Modul Nahwu: latihan fi'il, fa'il, maf'ul bih, mubtada, dan khabar.
- Modul Shorof: latihan bentuk fi'il, isim fa'il, isim maf'ul, dan wazan.
- Modul susun kalimat dengan pilihan kata interaktif.
- Penilaian otomatis dan penjelasan jawaban.
- Audio pelafalan melalui Web Speech API browser (ketersediaan suara Arab bergantung pada perangkat/browser).
- Belajar sebagai tamu; tidak meminta email atau password.
- Progres lokal otomatis jika Supabase belum dikonfigurasi.
- Sinkronisasi progres lintas perangkat melalui Supabase Anonymous Auth setelah backend disiapkan.
- PWA: dapat dipasang di perangkat dan aset aplikasi dapat di-cache untuk penggunaan offline setelah kunjungan pertama. Sinkronisasi cloud tetap membutuhkan internet.

## 1. Menjalankan secara lokal

Persyaratan: Node.js 20.19+ atau 22.12+ dan npm.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite.

Tanpa konfigurasi Supabase, aplikasi tetap berjalan dan menyimpan progres pada browser menggunakan LocalStorage.

## 2. Mengaktifkan backend Supabase

1. Buat project baru di https://supabase.com.
2. Di dashboard Supabase, buka Authentication dan aktifkan provider **Anonymous Sign-Ins**.
3. Buka SQL Editor, lalu jalankan seluruh isi `supabase/schema.sql`.
4. Buka Project Settings > API (atau Connect), salin Project URL dan anon/public key.
5. Salin `.env.example` menjadi `.env.local`.
6. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
7. Jalankan ulang `npm run dev`.

Jangan pernah memasukkan `service_role` key ke frontend atau repository GitHub. File `.env.local` tidak boleh di-commit.

### Cara kerja identitas pengguna

Aplikasi membuat sesi Supabase Anonymous Auth secara otomatis. Pengguna tidak mengisi email atau password. Row Level Security membatasi setiap pengguna agar hanya dapat membaca, menambahkan, dan menghapus riwayat latihannya sendiri.

Catatan: sesi anonim tersimpan di browser. Jika data situs/browser dihapus atau pengguna berganti perangkat, identitas anonim lama tidak otomatis ikut berpindah. Fitur pemulihan akun dapat ditambahkan pada pengembangan berikutnya.

## 3. Deploy ke Vercel

1. Push repository ini ke GitHub.
2. Di Vercel pilih **Add New > Project**, lalu impor repository.
3. Framework Preset: Vite.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Tambahkan environment variables yang sama dengan `.env.local`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Deploy.

Setiap push ke branch produksi akan memicu deployment baru.

## 4. Struktur proyek

```text
src/
  data/lessons.ts       # Konten materi dan soal awal
  lib/supabase.ts       # Koneksi Supabase
  lib/progress.ts       # Penyimpanan progres cloud/lokal
  App.tsx               # Halaman, navigasi, dan interaksi pembelajaran
  index.css             # Desain responsif
  main.tsx              # Entry point React
supabase/
  schema.sql            # Skema database dan kebijakan RLS
public/
  icon.svg              # Ikon aplikasi
```

## 5. Batasan MVP dan pengembangan berikutnya

- Materi awal masih berupa contoh terkurasi; perlu ditambah dan ditelaah oleh pengajar bahasa Arab sebelum digunakan sebagai kurikulum formal.
- Ilustrasi kosakata saat ini menggunakan emoji sebagai placeholder. Ganti dengan ilustrasi SVG/WebP yang konsisten untuk versi produksi.
- Audio menggunakan suara text-to-speech yang tersedia pada perangkat; kualitas dan ketersediaan suara Arab berbeda antar browser.
- Evaluasi saat ini cocok untuk latihan mandiri, bukan ujian berpengawasan.
- Materi berada di dalam source code (bukan CMS/admin panel), sesuai ruang lingkup aplikasi belajar terbuka tanpa dashboard pengelola.
- Tambahkan pengujian unit, audit aksesibilitas, serta tinjauan ahli nahwu-shorof sebelum rilis publik.
