# AI Event Concierge - Backend

Backend API for the AI Event Concierge application built with Node.js, Express, MongoDB, and Google Gemini AI.

## Features

- 🤖 AI-powered venue proposal generation using Gemini 2.5 Flash
- 💾 MongoDB database for persistent storage
- 📝 RESTful API endpoints
- 🔄 Full CRUD operations for event requests
- 🚀 Easy deployment ready

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **AI**: Google Gemini 2.5 Flash
- **ODM**: Mongoose

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- Google Gemini API key

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root of the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your credentials:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

### Getting API Keys

**MongoDB URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string from "Connect" > "Connect your application"
4. Replace `<password>` with your database user password

**Gemini API Key:**
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key to your `.env` file

## Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### 1. Get API Info
```
GET /
```
Returns API information and available endpoints.

### 2. Generate Venue Proposal
```
POST /api/events/generate
Content-Type: application/json

{
  "userInput": "A 10-person leadership retreat in the mountains for 3 days with a $4k budget"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "userInput": "A 10-person leadership retreat...",
    "aiSuggestion": {
      "venueName": "Mountain View Lodge",
      "location": "Aspen, Colorado",
      "estimatedCost": "$3,500 - $4,200",
      "whyItFits": "This venue perfectly matches your requirements..."
    },
    "createdAt": "2026-03-20T..."
  }
}
```

### 3. Get Event History
```
GET /api/events/history
```

Returns all previous event requests (max 50, sorted by most recent).

### 4. Get Single Event
```
GET /api/events/:id
```

Returns a specific event request by ID.

## Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   └── EventRequest.js      # Mongoose schema
├── routes/
│   └── eventRoutes.js       # API routes
├── services/
│   └── geminiService.js     # Gemini AI integration
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore file
├── package.json             # Dependencies
└── server.js                # Main application file
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |
| `GEMINI_API_KEY` | Google Gemini API key | `AIza...` |

## Deployment

### Deploy to Railway

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login and deploy:
```bash
railway login
railway init
railway up
```

3. Add environment variables in Railway dashboard

### Deploy to Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables in Render dashboard

## Error Handling

The API includes comprehensive error handling:
- Input validation
- AI generation errors
- Database operation errors
- Proper HTTP status codes

## CORS

CORS is enabled for all origins. For production, update the CORS configuration in `server.js`:

```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com'
}));
```

## License

ISC
