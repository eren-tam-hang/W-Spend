# W — Spend

**expense tracker** — Track spending, set budgets, and stay in control. Built with React and Node.js.

## Features

- User registration and login (JWT)
- Add, edit, and delete expenses
- Monthly budget with visual breakdown
- Filter expenses by month and year
- Works in browser (desktop and mobile)

## Setup

### 1. Clone

```bash
git clone https://github.com/eren-tam-hang/W-Spend.git
cd W-Spend
```

### 2. Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Start the server (run from `backend/`):

```bash
node server.js
```

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## API

- `POST /api/users/register` — Register
- `POST /api/users/login` — Login
- `GET /api/expenses/:month/:year` — Get expenses
- `POST /api/expenses` — Add expense
- `PATCH /api/expenses/:id` — Update expense
- `DELETE /api/expenses/:id` — Delete expense

## Stack

- **Frontend:** React, Redux, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Auth:** JWT
