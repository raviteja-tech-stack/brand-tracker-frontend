# BrandPulse – Frontend  
Live Demo: https://brand-tracker-frontend-xi.vercel.app/

## Overview  
BrandPulse is a real-time Brand Mention & Reputation Tracker.  
This frontend is built using Vite + React + Tailwind and connected to the backend APIs deployed on Render.

## Features  
- Brand selection & dashboard navigation  
- Real-time sentiment analysis (Positive / Neutral / Negative)  
- Topic distribution visualized using charts  
- Mentions trend line chart  
- Spike detection alert banner  
- AI-generated insights card  
- Auto-refresh every 30 seconds in Live Mode  

## Tech Stack  
- React + Vite  
- Tailwind CSS  
- Recharts (Charts)  
- Axios  
- Vercel (Deployment)

## Run Frontend Locally  

### 1. Clone repo  
```bash
git clone https://github.com/raviteja-tech-stack/brand-tracker-frontend.git
cd brand-tracker-frontend
```

### 2. Install dependencies  
```bash
npm install
```

### 3. Create `.env` file  
Create a file named `.env` in the root folder and add:

```env
VITE_API_URL=http://localhost:5000
```

### 4. Start the development server  
```bash
npm run dev
```

### 5. Build for Production  
```bash
npm run build
```
