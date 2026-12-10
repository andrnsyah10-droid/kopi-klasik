# Kedai Kopi Klasik — Katalog Produk UMKM

Tugas Individu Cloud Computing: deploy aplikasi web di PaaS Vercel + Postgres (Neon).

Stack: Next.js (App Router), @neondatabase/serverless, Vercel.

## Menjalankan lokal
```bash
npm install
cp .env.example .env.local   # isi DATABASE_URL dari Neon
npm run dev
```
Buka http://localhost:3000 dan http://localhost:3000/health

Ganti nama dan NIM di `lib/config.js`.
