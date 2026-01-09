# Panduan Deployment

Aplikasi ini terdiri dari dua bagian yang perlu berjalan secara bersamaan:
1.  **Frontend**: Aplikasi Next.js (Port 3000)
2.  **Backend**: WebSocket Server (Port 4000/Dynamic)

## Opsi 1: Deploy ke Railway (Direkomendasikan)

Railway sangat mudah digunakan untuk aplikasi fullstack seperti ini. Anda bisa men-deploy kedua bagian dalam satu project Railway.

### Langkah 1: Persiapan
1.  Push kode Anda ke GitHub.
2.  Buka [Railway Dashboard](https://railway.app/).
3.  Klik **New Project** > **Deploy from GitHub repo**.
4.  Pilih repository Anda.

### Langkah 2: Konfigurasi Service WebSocket (Backend)
Secara default, Railway mungkin akan mendeteksi ini sebagai aplikasi Next.js. Kita perlu menambahkan service kedua untuk WebSocket.

1.  Di project view Railway, klik tombol **+ New** > **GitHub Repo** > Pilih repo yang sama lagi.
2.  Sekarang Anda punya dua service (misal: `web-01` dan `web-02`).
3.  Pilih salah satu service untuk jadi **WebSocket Server**:
    *   Masuk ke **Settings** service tersebut.
    *   Ubah **Build Command**: `npm install` (default sudah oke).
    *   Ubah **Start Command**: `npm run start:worker`
    *   Ke tab **Variables**, tambahkan: `PORT` = `4000` (atau biarkan Railway mengaturnya, aplikasi sudah support dynamic port).
    *   Ke tab **Networking**, generate domain (misal: `my-ws-server.up.railway.app`). **Copy URL ini.**

### Langkah 3: Konfigurasi Service Frontend
1.  Pilih service satunya lagi.
2.  Pastikan **Start Command** adalah `npm run start` (default Next.js).
3.  Ke tab **Variables**, tambahkan:
    *   `NEXT_PUBLIC_WS_URL`: `wss://my-ws-server.up.railway.app` (Paste URL dari langkah sebelumnya, ubah `https://` jadi `wss://`).
4.  Tunggu deploy selesai. Buka URL frontend Anda.

---

## Opsi 2: Vercel (Frontend) + Railway/Render (Backend)

### Deploy Backend (WebSocket) ke Railway/Render
1.  Ikuti langkah seperti "Langkah 2" di atas pada Railway, atau gunakan Render dengan Start Command `npm run start:worker`.
2.  Dapatkan URL WebSocket servernya.

### Deploy Frontend ke Vercel
1.  Import project ke Vercel.
2.  Tambahkan Environment Variable:
    *   `NEXT_PUBLIC_WS_URL`: URL WebSocket server Anda.
3.  Deploy.

## Catatan Penting
*   Pastikan `wss://` digunakan untuk koneksi aman (production), bukan `ws://`.
*   Jika WebSocket server "tidur" (karena free tier), koneksi pertama kali mungkin butuh waktu atau gagal sampai server bangun.
