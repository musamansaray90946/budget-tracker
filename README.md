# Budget Tracker

A full-stack budget tracking application built with React, Node.js, Express, PostgreSQL, and Prisma.

## Live Demo
[https://budget-tracker-cyan-omega.vercel.app](https://budget-tracker-cyan-omega.vercel.app)

## Features
- User authentication with JWT (register/login)
- Add income and expense transactions
- Categorise transactions (Food, Transport, Bills, etc.)
- Dashboard with real-time balance, income, and expense totals
- Spending breakdown by category with pie chart
- Delete transactions
- Responsive design

## Tech Stack

**Frontend**
- React + Vite
- Tailwind CSS
- Recharts
- Axios

**Backend**
- Node.js + Express
- JWT Authentication
- Bcrypt password hashing

**Database**
- PostgreSQL (Supabase)
- Prisma ORM

## Getting Started

### Prerequisites
- Node.js v18+
- PostgreSQL database (or Supabase account)

### Installation

1. Clone the repo
```bash
git clone https://github.com/musamansaray90946/budget-tracker.git
cd budget-tracker
```

2. Install server dependencies
```bash
cd server
npm install
```

3. Install client dependencies
```bash
cd ../client
npm install
```

4. Set up environment variables — create `server/.env`:
5. Generate Prisma client
```bash
cd server
npx prisma generate
```

6. Run the development servers

Backend:
```bash
cd server
npm run dev
```

Frontend:
```bash
cd client
npm run dev
```

7. Open http://localhost:5173