# Skill Exchange Platform

A MERN stack web application where users can exchange skills instead of money.

## Features

- **User Authentication**: Register and login with email/password
- **Profile Management**: Create and update user profiles with skills
- **Smart Matching**: Find users with complementary skills
- **Request System**: Send and manage skill exchange requests
- **Real-time Matching Algorithm**: Match users based on mutual skill interests

## Tech Stack

- **Frontend**: React.js with Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: JWT

## Project Structure

```
skill-exchange-platform/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── server/          # Node.js backend
    ├── config/
    ├── models/
    ├── routes/
    ├── controllers/
    ├── middleware/
    ├── utils/
    ├── server.js
    ├── package.json
    └── .env
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or remote)
- npm or yarn

### Backend Setup

1. Navigate to server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file with your configuration:

```
MONGODB_URI=mongodb://localhost:27017/skill-exchange
JWT_SECRET=your_secret_key
PORT=5000
FRONTEND_URL=http://localhost:5173
```

4. Start the server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/profile` - Get current user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)
- `POST /api/users/skills` - Add skills (protected)
- `DELETE /api/users/skills` - Remove skill (protected)

### Matching

- `GET /api/match` - Get matches for current user (protected)
- `GET /api/match/search?skill=xyz` - Search by skill (protected)
- `POST /api/match/filter` - Filter users (protected)

### Requests

- `POST /api/requests` - Send exchange request (protected)
- `GET /api/requests/received` - Get received requests (protected)
- `GET /api/requests/sent` - Get sent requests (protected)
- `PUT /api/requests/:requestId/accept` - Accept request (protected)
- `PUT /api/requests/:requestId/reject` - Reject request (protected)
- `PUT /api/requests/:requestId/complete` - Complete request (protected)

## Database Schema

### Users Collection

```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  bio: String,
  location: String,
  profilePicture: String,
  skillsTeach: [String],
  skillsLearn: [String],
  rating: Number,
  totalExchanges: Number,
  joinedDate: Date
}
```

### Exchange Requests Collection

```javascript
{
  senderId: ObjectId (User),
  receiverId: ObjectId (User),
  skillOffered: String,
  skillRequested: String,
  message: String,
  status: String (pending, accepted, rejected, completed),
  createdDate: Date
}
```

## Usage

1. **Register**: Create a new account
2. **Add Skills**: Add skills you can teach and want to learn
3. **Browse Matches**: View users with matching interests
4. **Send Request**: Send exchange request to a user
5. **Respond to Requests**: Accept or reject incoming requests
6. **Connect**: Chat and coordinate learning sessions

## Matching Algorithm

The platform uses a smart matching algorithm that:

- Finds users with mutual skill interests
- Ranks matches based on compatibility score (0-100)
- Considers location and rating in scoring
- Returns "perfect" matches (both can help each other) first

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Input validation and sanitization
- CORS protection
- Protected API routes

## Future Enhancements

- Real-time messaging with Socket.io
- Video call integration
- Rating and review system
- Advanced search filters
- User availability calendar
- Mobile app (React Native)
- Payment system for premium features

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License

## Support

For support, email support@skillexchange.com or open an issue in the repository.
