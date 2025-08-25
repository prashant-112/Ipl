# IPL T20 Live Dashboard

A responsive, real-time IPL T20 cricket dashboard built with Next.js, TypeScript, and Tailwind CSS. Features live match data, points table, match schedules, and mobile-first design.

![IPL Dashboard](https://img.shields.io/badge/IPL-Dashboard-orange?style=for-the-badge&logo=cricket)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### Core Functionality
- **Live Match Display**: Real-time match information with live scores, current batsmen, bowlers, and recent overs
- **Upcoming Matches**: Detailed upcoming match cards with countdown timers and venue information
- **Points Table**: Complete IPL standings with team positions, points, net run rate, and recent form
- **Match Schedule**: Comprehensive schedule view with recent and upcoming matches
- **Responsive Design**: Mobile-first approach ensuring seamless experience across all devices

### Technical Features
- **Real-time Updates**: Data refreshes every 30 seconds automatically
- **Caching System**: Intelligent caching to minimize API calls and improve performance
- **Error Handling**: Comprehensive error boundaries and fallback UI states
- **Loading States**: Beautiful loading animations and skeleton screens
- **TypeScript**: Fully typed codebase for better development experience

## 🏗️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom IPL theme
- **Data Fetching**: SWR for client-side data fetching
- **Web Scraping**: Cheerio for HTML parsing (when needed)
- **HTTP Client**: Axios for API requests

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17.0 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ipl-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the dashboard.

### Production Build

```bash
# Build the application
npm run build

# Start the production server
npm start
```

## 📱 Mobile-First Design

The dashboard is built with a mobile-first approach:

- **Responsive Grid**: Adaptive layout that works on all screen sizes
- **Touch-Friendly**: Large touch targets and intuitive navigation
- **Optimized Performance**: Fast loading and smooth animations
- **Progressive Enhancement**: Core functionality works without JavaScript

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#004B87` (IPL Brand Blue)
- **Secondary Orange**: `#FF6B35` (IPL Brand Orange)
- **Success Green**: `#10B981` (Match wins, positive stats)
- **Warning Red**: `#EF4444` (Live indicators, losses)
- **Neutral Grays**: Various shades for text and backgrounds

### Components
- **Cards**: Consistent card design with shadows and rounded corners
- **Buttons**: Primary and secondary button styles
- **Tables**: Responsive tables with mobile card fallbacks
- **Form Elements**: Styled form inputs and controls

## 🔄 Data Flow

### API Architecture
```
Frontend (React/Next.js)
    ↓
SWR Data Fetching
    ↓
/api/scrape endpoint
    ↓
Data Processing & Caching
    ↓
IPL Data Sources
```

### Caching Strategy
- **Client-side**: SWR with 30-second refresh interval
- **Server-side**: 5-minute cache for scraped data
- **Fallback**: Cached data served if scraping fails

## 📊 API Endpoints

### GET /api/scrape
Fetches the latest IPL data including:
- Live/upcoming matches
- Points table
- Recent match results
- Team information

**Response Format:**
```json
{
  "data": {
    "liveMatch": {...},
    "upcomingMatches": [...],
    "pointsTable": {...},
    "recentMatches": [...],
    "lastUpdated": "2024-05-26T10:30:00Z"
  },
  "success": true,
  "message": "Data fetched successfully",
  "lastUpdated": "2024-05-26T10:30:00Z"
}
```

### POST /api/scrape
Forces a refresh of cached data.

## 🏏 Data Sources

The application is designed to scrape data from iplt20.com. Due to potential scraping limitations, the current implementation includes:

- **Dummy Data**: Structured sample data for development and demo
- **Real Scraping**: Framework ready for actual data integration
- **Fallback System**: Graceful degradation when data is unavailable

### Implementing Real Data Scraping

To implement actual data scraping:

1. **Update the scraping logic** in `src/app/api/scrape/route.ts`
2. **Add proper selectors** for iplt20.com HTML structure
3. **Handle rate limiting** and respectful scraping practices
4. **Add error handling** for network issues

## 🎯 Key Components

### Dashboard Layout
- **Header**: Navigation with refresh controls and live indicators
- **Main Content**: Grid layout with live matches, points table, and schedule
- **Responsive Design**: Mobile-optimized layouts for all components

### Live Match Card
- Real-time score updates
- Current batsmen and bowler information
- Recent overs display
- Team colors and branding

### Points Table
- Complete team standings
- Win/loss records and points
- Net run rate calculations
- Recent form indicators
- Mobile-responsive table design

### Match Schedule
- Upcoming matches with countdown timers
- Recent match results
- Venue and timing information
- Tabbed interface for easy navigation

## 🔧 Development

### Project Structure
```
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── api/            # API routes
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # React components
│   │   ├── Header.tsx
│   │   ├── LiveMatchCard.tsx
│   │   ├── PointsTable.tsx
│   │   └── ...
│   └── types/              # TypeScript definitions
│       └── ipl.ts
├── public/                 # Static assets
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.js         # Next.js configuration
```

### Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect Next.js and configure build settings
3. Deploy with zero configuration

### Manual Deployment
```bash
npm run build
npm start
```

### Environment Variables
No environment variables required for basic functionality.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **IPL**: For the amazing cricket tournament data
- **Next.js Team**: For the incredible React framework
- **Tailwind CSS**: For the utility-first CSS framework
- **Vercel**: For the deployment platform

## 📞 Support

If you have any questions or need help with setup:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Provide steps to reproduce any problems

---

**Built with ❤️ for cricket fans worldwide** 🏏