# LeadFlow CRM — Client Lead Management System

<div align="center">

**A full-stack Mini CRM for collecting, tracking, and converting leads into clients.**

Built with React • Tailwind CSS • Node.js • Express • MongoDB • JWT

</div>

---

## ✨ Features

### 🔐 Authentication
- Secure admin login with JWT tokens
- Password hashing with bcrypt (12 rounds)
- Protected dashboard routes
- Auto-logout on token expiry

### 📊 Dashboard Analytics
- Real-time stat cards (Total, New, Contacted, Qualified, Converted, Lost)
- Conversion rate tracking
- Lead status distribution pie chart
- Monthly leads trend line chart
- Lead source bar chart
- Recent leads quick view

### 👥 Lead Management
- Full CRUD operations
- Search by name, email, phone, company
- Filter by status
- Sortable columns
- Pagination
- CSV export
- Inline status updates

### 📝 Follow-Up Notes
- Add notes to any lead
- Timeline-style note display
- Timestamps with relative formatting
- Multiple notes per lead

### 🌐 Public Contact Form
- Public-facing lead capture form
- Auto-creates leads in the CRM
- Success confirmation animation
- No authentication required

### 🎨 UI/UX
- Premium dark theme with glassmorphism
- Responsive (mobile, tablet, desktop)
- Smooth animations and transitions
- Interactive charts (Recharts)
- Toast notifications
- Loading skeletons

---

## 🛠 Tech Stack

| Layer          | Technology                          |
|----------------|-------------------------------------|
| Frontend       | React 18, Tailwind CSS 3, Vite 5   |
| Backend        | Node.js, Express.js                 |
| Database       | MongoDB, Mongoose                   |
| Auth           | JWT, bcryptjs                       |
| Charts         | Recharts                            |
| Icons          | React Icons                         |
| HTTP Client    | Axios                               |
| Date Handling  | date-fns                            |
| CSV Export     | json2csv                            |
| Notifications  | react-hot-toast                     |

---

## 📁 Project Structure

```
crm/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Login, register, profile
│   │   ├── leadController.js  # CRUD, stats, export
│   │   └── noteController.js  # Add/get notes
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   └── errorHandler.js    # Global error handler
│   ├── models/
│   │   ├── Admin.js           # Admin schema
│   │   ├── Lead.js            # Lead schema
│   │   └── Note.js            # Note schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── leadRoutes.js
│   │   └── noteRoutes.js
│   ├── .env                   # Environment variables
│   ├── package.json
│   ├── seed.js                # Sample data seeder
│   └── server.js              # Express app entry
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── context/           # React contexts
│   │   ├── hooks/             # Custom hooks
│   │   ├── pages/             # Page components
│   │   ├── services/          # API service layer
│   │   ├── App.jsx            # Router setup
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Tailwind + custom styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ — [Download](https://nodejs.org)
- **MongoDB** — Local install or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier)
- **npm** (comes with Node.js)

### 1. Clone / Navigate to Project

```bash
cd crm
```

### 2. Setup Backend

```bash
cd backend
npm install
```

**Configure environment:** Edit `.env` if needed:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/crm_db
JWT_SECRET=crm_super_secret_jwt_key_2024_xk9m2p
```

> For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

**Seed the database:**

```bash
node seed.js
```

This creates:
- Admin account: `admin@crm.com` / `admin123`
- 25 sample leads with varied statuses
- Sample follow-up notes

**Start the backend:**

```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Setup Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### 4. Access the Application

| Page | URL |
|------|-----|
| Public Contact Form | http://localhost:5173/ |
| Admin Login | http://localhost:5173/login |
| Dashboard | http://localhost:5173/dashboard |
| Leads | http://localhost:5173/leads |

**Default admin credentials:**
- Email: `admin@crm.com`
- Password: `admin123`

---

## 📡 API Reference

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | ❌ | Admin login |
| GET | `/api/auth/me` | ✅ | Get current admin |
| POST | `/api/auth/register` | ❌ | Register admin |

### Leads

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/leads` | ✅ | List leads (paginated, searchable) |
| GET | `/api/leads/stats` | ✅ | Dashboard analytics |
| GET | `/api/leads/export` | ✅ | Export leads as CSV |
| GET | `/api/leads/:id` | ✅ | Get single lead |
| POST | `/api/leads` | ✅ | Create lead (admin) |
| POST | `/api/leads/public` | ❌ | Create lead (public form) |
| PUT | `/api/leads/:id` | ✅ | Update lead |
| DELETE | `/api/leads/:id` | ✅ | Delete lead + notes |

**Query Parameters for GET `/api/leads`:**
- `page` — Page number (default: 1)
- `limit` — Items per page (default: 10)
- `search` — Search in name, email, phone, company
- `status` — Filter by status
- `sort` — Sort field with direction (e.g., `-createdAt`)

### Notes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/notes/:leadId` | ✅ | Add note to lead |
| GET | `/api/notes/:leadId` | ✅ | Get notes for lead |

---

## 🔒 Security

- Passwords hashed with bcrypt (12 salt rounds)
- JWT tokens with 7-day expiry
- Protected API routes via auth middleware
- Input validation with express-validator
- CORS configured for frontend origin
- Environment variables for secrets
- Global error handling

---

## 📊 Lead Statuses

| Status | Color | Description |
|--------|-------|-------------|
| New | 🔵 Blue | Freshly submitted lead |
| Contacted | 🟡 Amber | Initial contact made |
| Qualified | 🟣 Purple | Lead meets criteria |
| Proposal Sent | 🔷 Cyan | Proposal/quote sent |
| Converted | 🟢 Green | Successfully converted to client |
| Lost | 🔴 Red | Lead lost/rejected |

---

## 📦 Scripts

### Backend
```bash
npm start       # Start server
npm run dev     # Start with nodemon (auto-reload)
node seed.js    # Seed database with sample data
```

### Frontend
```bash
npm run dev     # Start dev server
npm run build   # Production build
npm run preview # Preview production build
```

---

## 🚀 Deployment

### Backend (Render / Railway)
1. Push to GitHub
2. Connect repo to Render/Railway
3. Set environment variables (`MONGO_URI`, `JWT_SECRET`)
4. Set build command: `npm install`
5. Set start command: `node server.js`

### Frontend (Vercel / Netlify)
1. Push to GitHub
2. Connect repo to Vercel/Netlify
3. Set root directory: `frontend`
4. Set build command: `npm run build`
5. Set output directory: `dist`
6. Add env variable for API URL if needed

### MongoDB (Atlas)
1. Create free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGO_URI` in backend environment

---

## 📄 License

This project is for educational and commercial use. Built as a real-world SaaS CRM starter.
