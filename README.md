# Crypto C2C Exchange (ข้อสอบ Backend)

ระบบตัวกลางแลกเปลี่ยน Cryptocurrency แบบ C2C (คล้าย Binance C2C) — สมัครสมาชิก, ตั้งซื้อ/ขายเหรียญ (BTC, ETH, XRP, DOGE) ด้วยเงิน Fiat (THB, USD), โอนเหรียญหากันในระบบ หรือโอนออกไปที่ address ภายนอก พร้อมบันทึกประวัติธุรกรรมทั้งหมด

## Tech Stack

- Node.js + TypeScript
- Express
- Prisma ORM (PostgreSQL)
- Docker (สำหรับรัน PostgreSQL + pgAdmin)
- JWT สำหรับยืนยันตัวตน, bcrypt สำหรับเข้ารหัสรหัสผ่าน

## ER Diagram

![ER Diagram](docs/ER-Design.png)

```
users ──1:N──> wallets ──1:N──> wallet_balances >──N:1── currencies
  │                │
  │                └──1:N──> transactions >──N:1── currencies
  │
  └──1:N──> orders >──N:1── currencies (crypto / fiat)
                │
                └── buy_order / sell_order ──1:N──> trades >──N:1── currencies
```

## โครงสร้างโปรเจกต์

```
src/
├── config/          # ตั้งค่า env, prisma client
├── controllers/      # รับ request / ส่ง response
├── services/         # business logic + query ฐานข้อมูล
├── routes/           # กำหนด API endpoint
├── middlewares/       # ตรวจสอบ JWT token
├── seeders/           # ข้อมูลทดสอบ
├── generated/prisma/  # โค้ดที่ Prisma สร้างให้อัตโนมัติ (ห้ามแก้เอง)
└── server.ts          # จุดเริ่มต้นของแอป
prisma/
└── schema.prisma      # กำหนดโครงสร้างฐานข้อมูลทั้งหมด
```

## ขั้นตอนการติดตั้งและรันโปรเจกต์

### 1. ติดตั้ง dependencies

```bash
npm install
```

### 2. ตั้งค่าไฟล์ `.env`

สร้างไฟล์ `.env` ที่ root โปรเจกต์ (ดูตัวอย่างจาก `.env.example`) และแก้ค่าตามต้องการ

```
PPORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=crypto_exchange
DB_USER=postgres
DB_PASSWORD=postgres
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/crypto_exchange?schema=public"

JWT_SECRET=your-secret-key-here
```

### 3. เปิดฐานข้อมูล PostgreSQL ด้วย Docker

```bash
docker compose up -d
```

### 4. สร้างตารางในฐานข้อมูล (Prisma Migrate)

```bash
npx prisma migrate dev
```

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. ใส่ข้อมูลทดสอบ (Seed)

```bash
npm run seed
```

### 7. รันเซิร์ฟเวอร์

```bash
npm run dev
```

เปิด `http://localhost:3000/health` ควรเห็น `{"status":"ok"}`

## บัญชีทดสอบ (จาก Seed)

| Email | Password |
|---|---|
| alice@test.com | password123 |
| bob@test.com | password123 |

## API หลัก

| Method | Endpoint | รายละเอียด | ต้อง Login |
|---|---|---|---|
| POST | /api/auth/register | สมัครสมาชิก (สร้าง wallet ให้อัตโนมัติ) | ไม่ต้อง |
| POST | /api/auth/login | ล็อกอิน คืน JWT token | ไม่ต้อง |
| GET | /api/orders | ดูคำสั่งซื้อ/ขายที่เปิดอยู่ทั้งหมด | ต้อง |
| POST | /api/orders | ตั้งคำสั่งซื้อ/ขายเหรียญ | ต้อง |
| POST | /api/transfer | โอนเหรียญในระบบ/ออกนอกระบบ | ต้อง |

การเรียก API ที่ต้อง login ให้แนบ header

```
Authorization: Bearer <token ที่ได้จากตอน login>
```