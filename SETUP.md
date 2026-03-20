# Quick Setup Guide

## Step 1: Get Your API Keys

### MongoDB Atlas (Free Tier)
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free account
3. Create a new cluster (free M0 tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:<password>@cluster.mongodb.net/`)
6. Replace `<password>` with your database password

### Google Gemini API (Free Tier)
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key (starts with `AIza...`)

## Step 2: Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event-concierge
GEMINI_API_KEY=AIzaSy...your_key_here
```

Start backend:
```bash
npm run dev
```

✅ Backend should be running on http://localhost:5000

## Step 3: Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
```

Start frontend:
```bash
npm run dev
```

✅ Frontend should open automatically at http://localhost:3000

## Step 4: Test the Application

1. In your browser at http://localhost:3000
2. Enter a test event:
   ```
   A 10-person leadership retreat in the mountains for 3 days with a $4k budget
   ```
3. Click "Generate Proposal"
4. Wait for AI to generate the venue proposal
5. View the results!

## Troubleshooting

### Backend won't start
- Check if MongoDB URI is correct
- Verify Gemini API key is valid
- Ensure port 5000 is not in use

### Frontend can't connect to backend
- Make sure backend is running on port 5000
- Check REACT_APP_API_URL in frontend/.env
- Check browser console for CORS errors

### AI generation fails
- Verify Gemini API key is correct
- Check if you have API quota remaining
- Look at backend console for error messages

### Database connection fails
- Verify MongoDB URI is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure password in connection string is correct

## Next Steps: Deployment

See the individual DEPLOYMENT.md files in backend/ and frontend/ folders for deployment instructions to:
- Vercel
- Netlify
- Railway
- Render
