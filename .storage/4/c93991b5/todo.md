# Pickless - Daily Serenity Coach PWA

## Design Guidelines

### Design References
- **Calm App**: Minimalist wellness design, soft colors, breathing space
- **Headspace**: Friendly, approachable mental health UI
- **Style**: Minimalist Wellness + Mobile-First + Accessible Design

### Color Palette (EXACT HEX - WCAG AA Compliant)
- **Primary**: #678DC6 (Calm Blue) - headers, main cards, primary buttons
- **Secondary**: #88E788 (Balance Mint) - "Do Now" actions, success states, streaks
- **Background**: #F2F2F2 (Soft Grey) - main background
- **Text Primary**: #36454F (Dark Blue) - titles, body text (contrast ratio 10.7:1 on #F2F2F2)
- **Accent**: #FFA4E5 (Soft Coral) - snooze/secondary actions, progress highlights
- **Error**: #BF212F (Soft Red) - rare errors only
- **White**: #FFFFFF - card backgrounds, button text
- **Success Icon**: #059669 (Emerald 600) - for success state icons (better contrast than #88E788)

### Typography
- **Headings**: Oswald Bold (or system fallback: -apple-system, BlinkMacSystemFont, "Segoe UI")
  - H1: 40-48px (mobile: 32px)
  - H2: 28-36px (mobile: 24px)
  - H3: 20-24px (mobile: 18px)
- **Body**: Inter Regular (or system fallback)
  - Normal: 16px
  - Small: 14px
  - Large (nudge text): 18-20px
- **Line Height**: 1.5 for body, 1.2 for headings

### Accessibility Requirements
- ✅ WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text)
- ✅ Never rely on color alone - always pair with icons + text
- ✅ All interactive elements have visible focus states
- ✅ Success/Error/Warning states use icon + color + text
- ✅ Buttons have min 44x44px touch targets
- ✅ Form inputs have visible labels (not just placeholders)
- ✅ Keyboard navigation support
- ✅ Screen reader friendly (aria-labels, semantic HTML)

### Component Styles
- **Cards**: White background, 16px border radius, subtle shadow (0 2px 8px rgba(0,0,0,0.08))
- **Buttons**: 
  - Primary: #88E788 bg, #36454F text, 8px radius, hover: brightness(1.1)
  - Secondary: #FFA4E5 bg, #36454F text
  - Outlined: transparent bg, #36454F border, #36454F text
  - Min height: 44px (touch target)
- **Inputs**: Border-bottom style, #678DC6 focus border, 44px min height
- **Sliders**: #678DC6 track, #88E788 thumb
- **Icons**: Always paired with text labels

### Layout & Spacing
- Mobile-first: 320px min width
- Padding: 16px (mobile), 24px (tablet+)
- Card gaps: 16px
- Section spacing: 32px vertical
- Max content width: 640px (centered)

### Images to Generate
1. **splash-gradient-bg.jpg** - Gradient background for splash (#678DC6 to #88E788), smooth transition (Style: abstract gradient, calming)
2. **welcome-micro-decisions.jpg** - Abstract representation of decision-making, minimal, calm (Style: minimalist illustration, soft colors)
3. **welcome-context-aware.jpg** - Weather/time/calendar icons in harmony (Style: minimalist icons, #678DC6 palette)
4. **welcome-personal.jpg** - Growth/learning concept, organic shapes (Style: abstract, nature-inspired, #88E788)
5. **trophy-first-nudge.png** - Simple trophy icon for first nudge achievement (Style: flat icon, #88E788)
6. **trophy-streak-7.png** - Flame/streak icon for 7-day streak (Style: flat icon, #FFA4E5)
7. **trophy-energy-boost.png** - Energy/lightning icon (Style: flat icon, #678DC6)
8. **app-icon-512.png** - Pickless app icon, simple "P" or abstract calm symbol (Style: flat design, #678DC6 primary)

---

## Development Tasks

### Phase 1: Setup & Database (Task 1)
- [x] Read template structure
- [ ] Install dependencies: @supabase/supabase-js, date-fns, recharts, @radix-ui/react-slider
- [ ] Create Supabase tables with RLS:
  - Users (id, email, name, createdAt, baselineEnergy, goals, preferredNudgeTimes, streakDays, lastActivityDate)
  - UserHistory (id, userId, datetime, date, sleepHours, energyBefore, energyAfter, triggerCode, weatherRaw, weatherSimple, latitude, longitude, nudgeId, action, feedbackText, note)
  - Nudge (id, triggerCode, title, fullText, category, priority, effectDescription, minAge, maxAge)
  - Trophies (id, title, description, category, icon, unlockCondition, shareMessage, createdAt)
  - UserTrophies (id, userId, trophyId, unlockedAt, isShared)
- [ ] Create edge function: seed_nudges (50+ nudges across 5 categories)
- [ ] Create edge function: seed_trophies (12+ trophies)
- [ ] Create edge function: get_weather (OpenWeather API integration)
- [ ] Create Supabase client utility (lib/supabase.ts)

### Phase 2: Authentication & Onboarding (Task 2)
- [ ] Create auth context (contexts/AuthContext.tsx)
- [ ] Build Splash screen (pages/Splash.tsx) - 2s auto-navigate
- [ ] Build Welcome screen (pages/Welcome.tsx) - 3 info cards + CTA
- [ ] Build Signup modal (components/auth/SignupModal.tsx)
- [ ] Build Login modal (components/auth/LoginModal.tsx)
- [ ] Build Onboarding flow (pages/Onboarding.tsx):
  - Question 1: Energy slider (1-10)
  - Question 2: Goals multi-select chips
  - Question 3: Preferred times toggles
- [ ] Store preferences in Users table

### Phase 3: Dashboard & Trigger Engine (Task 3)
- [ ] Build Dashboard layout (pages/Dashboard.tsx):
  - Header with greeting
  - Manual energy widget (slider + optional note)
  - Main Nudge Card (large, central)
  - Upcoming nudges (3 small cards)
  - Daily stats (nudges followed, streak)
  - FAB button (bottom-right)
- [ ] Create NudgeCard component (components/NudgeCard.tsx):
  - Context line (time + weather icon)
  - Main nudge text (large, readable)
  - 3 buttons: DO NOW (icon+text), SNOOZE 2h (icon+text), NOT TODAY (icon+text)
  - Ensure icons + text for accessibility
- [ ] Implement trigger engine (lib/triggerEngine.ts):
  - Combine: time, weather, sleep, energy → triggerCode
  - Query Nudge by triggerCode/category
  - Sort by priority
  - Avoid repeating same nudge
- [ ] Create UserHistory entry on each interaction
- [ ] Implement streak calculation logic

### Phase 4: Weather Integration (Task 4)
- [ ] Create edge function: get_weather_data
  - Accept lat/long
  - Call OpenWeather API (use OPENWEATHER_API_KEY env var)
  - Map conditions to weatherSimple (sunny/rainy/cloudy/snow)
  - Return weatherRaw + weatherSimple
- [ ] Request geolocation permission (lib/geolocation.ts)
- [ ] Fetch weather on Dashboard load
- [ ] Store weather data in UserHistory
- [ ] Display weather icon in context line

### Phase 5: History Screen (Task 5)
- [ ] Build History page (pages/History.tsx)
- [ ] Group entries by date
- [ ] Show summary per day (X nudges, avg energy)
- [ ] Expandable detail view:
  - Nudges shown
  - Actions taken (icons + text)
  - Energy before/after
  - Notes
- [ ] Add filtering/search (optional)

### Phase 6: Rewards & Trophy System (Task 6)
- [ ] Build Rewards page (pages/Rewards.tsx)
- [ ] Display featured trophy at top
- [ ] Grid of trophy cards:
  - Unlocked: colorful, clear
  - In progress: progress bar
  - Locked: greyed, visible title
- [ ] Implement trophy unlock logic (lib/trophyEngine.ts):
  - First Nudge
  - 3/7/30 Serene Days
  - Energy Boost (avg +2 in 30 days)
  - 100 Nudges
  - Focus Hero (20+ study nudges)
  - Sleep Guardian
  - Social Connector (10+ social nudges)
  - And 5 more trophies
- [ ] Create TrophyUnlockPopup component (confetti effect)
- [ ] Implement share functionality (Web Share API)

### Phase 7: Crisis-Safe Mode & Personalization (Task 7)
- [ ] Implement low-mood detection (lib/crisisSafe.ts):
  - Track consecutive days with energy 1-2/10
  - Switch to compassionate nudges
  - Hide gamification pressure (streak, stats)
- [ ] Create "Need extra support?" widget:
  - Disclaimer text
  - Links to helplines (configurable URLs)
- [ ] Implement personalization (lib/personalization.ts):
  - Analyze 30-day history
  - Adjust category priorities based on feedback
  - Deprioritize declined categories
  - Boost "helped" categories
- [ ] Never show judgmental messages

### Phase 8: Settings & Privacy (Task 8)
- [ ] Build Settings page (pages/Settings.tsx):
  - Edit profile (name, email)
  - Edit goals and preferred times
  - Notification toggles
  - Privacy & Data section
- [ ] Create Privacy section:
  - Link to external Privacy Policy URL
  - "Delete my data" button
- [ ] Implement data deletion:
  - Clear UserHistory
  - Clear UserTrophies
  - Keep/delete account (configurable)
- [ ] Add placeholder for "High contrast mode" toggle

### Phase 9: PWA Configuration (Task 9)
- [ ] Create manifest.json:
  - name: "Pickless"
  - short_name: "Pickless"
  - description: "Your gentle daily nudge"
  - theme_color: #678DC6
  - background_color: #F2F2F2
  - display: standalone
  - icons: 192x192, 512x512
- [ ] Configure service worker (vite-plugin-pwa)
- [ ] Add iOS meta tags (apple-touch-icon, apple-mobile-web-app-capable)
- [ ] Create app icons (use generated images)
- [ ] Add splash screens for iOS
- [ ] Implement push notification setup (optional, basic structure)
- [ ] Test installation on iOS Safari and Android Chrome

### Phase 10: Accessibility & Polish (Task 10)
- [ ] Verify WCAG AA contrast ratios (use contrast checker)
- [ ] Add aria-labels to all interactive elements
- [ ] Ensure keyboard navigation works
- [ ] Add focus visible states to all buttons/inputs
- [ ] Test with screen reader
- [ ] Add loading states (skeletons)
- [ ] Add error boundaries
- [ ] Implement offline support messaging
- [ ] Add smooth transitions/animations
- [ ] Test responsive design (320px - 1024px)
- [ ] Final accessibility audit

### Phase 11: Navigation & Routing
- [ ] Update App.tsx with all routes
- [ ] Create bottom navigation (components/BottomNav.tsx):
  - Home (Dashboard)
  - History
  - Rewards
  - Settings
- [ ] Add route guards (require auth)
- [ ] Handle deep linking

### Phase 12: Final Testing & Deployment
- [ ] Run pnpm run lint
- [ ] Run pnpm run build
- [ ] Test all user flows
- [ ] Test on multiple devices
- [ ] Verify PWA installation
- [ ] Check performance (Lighthouse)
- [ ] Deploy to production

---

## File Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── SignupModal.tsx
│   │   └── LoginModal.tsx
│   ├── dashboard/
│   │   ├── NudgeCard.tsx
│   │   ├── EnergyWidget.tsx
│   │   ├── DailyStats.tsx
│   │   └── FAB.tsx
│   ├── rewards/
│   │   ├── TrophyCard.tsx
│   │   └── TrophyUnlockPopup.tsx
│   ├── BottomNav.tsx
│   └── ui/ (shadcn components)
├── contexts/
│   └── AuthContext.tsx
├── lib/
│   ├── supabase.ts
│   ├── triggerEngine.ts
│   ├── trophyEngine.ts
│   ├── crisisSafe.ts
│   ├── personalization.ts
│   └── geolocation.ts
├── pages/
│   ├── Splash.tsx
│   ├── Welcome.tsx
│   ├── Onboarding.tsx
│   ├── Dashboard.tsx
│   ├── History.tsx
│   ├── Rewards.tsx
│   └── Settings.tsx
├── types/
│   └── index.ts
└── App.tsx
```

## Notes
- Mobile-first approach: design for 375px width first
- All interactive elements must have 44x44px minimum touch target
- Use semantic HTML for accessibility
- Implement proper error handling and loading states
- Keep bundle size optimized for mobile networks
- Test on real devices (iOS Safari, Android Chrome)