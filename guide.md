# ContentLens - Claude Code Quick Start Guide

## 🚀 Claude Code에서 프로젝트 시작하기

### 1. 프로젝트 초기화

```bash
# Create project directory
mkdir ContentLens && cd ContentLens

# Initialize Next.js project with TypeScript and Tailwind
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir

# Install additional dependencies
npm install d3 framer-motion zustand lucide-react @prisma/client next-auth axios date-fns clsx react-intersection-observer recharts react-hot-toast

# Install dev dependencies
npm install -D @types/d3 prisma @testing-library/react @testing-library/jest-dom @playwright/test
```

### 2. 프로젝트 구조 생성

```bash
# Create directory structure
mkdir -p app/{auth,dashboard,platforms}/{login,signup,analytics}
mkdir -p components/{layout,ui,visualization,effects}
mkdir -p lib/{api,hooks,utils}
mkdir -p types
mkdir -p public/assets

# Create main files
touch claude.md
touch app/layout.tsx
touch app/page.tsx
touch app/globals.css
touch components/layout/Header.tsx
touch components/layout/Sidebar.tsx
touch components/effects/FlickeringGrid.tsx
touch components/visualization/SectorChart.tsx
touch lib/api/notion.ts
touch lib/api/threads.ts
touch types/index.ts
```

### 3. 환경 설정

```bash
# Copy environment variables
cp .env.example .env

# Configure git
git init
git add .
git commit -m "Initial commit: ContentLens project setup"
```

### 4. 개발 서버 실행

```bash
# Start development server
npm run dev

# In another terminal, start Prisma Studio (if database is configured)
npx prisma studio
```

## 📋 Claude Code 작업 순서

### Phase 1: UI Implementation ✅ (Completed)
```markdown
- [x] Landing page with hero section
- [x] Authentication UI (login/signup)
- [x] Dashboard layout with sidebar
- [x] Basic charts (Canvas-based)
- [x] Platform settings page
```

### Phase 2: Backend Integration (Current)
```markdown
- [ ] Set up Prisma schema
- [ ] Implement NextAuth.js
- [ ] Create API routes for platforms
- [ ] Notion API integration
- [ ] Threads API integration
```

### Phase 3: Data Processing
```markdown
- [ ] Data fetching logic
- [ ] Content classification
- [ ] Analytics calculation
- [ ] Caching strategy
- [ ] Real-time updates
```

### Phase 4: Advanced Features
```markdown
- [ ] Advanced visualizations (D3.js)
- [ ] Export functionality
- [ ] Report generation
- [ ] PWA configuration
- [ ] Performance optimization
```

## 💻 Claude Code Commands

### 기본 명령어
```bash
# 개발 서버 실행
npm run dev

# 타입 체크
npm run type-check

# 린트 실행
npm run lint

# 빌드
npm run build
```

### Database 관련
```bash
# Prisma 초기화
npx prisma init

# Schema 마이그레이션
npx prisma migrate dev --name init

# Prisma Studio 실행
npx prisma studio

# Generate Prisma Client
npx prisma generate
```

### API 테스트
```bash
# Notion API 테스트
curl http://localhost:3000/api/platforms/notion/sync

# Threads API 테스트
curl http://localhost:3000/api/platforms/threads/sync

# Analytics 데이터 가져오기
curl http://localhost:3000/api/analytics/overview
```

## 📝 Claude에게 요청할 수 있는 작업들

### 1. Component 생성
```
"Create a NetworkGraph component using D3.js that shows content relationships"
"Add a loading skeleton for the dashboard"
"Create an animated DataPulse effect component"
```

### 2. API Integration
```
"Implement Notion API client with rate limiting"
"Create Threads API authentication flow"
"Add WebSocket support for real-time updates"
```

### 3. Feature Implementation
```
"Add data export functionality with CSV/PDF options"
"Implement advanced filtering system"
"Create custom dashboard layout builder"
```

### 4. Performance Optimization
```
"Optimize Canvas rendering with requestAnimationFrame"
"Implement virtual scrolling for large datasets"
"Add lazy loading for charts"
```

## 🎯 현재 작업 포커스

### Immediate Tasks (Today)
1. **Prisma Schema 설정**
   - User, Platform, Content, Analytics 모델 정의
   - 관계 설정 및 인덱스 최적화

2. **NextAuth 구현**
   - Google OAuth 설정
   - GitHub OAuth 설정
   - Session 관리

3. **첫 번째 API Route**
   - `/api/platforms/notion/connect`
   - `/api/platforms/notion/sync`
   - Error handling 및 rate limiting

### Tomorrow's Tasks
1. **Notion Integration**
   - API Client 구현
   - Data fetching logic
   - Transform to internal format

2. **Real Data in Charts**
   - Connect charts to API
   - Loading states
   - Error boundaries

## 🐛 Known Issues & Solutions

### Issue 1: Canvas Performance on Mobile
```typescript
// Solution: Reduce animation complexity on mobile
const isMobile = window.innerWidth < 768;
const animationFrame = isMobile ? 30 : 60; // FPS
```

### Issue 2: Tailwind Classes Not Working
```bash
# Solution: Clear cache and rebuild
rm -rf .next
npm run dev
```

### Issue 3: TypeScript Errors with D3
```typescript
// Solution: Proper typing
import * as d3 from 'd3';
const svg = d3.select<SVGSVGElement, unknown>('#chart');
```

## 📚 참고 자료

- [Next.js 13 App Router Docs](https://nextjs.org/docs/app)
- [Prisma with Next.js](https://www.prisma.io/nextjs)
- [NextAuth.js Guide](https://next-auth.js.org/getting-started/introduction)
- [Canvas API Performance](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas)
- [D3.js v7 Migration](https://github.com/d3/d3/blob/main/CHANGES.md)

## 🔄 Git Workflow

```bash
# Feature branch
git checkout -b feature/notion-integration

# Commit with conventional commits
git commit -m "feat: add Notion API client with rate limiting"
git commit -m "fix: resolve Canvas memory leak on unmount"
git commit -m "docs: update API documentation"

# Push to remote
git push origin feature/notion-integration
```

## ✨ Tips for Claude Code

1. **Always provide context**: Reference `claude.md` for project context
2. **Use TypeScript strictly**: Enable strict mode for better type safety
3. **Component first**: Build UI components before integrating APIs
4. **Test incrementally**: Test each feature as you build
5. **Performance matters**: Always consider Canvas/animation performance

---

**Ready to start coding!** 🚀

Use this guide as a reference while working with Claude Code. The project is set up for rapid development with all necessary configurations in place.