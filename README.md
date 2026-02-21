# Enclave - The Anti-Social Network

**Authentic micro-communities. No algorithms. No follower counts. Just real human connection.**

## 🎯 The Vision

The world is tired of mega-platforms. Instagram is exhausting. TikTok is addictive. Facebook is creepy. We're building **Enclave** — a platform for hyper-specific, authentic communities where people connect over shared interests without the algorithm draining their mental health.

Think of us as dedicated hubs for:
- **Vintage Clothing Swaps** in your city
- **Indie Game Modders** from around the world
- **Amateur Street Photographers** in NYC
- **Sustainable Fashion Enthusiasts**
- **Local Coffee Culture**

One community. Real humans. Genuine connection.

## 🏗️ Architecture

This is a **full-stack JavaScript application**:

### Backend (Node.js + Express + MongoDB)
- RESTful API with JWT authentication
- Community, post, and comment management
- User following/followers system
- No algorithm-based feeds or recommendations

### Frontend (React + Vite)
- Fast, modern UI with minimal dependencies
- Real-time community discovery
- Clean, distraction-free design
- Mobile-responsive

## 📋 Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT for authentication
- Bcryptjs for password hashing
- CORS enabled

**Frontend:**
- React 18
- Vite (blazing fast build)
- React Router
- Zustand (lightweight state management)
- Axios (HTTP client)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB (local or running via docker)

### Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB URI and JWT_SECRET

npm run dev
```

Server runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install

npm run dev
```

App runs on `http://localhost:5173`

## 📚 API Endpoints

See [backend/README.md](backend/README.md) for complete API documentation.

Key routes:
- `POST /api/users/register` - Create account
- `POST /api/users/login` - Login
- `POST /api/communities` - Create community
- `GET /api/communities` - List communities
- `POST /api/posts` - Create post
- `POST /api/comments` - Comment on posts

## 🎨 Design Philosophy

- **No follower counts** - communities focus on shared interests, not popularity
- **No algorithm** - chronological feeds only, total transparency
- **Encrypted private communities** - optional for sensitive groups
- **Built-in moderation** - creators set rules, community enforces them
- **Minimal notifications** - no attention-grabbing pings
- **Authentic profiles** - real names or chosen handles, no verification badges

## 📦 Project Structure

```
enclave/
├── backend/
│   ├── config/         # Database
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth, errors
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   ├── utils/          # Helpers
│   └── index.js        # Server
├── frontend/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/      # Page views
│   │   ├── services/   # API client
│   │   ├── store/      # Zustand stores
│   │   └── styles/     # CSS
│   ├── public/         # Static assets
│   └── vite.config.js
└── README.md
```

## 🛣️ Roadmap

- [ ] Real-time notifications
- [ ] Image uploads & media
- [ ] Community moderation dashboard
- [ ] User blocking/reporting
- [ ] Encrypted private communities
- [ ] Mobile apps (React Native)
- [ ] Community analytics dashboard
- [ ] Export community data

## 🤝 Contributing

We're building this in public. Issues and PRs welcome!

## 📝 License

MIT

---

**Built with ❤️ for people tired of algorithms.**
