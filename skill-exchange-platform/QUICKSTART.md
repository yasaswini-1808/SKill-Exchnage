# Quick Start Guide

## Prerequisites

- Node.js (v14+)
- MongoDB (local or remote)
- Git

## Installation Steps

### 1. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On Windows
mongod
```

### 2. Setup Backend

```bash
cd server

# Install dependencies
npm install

# Create .env file with configuration
# Edit .env and set your MongoDB URI and JWT secret

# Start development server
npm run dev
```

Backend will run on: `http://localhost:5000`

### 3. Setup Frontend (in a new terminal)

```bash
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on: `http://localhost:5173`

## Testing the Application

1. Open browser: `http://localhost:5173`
2. Register a new account
3. Add some skills (e.g., "Python" to teach, "Guitar" to learn)
4. Go to "Find Matches" to see other users
5. Send exchange requests
6. Check requests page for received requests

## Test Data Setup (Optional)

You can manually create multiple test users to test the matching system:

1. Register as User 1:
   - Email: alice@test.com
   - Skills: Teach Python, Learn Guitar

2. Register as User 2:
   - Email: bob@test.com
   - Skills: Teach Guitar, Learn Python

3. Login to alice's account and go to "Find Matches" - you should see Bob as a "Perfect Match"

## Useful Commands

### Backend

- `npm run start` - Run production server
- `npm run dev` - Run with nodemon (auto-reload)

### Frontend

- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Troubleshooting

### MongoDB Connection Error

- Make sure MongoDB is running
- Check MONGODB_URI in .env
- Default: `mongodb://localhost:27017/skill-exchange`

### Port Already in Use

- Backend (5000): `netstat -ano | findstr :5000` (Windows)
- Frontend (5173): Change port in vite.config.js

### CORS Error

- Check FRONTEND_URL in server .env
- Should be `http://localhost:5173`

### Dependencies Issues

- Delete node_modules: `rm -r node_modules` or `rmdir /s node_modules` (Windows)
- Delete package-lock.json
- Run `npm install` again

## Project Structure

```
skill-exchange-platform/
├── server/              # Backend (Node.js + Express + MongoDB)
│   ├── config/          # Database configuration
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── controllers/      # Business logic
│   ├── middleware/      # Auth & validation
│   ├── utils/           # Helper functions
│   └── server.js        # Main server file
│
└── client/              # Frontend (React + Vite)
    ├── src/
    │   ├── components/   # React components
    │   ├── pages/        # Page components
    │   ├── services/     # API calls
    │   ├── utils/        # Helper functions
    │   └── App.jsx       # Main App component
    └── index.html        # HTML entry point
```

## Next Steps

1. **Add More Features**:
   - Implement messaging system
   - Add review/rating functionality
   - Create availability calendar

2. **Enhance UI**:
   - Add animations
   - Improve responsive design
   - Add dark mode

3. **Deploy**:
   - Deploy backend to Heroku/Railway
   - Deploy frontend to Vercel/Netlify
   - Setup MongoDB Atlas

4. **Testing**:
   - Write unit tests
   - Create integration tests
   - Test edge cases

## Getting Help

- Check README.md for API documentation
- Review controller files for business logic
- Look at component files for UI patterns
- Check browser console for errors

Good luck with your project! 🚀
