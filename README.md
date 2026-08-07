# KAPPAL Heritage MVP

Fondasi website KAPPAL (Kelompok Aktivitas Pelajar Pecinta Alam dan Lingkungan) untuk direktori lintas generasi dan arsip kenangan.

## Stack
- Frontend: Next.js 16.2.11
- Backend: Spring Boot 4.1.0 + Java 21
- Database: PostgreSQL 16
- Migration: Flyway

## Modul MVP
- Angkatan
- Anggota & nomor rimba
- Kenangan / arsip digital
- Statistik publik

> Data seed bersifat contoh awal. Ganti dengan data resmi KAPPAL setelah struktur disepakati.

## Menjalankan lokal

### 1. PostgreSQL
```bash
cd kappal-heritage-mvp
docker compose up -d postgres
```

### 2. Backend
Butuh Java 21 dan Maven 3.9+.

```bash
cd kappal-heritage-mvp/backend
mvn spring-boot:run
```

Backend: http://localhost:8080
Health: http://localhost:8080/actuator/health

### 3. Frontend
Butuh Node.js 20.9+ / 22+.

```bash
cd kappal-heritage-mvp/frontend
cp .env.example .env.local
npm install
npm run dev
```

Frontend: http://localhost:3000

## API publik
- `GET /api/public/stats`
- `GET /api/public/generations`
- `GET /api/public/generations/{slug}`
- `GET /api/public/members?q=&generation=`
- `GET /api/public/members/{slug}`
- `GET /api/public/memories?generation=&year=`
- `GET /api/public/memories/{slug}`

## Arah berikutnya
1. Admin authentication dan role-based access.
2. CRUD angkatan/anggota/kenangan.
3. Upload gambar/dokumen ke object storage.
4. Verifikasi klaim nomor rimba.
5. Activity/event module.
6. Adventure/open trip.
7. Gear/rental.
