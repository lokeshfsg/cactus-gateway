# 🌵 Cactus Gateway - Premium Web Development Agency Website

A stunning, modern MERN stack website for a premium web development agency. Built with React, Node.js, Express, MongoDB, and Tailwind CSS.

![Cactus Gateway](https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200)

## ✨ Features

- **Modern Dark Theme** with glassmorphism effects
- **Smooth Animations** using Framer Motion
- **Fully Responsive** design (mobile, tablet, desktop)
- **Interactive UI** with hover effects and micro-interactions
- **Contact Form** with MongoDB backend
- **Admin Dashboard** with JWT authentication
- **Portfolio Management** with CRUD operations
- **Blog-ready architecture**

## 🚀 Tech Stack

- **Frontend:** React 18, React Router v6, Framer Motion
- **Styling:** Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **HTTP Client:** Axios

## 📁 Project Structure

```
cactus-gateway/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main app component
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                 # Express backend
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── index.js          # Server entry point
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Quick Start

1. **Clone and Install**

```bash
# Install all dependencies
npm run install:all
```

2. **Set Up MongoDB**

- Local: Ensure MongoDB is running on `mongodb://localhost:27017/cactus_gateway`
- Atlas: Update `server/.env` with your MongoDB URI

3. **Initialize Admin Account**

```bash
cd server
# Run once to create admin account
curl -X POST http://localhost:5000/api/auth/init
```

Default admin credentials:
- Email: `admin@cactusgateway.com`
- Password: `cactus2024`

4. **Start Development Server**

```bash
# From root directory
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Manual Setup

#### Backend Setup

```bash
cd server
npm install
# Update .env with your MongoDB URI
npm run dev
```

#### Frontend Setup

```bash
cd client
npm install
npm start
```

## 🔧 Environment Variables

Create `server/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/cactus_gateway
JWT_SECRET=your_secret_key_here
PORT=5000
```

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, features, services preview |
| About | `/about` | Company story, mission, team, timeline |
| Services | `/services` | Full service offerings with details |
| Portfolio | `/portfolio` | Project gallery with filtering |
| Pricing | `/pricing` | Pricing plans and FAQ |
| Contact | `/contact` | Contact form and information |
| Admin Login | `/admin` | Secure admin login |
| Dashboard | `/admin/dashboard` | Manage messages and projects |

## 🎨 Design

### Visual Effects
- Glass Featuresmorphism cards with blur effects
- Gradient borders and backgrounds
- Floating cactus animations
- Neon green accent color (#00ff88)
- Custom scrollbar styling

### Animations
- Page transitions with fade and slide
- Scroll-triggered animations
- Hover lift effects on cards
- Magnetic button effects
- Smooth loading screen

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔐 API Endpoints

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin)
- `DELETE /api/contact/:id` - Delete message (admin)

### Portfolio
- `GET /api/portfolio` - Get all projects
- `POST /api/portfolio` - Create project (admin)
- `PUT /api/portfolio/:id` - Update project (admin)
- `DELETE /api/portfolio/:id` - Delete project (admin)

### Auth
- `POST /api/auth/login` - Admin login
- `POST /api/auth/init` - Initialize admin (run once)
- `GET /api/auth/verify` - Verify token

## 🧪 Building for Production

```bash
# Build frontend
cd client
npm run build

# Start production server
cd ../server
npm start
```

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

<p align="center">Built with ❤️ by <a href="https://cactusgateway.com">Cactus Gateway</a></p>

