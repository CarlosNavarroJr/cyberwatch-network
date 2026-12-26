# CyberWatchNetwork

A cybersecurity news and media platform built with React,
Vite, JavaScript, and CSS.

## Project Overview

CyberWatchNetwork is a developing cybersecurity news
aggregation and educational media platform.

The application will collect news from trusted cybersecurity
RSS sources and organize stories by category.

## Current Features

- Responsive cybersecurity news homepage
- Featured security resource section
- Reusable news article cards
- Interactive article category filtering
- Cybersecurity video gallery
- Newsletter launch announcement
- About and Contact sections
- Responsive desktop and mobile navigation

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- CSS

### Planned Backend

- Node.js
- Express
- RSS feed parsing

## Backend API

CyberWatchNetwork uses Node.js and Express to
aggregate cybersecurity headlines from RSS feeds.

### Current RSS Sources

- BleepingComputer
- SecurityWeek

### Backend Features

- Multi-source RSS aggregation
- Article normalization
- Source attribution
- URL-based deduplication
- Keyword-based categorization
- In-memory news caching
- Cached fallback during upstream outages
- JSON API with error handling

### Running the Backend

From the project root:

```bash
cd server
npm install
npm run dev
```

The backend defaults to port 4000.

### API Endpoints

GET /api/health

- Returns the API health status.

GET /api/news

- Returns articles, source information, and cache status.

### Running the Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

During development, Vite proxies /api requests
to the Express backend.

### Running Tests

```bash
cd server
npm test
```

### Current Limitations

- Article classification is rule-based and may be imperfect.
- Article sorting currently uses calendar dates.
- The cache is stored in process memory and resets on restart.
- Partial publisher failures can replace more complete cached results.
- RSS retry backoff and further URL protections require hardening.
- Production API routing is not configured yet.
- Newsletter subscriptions and original video publishing
  are not active.

### Project Status

Phase 3: Full-stack development and integration.

The React frontend displays cybersecurity headlines
retrieved through the Express RSS aggregation API.

Production deployment is planned after additional
testing and security hardening.

## Getting Started

### Requirements

- Node.js and npm
- Git

### Installation

```bash
git clone git@github.com:CarlosNavarroJr/cyberwatch-network.git
cd cyberwatch-network
npm ci
npm run dev
```

Open the local URL displayed by Vite.

## Project Status

Phase 2: Frontend implementation completed.

The application currently uses demonstration article
and video data.

Live RSS aggregation will be implemented in Phase 3.

## Development Roadmap

- [x] Phase 1: Project setup
- [x] Phase 2: Frontend implementation
- [ ] Phase 3: RSS backend integration
- [ ] Phase 4: News discovery improvements
- [ ] Phase 5: Testing and security
- [ ] Phase 6: Production deployment
- [ ] Phase 7: Future expansion

## Content Attribution

CyberWatchNetwork is being developed as a news aggregator.
Articles from third-party publishers will link to their
original sources. Full publisher content will not be
republished without appropriate permission.

## Roadmap

1. Project setup
2. Frontend design
3. RSS backend integration
4. News discovery and filtering
5. Testing and security
6. Production deployment
7. Future AI and publishing features
