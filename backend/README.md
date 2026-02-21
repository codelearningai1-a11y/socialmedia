# Enclave Backend

Micro-community API server with no algorithms, no follower counts—just authentic human connection.

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Configure your MongoDB URI and JWT secret.

## Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

## API Endpoints

### Users
- `POST /api/users/register` - Create new account
- `POST /api/users/login` - Login
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/follow/:userId` - Follow user
- `POST /api/users/unfollow/:userId` - Unfollow user

### Communities
- `POST /api/communities` - Create community
- `GET /api/communities` - List all public communities
- `GET /api/communities/:slug` - Get community details
- `PUT /api/communities/:communityId` - Update community (creator only)
- `POST /api/communities/:communityId/join` - Join community
- `POST /api/communities/:communityId/leave` - Leave community

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts/:postId` - Get post details
- `GET /api/posts/community/:communityId` - Get community posts
- `PUT /api/posts/:postId` - Update post (author only)
- `DELETE /api/posts/:postId` - Delete post (author only)
- `POST /api/posts/:postId/like` - Like post
- `POST /api/posts/:postId/unlike` - Unlike post

### Comments
- `POST /api/comments` - Create comment
- `GET /api/comments/post/:postId` - Get post comments
- `PUT /api/comments/:commentId` - Update comment (author only)
- `DELETE /api/comments/:commentId` - Delete comment (author only)
- `POST /api/comments/:commentId/like` - Like comment
- `POST /api/comments/:commentId/unlike` - Unlike comment

## Project Structure

```
backend/
├── config/          # Database & configuration
├── controllers/     # Business logic
├── middleware/      # Auth, error handling
├── models/         # MongoDB schemas
├── routes/         # API routes
├── utils/          # Helper functions
└── index.js        # Server entry point
```

## Authentication

All protected endpoints require a JWT token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

## Database Models

- **User** - User profiles, followers/following
- **Community** - Micro-communities with members
- **Post** - Community posts with likes/comments
- **Comment** - Nested comments on posts
