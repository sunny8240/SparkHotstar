# SparkHotstar - Premium Streaming Platform UI Clone

A modern, fully-functional streaming platform UI built with vanilla HTML5, CSS3, and JavaScript ES6+. No frameworks, no dependencies, no build process.

## About This Project

**SparkHotstar** is a fully redesigned OTT streaming platform UI, inspired by JioCinema + Hotstar, built using HTML, CSS, and JavaScript. Previously I created a basic UI, but this version is a complete redesign with premium visuals, animations, mobile responsiveness, and enhanced functionality.

This design is inspired by other streaming websites. It features a production-quality user interface with professional animations, responsive design, and full client-side functionality.

### What's Included

✨ **Modern UI/UX Design**
- Glassmorphism and gradient effects
- Smooth animations and transitions
- Professional loading screens
- Responsive layout (mobile, tablet, desktop)

🎯 **Complete Functionality**
- Client-side routing (no page reloads)
- User authentication with email/password
- Watch history tracking (last 20 items)
- Persistent watchlist management
- Real-time search with live filtering
- Notification system with dropdown
- QR code login integration

📱 **9 Full-Featured Pages**
1. **Home** - Main feed with trending content carousels
2. **Search** - Movie/show search with instant results
3. **Movies** - Browse with genre filtering
4. **TV** - Live channels and shows
5. **Sports** - Live matches and upcoming events
6. **Categories** - Browse by genre
7. **My Space** - User profile, history, and watchlist
8. **Login** - Email/password or QR code authentication
9. **Register** - Create new account

## Project Structure

```
SparkHotstar/
├── index.html              # Main application file (312 lines)
├── README.md               # This file
|
├── css/                    # Stylesheets (2000+ lines)
│   ├── main.css            # Core styles and CSS variables
│   ├── navbar.css          # Navigation bar styling
│   ├── footer.css          # Footer section
│   ├── loader.css          # Loading animations
│   ├── carousel.css        # Carousel component
│   ├── cards.css           # Card styling
│   ├── modal.css           # Movie detail modal
│   └── responsive.css      # Mobile/tablet/desktop media queries
├── js/                     # JavaScript modules (2000+ lines)
│   ├── main.js             # App initialization and utilities
│   ├── router.js           # Client-side routing engine
│   ├── pages.js            # Page layout generators
│   ├── auth.js             # User authentication and localStorage
│   ├── carousel.js         # Card and carousel components
│   ├── modal.js            # Movie detail modal logic
│   ├── notifications.js    # Toast and dropdown notifications
│   └── data.js             # Mock movie/show/sports data
└── assect/                 # Images and assets
    ├── hero.avif           # Hero background
    ├── logo.png            # App logo
    ├── fav.png             # Favicon
    ├── categories/         # Category images (10+)
    ├── channels/           # TV channel logos (8+)
    ├── sports/             # Sports images
    │   ├── live/
    │   └── upcoming/
    └── tv/                 # TV show thumbnails (10+)
```

## Key Features

### ✅ Working Features

**Authentication**
- Email/password login and registration
- QR code login support
- User profile with avatar
- Session persistence via localStorage

**Content Management**
- Watch history (automatically saved, last 20 items)
- Watchlist (save/remove favorites)
- Movie modal with full details
- Infinite scroll carousels

**User Experience**
- Search with live filtering (debounced)
- Genre-based movie filtering
- Smooth page transitions
- Toast and dropdown notifications
- Back-to-top button
- Loading screen with progress bar

**Design**
- Professional glassmorphism effects
- Smooth gradient backgrounds
- Hover animations on cards
- Responsive grid layouts
- Mobile-optimized navigation

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic markup structure |
| **CSS3** | Styling (gradients, flexbox, grid, animations) |
| **JavaScript ES6+** | All functionality (vanilla, no frameworks) |
| **localStorage API** | User data persistence |

**Zero Dependencies** - Everything runs natively in the browser.

## Getting Started

### Quick Start (No Server)
```bash
# Simply open in browser
open index.html
```

### Local Server (Recommended)

**Using Python 3:**
```bash
cd SparkHotstar
python -m http.server 8000
# Visit http://localhost:8000
```

**Using Node.js:**
```bash
cd SparkHotstar
npx http-server
# Visit http://localhost:8080
```

**Using Live Server (VS Code):**
- Install "Live Server" extension
- Right-click index.html → "Open with Live Server"

## How It Works

### Architecture Overview

**Page Routing**
- Imperative client-side routing via `navigateTo(page)`
- No hash-based routing or frameworks
- Dynamic content injection into `#pageContent` div
- Context-aware navbar and footer visibility

**Data Management**
- Mock data arrays in `js/data.js` (movies, TV shows, sports)
- localStorage for user data (SparkHotstar_user, jiohotstar_history, jiohotstar_watchlist)
- Automatic watch history tracking
- Persistent watchlist management

**UI Components**
- Two card variants: Cinematic (neon glow) and Hotstar (minimalist)
- Horizontal scroll carousels with infinite loop cloning
- Responsive grid system (grid-2, grid-3, grid-4)
- Toast notifications and dropdown notifications

**Loading States**
- Full-screen loading animation on startup
- Variable-speed progress indicator
- Section loaders for page transitions
- Smooth fade transitions

### Key Functions

**Router (js/router.js)**
- `navigateTo(page)` - Main routing function
- `updateActiveNav(page)` - Sync navbar highlight
- `showSectionLoader(container)` - Loading animation

**Authentication (js/auth.js)**
- `handleLogin(email, password)` - Login logic
- `handleRegister(...)` - Account creation
- `getUser()` / `saveUser()` - User persistence
- `getWatchHistory()` / `addToHistory()` - Watch tracking

**Components (js/carousel.js)**
- `createHotstarCard(movie)` - Card element
- `createHotstarCarouselSection(title, items, id)` - Full carousel
- `createCinematicCard(movie)` - Premium card variant

**Utilities (js/main.js)**
- `showToast(message)` - Inline notification
- `convertMakeHorizontal()` - Enable horizontal scroll
- `debounce(func, wait)` - Throttle search input
- `createElement(tag, classes, attrs)` - DOM helper

## Customization

### Change Colors

Edit `:root` in `css/main.css`:
```css
:root {
  --primary-purple: #c000ff;
  --primary-blue: #0078ff;
  --bg-dark: #0b0b1f;
  --text-white: #ffffff;
  --text-gray: #b8bcc3;
}
```

### Add More Movies

Edit `js/data.js`:
```javascript
const moviesData = [
  {
    id: 101,
    title: 'Your Movie',
    image: '/assect/your-image.jpg',
    rating: 8.5,
    year: '2024',
    genre: 'Action',
    description: 'Movie description...',
    duration: '2h 30m'
  },
  // ... more
];
```

### Create New Page

1. Add loader function in `js/pages.js`:
```javascript
function loadNewPage(container) {
  container.innerHTML = `...your HTML...`;
  convertMakeHorizontal();
}
```

2. Add route in `js/router.js`:
```javascript
case 'newpage':
  loadNewPage(pageContent);
  break;
```

3. Add nav button in `index.html` (both `.nav-items` and `.mobile-nav`)

## Performance

- **Fast Load** - No external dependencies, minimal HTTP requests
- **Smooth Animations** - GPU-accelerated CSS transforms
- **Optimized Images** - Lazy loading with `loading="lazy"`
- **Efficient Search** - Debounced input prevents excessive filtering
- **Smart History** - Capped at 20 items to manage localStorage

## Browser Support

✅ **Fully Compatible**
- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Statistics

| File | Type | Lines | Purpose |
|------|------|-------|---------|
| index.html | HTML | 312 | Main application |
| main.js | JavaScript | 295 | App init & utils |
| pages.js | JavaScript | 826 | Page layouts |
| router.js | JavaScript | 366 | Routing engine |
| carousel.js | JavaScript | 333 | Components |
| modal.js | JavaScript | 137 | Movie modal |
| auth.js | JavaScript | 175 | Authentication |
| notifications.js | JavaScript | 280 | Notifications |
| data.js | JavaScript | 192 | Mock data |
| main.css | CSS | 529 | Core styles |
| navbar.css | CSS | 449 | Nav styling |
| responsive.css | CSS | 322 | Media queries |
| **Total** | **-** | **4213** | **-** |

## Features To Come

- Video player integration
- User reviews and ratings
- Advanced search filters
- Social sharing features
- PWA support
- Backend API integration

## Development Notes

- All code is clean and commented-out
- No console warnings or errors
- Follows modern JavaScript conventions (ES6+)
- Responsive-first design approach
- Accessibility considerations (aria-labels, keyboard support)

## License

Free for personal and educational use.

---

**Built by:** A passionate developer  
**Inspired by:** JioHotstar, JioCinema, Netflix UI patterns  
**Stack:** Vanilla HTML5, CSS3, JavaScript ES6+  
**Status:** ✅ Production-Ready
