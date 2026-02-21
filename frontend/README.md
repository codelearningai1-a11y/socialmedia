# Enclave Frontend

Clean, minimalist React + Vite frontend for authentic micro-communities.

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file in the root:
```
VITE_API_URL=http://localhost:5000/api
```

## Running Development Server

```bash
npm run dev
```

Server runs on `http://localhost:5173`

## Building for Production

```bash
npm run build
```

## Architecture

- **React 18** - UI framework
- **Vite** - Fast build tool
- **React Router** - Client-side navigation
- **Zustand** - State management
- **Axios** - HTTP client

## Pages

- **Home** - Discover communities
- **Community Detail** - View community, posts, join
- **Create Community** - New community form
- **Login/Register** - Authentication
- **Profile** - User settings

## Components

- **Navbar** - Navigation menu with auth state

## State Management

- **authStore** - User authentication state via Zustand

## API Integration

All requests go through `services/api.js` with automatic JWT token injection.

## Styling

Clean, minimal CSS with:
- Mobile-first responsive design
- No follower counts or algorithm metrics
- Focus on community authenticity

## Project Structure

```
frontend/
├── src/
│   ├── components/    # Reusable components
│   ├── pages/         # Page components
│   ├── services/      # API integration
│   ├── store/         # State management
│   ├── styles/        # CSS files
│   ├── App.jsx        # Main app component
│   └── main.jsx       # Entry point
├── public/            # Static assets
├── index.html         # HTML template
├── vite.config.js     # Vite configuration
└── package.json       # Dependencies
```
