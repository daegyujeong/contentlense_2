# ContentLens Project Context

## Project Overview
ContentLens is a personal content activity analytics dashboard that visualizes and analyzes user activities across multiple platforms (Notion, Threads, etc.) using advanced data visualization techniques with Canvas API and D3.js.

## Current Development Status
- **Phase**: UI Implementation (Checkpoint #1 completed)
- **Progress**: 4/12 core pages implemented
- **Tech Stack**: Next.js 13 (App Router), TypeScript, Tailwind CSS, Canvas API
- **Design System**: Glass morphism, Dark mode, Indigo/Purple gradient theme

## Project Structure
```
contentlens/
├── app/
│   ├── page.tsx                 # Landing page ✅
│   ├── layout.tsx               # Root layout ✅
│   ├── globals.css              # Global styles ✅
│   ├── auth/
│   │   ├── login/page.tsx      # Login page ✅
│   │   └── signup/page.tsx     # Signup page ⏳
│   ├── dashboard/
│   │   ├── page.tsx            # Dashboard main ✅
│   │   ├── analytics/page.tsx  # Analytics page ⏳
│   │   └── layout.tsx          # Dashboard layout ✅
│   └── platforms/
│       └── page.tsx            # Platform settings ✅
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Main navigation ✅
│   │   ├── Sidebar.tsx         # Dashboard sidebar ✅
│   │   └── MobileNav.tsx       # Mobile navigation ✅
│   ├── visualization/
│   │   ├── SectorChart.tsx     # Pie chart (Canvas) ✅
│   │   ├── TimelineChart.tsx   # Line chart (Canvas) ✅
│   │   ├── NetworkGraph.tsx    # Content relations ⏳
│   │   └── HeatMap.tsx         # Activity heatmap ⏳
│   ├── effects/
│   │   ├── FlickeringGrid.tsx  # Background animation ✅
│   │   ├── DataPulse.tsx       # Data pulse effect ✅
│   │   └── LoadingViz.tsx      # Loading animations ⏳
│   └── ui/
│       ├── StatCard.tsx        # Statistics card ✅
│       ├── Button.tsx          # Custom button ✅
│       ├── Input.tsx           # Custom input ✅
│       └── Card.tsx            # Glass card ✅
├── lib/
│   ├── api/
│   │   ├── notion.ts           # Notion API client ⏳
│   │   ├── threads.ts          # Threads API client ⏳
│   │   └── analytics.ts        # Analytics processing ⏳
│   ├── hooks/
│   │   ├── useCanvas.ts        # Canvas optimization ⏳
│   │   ├── useAnimation.ts     # Animation helpers ⏳
│   │   └── useOptimizedData.ts # Data optimization ⏳
│   └── utils/
│       ├── chartHelpers.ts     # Chart utilities ⏳
│       ├── dataTransform.ts    # Data transformations ⏳
│       └── dateHelpers.ts      # Date utilities ⏳
└── types/
    ├── platform.ts              # Platform types ⏳
    ├── visualization.ts         # Chart types ⏳
    └── api.ts                   # API types ⏳
```

## Key Implementation Details

### Completed Features
1. **Navigation System**
   - Glass morphism header with main menu
   - Mobile-responsive slide navigation
   - Dashboard sidebar with filters (Platform, Period, Sector)

2. **Visual Effects**
   - FlickeringGrid: Canvas-based animated background
   - DataPulse: Animated statistics cards
   - Smooth transitions and hover effects

3. **Core Pages**
   - Landing: Hero section with feature cards
   - Login: OAuth (Google, GitHub) + email authentication UI
   - Dashboard: Real-time stats, charts, activity feed
   - Platforms: API connection management UI

4. **Visualization Components**
   - SectorChart: Canvas-based pie chart for content distribution
   - TimelineChart: Line chart for activity trends
   - StatCards: Animated progress indicators

### Technical Decisions
- **Canvas over SVG**: Better performance for real-time animations
- **TypeScript**: Type safety for complex data structures
- **App Router**: Latest Next.js patterns for better performance
- **Tailwind CSS**: Utility-first for rapid development
- **Glass Morphism**: Modern aesthetic with backdrop-filter

### Performance Optimizations
- RequestAnimationFrame for smooth animations
- Intersection Observer for scroll-triggered animations
- ResizeObserver for responsive canvas elements
- Object pooling for animation particles
- Viewport culling for off-screen elements

## Next Development Phase

### Priority 1 - Core Functionality
- [ ] Implement Notion API integration
- [ ] Implement Threads API integration
- [ ] Create data processing pipeline
- [ ] Add real-time WebSocket updates

### Priority 2 - Advanced Visualizations
- [ ] NetworkGraph component (D3.js)
- [ ] HeatMap for activity patterns
- [ ] 3D visualizations (Three.js)
- [ ] Advanced filtering system

### Priority 3 - User Features
- [ ] User authentication (NextAuth.js)
- [ ] Data export functionality
- [ ] Customizable dashboards
- [ ] Sharing capabilities

## API Integration Notes

### Notion API
- Required scopes: read pages, databases, users
- Rate limits: 3 requests per second
- Data types: Pages, Databases, Blocks, Users

### Threads API
- Authentication: OAuth 2.0
- Required permissions: threads_basic, threads_publish
- Data types: Posts, Replies, Likes, Reposts

## Design System

### Colors
```css
--primary: #4f46e5 (Indigo 600)
--secondary: #6366f1 (Indigo 500)
--accent: #a855f7 (Purple 500)
--background: #030712 (Gray 950)
--surface: rgba(255, 255, 255, 0.05)
--border: rgba(255, 255, 255, 0.1)
```

### Typography
- Font: Inter
- Headings: Bold, gradient text
- Body: Regular, gray-300
- Small: text-sm, gray-400

### Components
- Glass effect: backdrop-filter blur(10px)
- Cards: rounded-xl, border subtle
- Buttons: gradient backgrounds, hover shadows
- Inputs: dark backgrounds, focus rings

## Environment Variables
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NOTION_API_KEY=
NOTION_WORKSPACE_ID=
THREADS_APP_ID=
THREADS_APP_SECRET=
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
```

## Development Commands
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run type-check # Run TypeScript checks
```

## Testing Strategy
- Unit tests: Jest + React Testing Library
- E2E tests: Playwright
- Visual regression: Percy
- Performance: Lighthouse CI

## Known Issues & TODOs
1. Canvas charts need proper cleanup on unmount
2. Mobile sidebar animation needs optimization
3. Add proper error boundaries
4. Implement data caching strategy
5. Add accessibility features (ARIA labels)

## Resources
- [Notion API Docs](https://developers.notion.com)
- [Threads API Docs](https://developers.facebook.com/docs/threads)
- [Next.js 13 Docs](https://nextjs.org/docs)
- [Canvas API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)

## Contact
- Project: ContentLens
- Repository: https://github.com/daegyujeong/ContentLens
- Status: Active Development