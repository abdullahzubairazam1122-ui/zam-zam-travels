# Zam Zam Travels – Travel Agency Management & Online Booking System

**Final Year Project (FYP) — MERN Stack**
*Journeys of Trust*

## Group Members / Owners
1. **Abdullah Zubair** — Roll No: 23-CS-175 | Phone: 03126738907
2. **Maroof Afzal** — Roll No: 23-CS-127 | Phone: +92 300 0953911
3. **Shahzaib** — Roll No: 23-CS-158 | Phone: 03231164133
4. **Rana Muhammad Waqar** — Roll No: 23-CS-173 | Phone: +92 302 0875016

---

## Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, React Router, Axios, Recharts, Lucide Icons
- **Backend:** Node.js, Express.js, REST APIs, JWT Authentication, bcryptjs
- **Database:** MongoDB Atlas / Local MongoDB with Mongoose
- **Brand Theme:** Primary Navy (`#142b45`), Deep Navy (`#0d1d30`), Champagne Gold (`#c6a15b`), Warm Ivory (`#f5f1e8`), Pure White (`#ffffff`), Charcoal (`#252b33`)
- **Typography:** Montserrat (Headings) & Poppins (Body)

---

## Quick Start in VS Code

### 1. Setup Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and add your **MongoDB Atlas** URI (or keep local MongoDB URI):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/zamzamtravels
JWT_SECRET=zamzam_super_secret_key_2026
```
Seed sample data (Admin account, Customer account, 6 Tour Packages, sample Bookings & Reviews):
```bash
npm run seed
```
Start the backend server:
```bash
npm run dev
```
*(Backend runs on `http://localhost:5000`)*

### 2. Setup Frontend
Open a **second terminal** in VS Code:
```bash
cd frontend
npm install
npm run dev
```
*(Frontend runs on `http://localhost:5173` — already connected to backend via `/api` proxy)*

---

## Default Seeded Accounts
- **Admin Login:** `admin@zamzamtravels.com` / `admin123`
- **Customer Login:** `customer@zamzamtravels.com` / `customer123`

---

## Deployment Notes (Vercel)
- **Frontend:** Deploy `frontend/` folder on Vercel (Build Command: `npm run build`, Output: `dist`). Add env variable `VITE_API_URL=https://your-backend-url.com/api`.
- **Backend:** Deploy `backend/` on Render / Railway / Vercel Serverless with `MONGO_URI` and `JWT_SECRET` set in environment variables.
