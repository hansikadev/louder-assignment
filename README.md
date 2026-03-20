
# AI Event Concierge

A full-stack AI-powered event planning platform that helps users plan corporate offsites by providing intelligent venue recommendations based on natural language descriptions.

## 🎯 Overview

The AI Event Concierge takes a user's natural language input (e.g., "A 10-person leadership retreat in the mountains for 3 days with a $4k budget") and returns a structured, AI-generated venue proposal including:
- Venue Name
- Location
- Estimated Cost
- "Why it fits" justification

## ✨ Features

- **AI-Powered Intelligence**: Uses Google Gemini 2.5 Flash for intelligent venue recommendations
- **Data Persistence**: MongoDB database stores all requests and proposals
- **Clean Interface**: Modern, responsive UI built with React and Tailwind CSS
- **Real-time Updates**: Instant proposal generation with loading states
- **History Tracking**: All previous searches persist across page refreshes
- **Professional Design**: Beautiful cards and smooth animations

## 🏗️ Architecture

```
louder/
├── backend/                 # Node.js + Express API
│   ├── config/             # Database configuration
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── services/           # Gemini AI integration
│   └── server.js           # Main server file
│
└── frontend/               # React + Tailwind UI
    ├── public/             # Static files
    ├── src/
    │   ├── components/     # React components
    │   ├── services/       # API client
    │   └── App.js          # Main app
    └── package.json
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14+)
- MongoDB Atlas account or local MongoDB
- Google Gemini API key

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

Backend runs on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with backend URL
npm run dev
```

Frontend runs on `http://localhost:3000`

## 🔑 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
```

## 📝 API Endpoints

### Generate Venue Proposal
```http
POST /api/events/generate
Content-Type: application/json

{
  "userInput": "A 10-person leadership retreat in the mountains for 3 days with a $4k budget"
}
```

### Get Event History
```http
GET /api/events/history
```

### Get Single Event
```http
GET /api/events/:id
```

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- Google Gemini 2.5 Flash
- CORS

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios
- Create React App

## 📦 Deployment

### Backend Deployment (Railway/Render)

1. Push code to GitHub
2. Connect repository to Railway/Render
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Build the app: `npm run build`
2. Deploy the `build` folder
3. Set `REACT_APP_API_URL` environment variable

## 🎨 UI/UX Features

- **Search Bar**: Clean, intuitive input with example prompts
- **Loading State**: Animated spinner with "AI is planning..." message
- **Result Cards**: Professional venue proposal cards
- **History View**: Grid layout of all previous searches
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Error Handling**: User-friendly error messages

## 📖 Getting API Keys

### MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string from "Connect" → "Connect your application"

### Google Gemini API
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy to your `.env` file

## 🧪 Testing the Application

1. Start both backend and frontend
2. Enter an event description:
   - "A 10-person leadership retreat in the mountains for 3 days with a $4k budget"
   - "50-person tech conference in San Francisco for 2 days, budget $15k"
3. Click "Generate Proposal"
4. View AI-generated venue recommendation
5. Check history section for previous searches
6. Refresh page to verify data persistence

## 📂 Detailed Documentation

- [Backend Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)

## 🔧 Development

### Run Backend in Development
```bash
cd backend
npm run dev
```

### Run Frontend in Development
```bash
cd frontend
npm start
```

### Build Frontend for Production
```bash
cd frontend
npm run build
```

## 🤝 Contributing

This is a technical assignment project. For production use, consider:
- Adding authentication
- Implementing rate limiting
- Adding input sanitization
- Setting up proper error logging
- Adding unit and integration tests

## 📄 License

ISC

## 🎓 Assignment Requirements Met

✅ AI Intelligence - Gemini 2.5 Flash integration  
✅ Data Persistence - MongoDB with full CRUD  
✅ Clean Interface - React + Tailwind CSS  
✅ Loading States - Professional animations  
✅ Results Display - Professional cards with history  
✅ Full-Stack Flow - Complete frontend-backend integration  
✅ Deployment Ready - Production-ready configuration  
✅ Separate Backend/Frontend - Modular architecture  

---

Built with ❤️ for the Full Stack Engineer Intern position

# louder-assignment

