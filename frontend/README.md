# AI Event Concierge - Frontend

Modern, responsive React application for the AI Event Concierge platform built with React and Tailwind CSS.

## Features

- 🎨 Beautiful, modern UI with Tailwind CSS
- 📱 Fully responsive design
- ⚡ Real-time event proposal generation
- 📊 Event history dashboard
- 🔄 Loading states and error handling
- ✨ Smooth animations and transitions

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running (see backend README)

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root of the frontend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your backend API URL:
```env
VITE_API_URL=http://localhost:5000
```

For production, use your deployed backend URL:
```env
VITE_API_URL=https://your-backend-url.com
```

## Running the Application

### Development Mode:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production:
```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build:
```bash
npm run preview
```

## Project Structure

```
frontend/
├── public/
│   └── _redirects             # Netlify redirects
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # Event search input
│   │   ├── VenueCard.jsx       # Venue proposal card
│   │   ├── LoadingSpinner.jsx  # Loading animation
│   │   └── ErrorMessage.jsx    # Error display
│   ├── services/
│   │   └── api.js              # API integration
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # App entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore file
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.cjs         # Tailwind configuration
└── postcss.config.cjs          # PostCSS configuration
```

## Key Components

### SearchBar
- Natural language input for event descriptions
- Example prompts for quick testing
- Loading state handling
- Form validation

### VenueCard
- Displays AI-generated venue proposals
- Shows venue name, location, cost, and justification
- Highlights latest proposal
- Formatted timestamps

### LoadingSpinner
- Animated loading indicator
- AI planning message
- Smooth animations

### ErrorMessage
- User-friendly error display
- Retry functionality
- Clear error messaging

## Features Implementation

### 1. Event Search
Users can describe their event in natural language:
- "A 10-person leadership retreat in the mountains for 3 days with a $4k budget"
- "50-person tech conference in San Francisco for 2 days, budget $15k"

### 2. AI Processing
- Shows loading animation while AI generates proposal
- Displays "AI is planning..." message
- Handles API errors gracefully

### 3. Results Display
- Latest proposal highlighted with special styling
- All proposals shown in professional cards
- Responsive grid layout (1 column mobile, 2 columns desktop)

### 4. History Persistence
- All previous searches displayed on page load
- Sorted by most recent first
- Persists across page refreshes

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000` |

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
   - `VITE_API_URL`: Your backend API URL

### Deploy to Netlify

1. Build the app:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

4. Set environment variables in Netlify dashboard:
   - `VITE_API_URL`: Your backend API URL

### Manual Deployment

After building (`npm run build`), the `dist` folder can be deployed to any static hosting service:
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Azure Static Web Apps

## Customization

### Tailwind Configuration
Customize colors, fonts, and other design tokens in [tailwind.config.cjs](tailwind.config.cjs)

### API Endpoint
Update the API base URL in [src/services/api.js](src/services/api.js) or use environment variables

### Styling
Global styles are in [src/index.css](src/index.css)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading for optimal performance
- Optimized bundle size
- Efficient re-rendering with React

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Responsive design

## License

ISC
