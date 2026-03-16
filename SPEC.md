# Cactus Gateway - Premium Web Development Agency Website

## Project Overview
- **Project Name**: Cactus Gateway
- **Type**: Full-stack MERN web application
- **Core Functionality**: Premium web development agency website with portfolio showcase, service listings, contact form, and admin dashboard
- **Target Users**: Potential clients seeking MERN/MEAN stack web development services

## Tech Stack
- **Frontend**: React 18 (create-react-app)
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Authentication**: JWT (JSON Web Tokens)

## UI/UX Specification

### Color Palette
- **Primary Dark**: #0a0a0a (Background)
- **Secondary Dark**: #121212 (Cards/Sections)
- **Primary Accent**: #00ff88 (Neon Green - Cactus inspired)
- **Secondary Accent**: #00cc6a (Darker Green)
- **Tertiary Accent**: #00ffaa (Light Green for gradients)
- **Text Primary**: #ffffff
- **Text Secondary**: #a0a0a0
- **Glass Effect**: rgba(255, 255, 255, 0.05)
- **Glass Border**: rgba(255, 255, 255, 0.1)

### Typography
- **Primary Font**: 'Outfit' (Google Fonts) - Modern geometric sans-serif
- **Secondary Font**: 'Space Mono' (Google Fonts) - For code/technical elements
- **Hero Headline**: 72px (desktop), 40px (mobile), font-weight 700
- **Section Titles**: 48px (desktop), 32px (mobile), font-weight 600
- **Body Text**: 16px, font-weight 400, line-height 1.7
- **Small Text**: 14px

### Spacing System
- **Section Padding**: 120px vertical (desktop), 60px (mobile)
- **Container Max Width**: 1280px
- **Card Padding**: 32px
- **Element Gap**: 24px
- **Small Gap**: 12px

### Visual Effects
- **Glassmorphism**: backdrop-blur(20px) with subtle borders
- **Gradients**: Linear gradient from #00ff88 to #00cc6a
- **Shadows**: 0 20px 60px rgba(0, 255, 136, 0.1)
- **Hover Glow**: box-shadow: 0 0 40px rgba(0, 255, 136, 0.3)
- **Border Radius**: 20px (cards), 12px (buttons), 50% (avatars)

## Pages & Components

### 1. Navigation Bar
- Sticky glassmorphism header
- Logo with cactus icon
- Links: Home, About, Services, Portfolio, Pricing, Contact
- Admin link (icon only)
- Mobile hamburger menu with slide-in animation
- Hover: Animated underline effect (green glow)

### 2. Home Page

#### Hero Section
- Full viewport height
- Animated gradient background with floating cactus shapes
- Main headline with typing effect: "We Build Powerful Websites & Web Apps"
- Subheadline with company description
- Two CTA buttons:
  - "Start Your Project" (primary green, glowing)
  - "View Our Work" (outline style)
- Scroll indicator at bottom

#### Features Section
- 4 feature cards in grid
- Features: "Modern Design", "Fast Performance", "SEO Optimized", "24/7 Support"
- Icons with hover animation
- Glassmorphism card style

#### Services Preview
- Section title: "Our Services"
- 3 service cards preview
- "View All Services" link
- Cards with hover lift and glow

#### Testimonials
- Auto-rotating slider
- Client photo, name, company
- Testimonial text
- Star rating
- Smooth slide transitions

#### CTA Banner
- Full-width gradient background
- Animated text
- "Get Started Today" button

### 3. About Page

#### Company Story
- Two-column layout (image + text)
- Animated entry
- Company history paragraph

#### Mission & Vision
- 3 cards with icons
- Mission, Vision, Values

#### Timeline
- Vertical timeline with alternating sides
- Year markers
- Event descriptions
- Animated on scroll

#### Team Section
- 4 team member cards
- Photo, name, role, social links
- Hover: image zoom, overlay with info

### 4. Services Page
- Full grid of 6 service cards
- Each card:
  - Icon (using Lucide React)
  - Title
  - Description
  - Features list
  - "Learn More" button
- Hover: lift effect, green glow border

### 5. Portfolio Page
- Filter tabs: All, Website, MERN, E-commerce
- Grid layout (3 columns desktop, 2 tablet, 1 mobile)
- Project cards with:
  - Image
  - Overlay on hover with:
    - Project title
    - Category tag
    - "View Details" button
- Click opens modal with full details

### 6. Pricing Page
- 3 pricing tiers: Startup, Business, Enterprise
- Each card:
  - Plan name
  - Price with /month
  - Feature list with checkmarks
  - CTA button
- Middle card (Business) highlighted/scaled
- Hover: lift and glow effect

### 7. Contact Page

#### Contact Form
- Fields: Name, Email, Phone, Service Type, Message
- Animated input labels
- Submit button with loading state
- Success/error toast notifications
- Backend API integration

#### Contact Info
- Address, Phone, Email
- Social media links
- Animated icons

#### Map Section
- Embedded Google Maps (styled dark)

### 8. Admin Dashboard

#### Login Page
- Email, Password fields
- JWT authentication
- Error handling

#### Dashboard Home
- Stats cards: Total Messages, Portfolio Projects, Views
- Recent messages list
- Quick actions

#### Messages Management
- Table of all contact submissions
- View, delete actions

#### Portfolio Management
- Add new project form
- Edit existing projects
- Delete projects
- Image upload functionality

## Animation Specifications

### Page Transitions
- Fade + slide up on enter
- Exit animation on route change

### Scroll Animations
- Elements fade in from bottom
- Staggered animation for lists
- Parallax on background elements

### Micro-interactions
- Button hover: scale(1.05) + glow
- Card hover: translateY(-10px) + shadow
- Link hover: underline slide from left
- Input focus: border glow

### Loading Screen
- Full screen initial loader
- Cactus logo animation
- Fade out after load

## Backend API Endpoints

### Contact Routes
- POST /api/contact - Submit contact form
- GET /api/contact - Get all messages (admin)
- DELETE /api/contact/:id - Delete message (admin)

### Portfolio Routes
- GET /api/portfolio - Get all projects
- POST /api/portfolio - Add project (admin)
- PUT /api/portfolio/:id - Update project (admin)
- DELETE /api/portfolio/:id - Delete project (admin)

### Auth Routes
- POST /api/auth/login - Admin login
- GET /api/auth/verify - Verify token

## Database Models

### Contact
```
{
  name: String,
  email: String,
  phone: String,
  service: String,
  message: String,
  createdAt: Date
}
```

### Portfolio
```
{
  title: String,
  description: String,
  image: String,
  category: String,
  technologies: [String],
  liveUrl: String,
  createdAt: Date
}
```

### Admin
```
{
  email: String,
  password: String (hashed),
  createdAt: Date
}
```

## Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Acceptance Criteria
1. All pages load without errors
2. Navigation works with smooth transitions
3. All hover effects are visible and smooth
4. Contact form submits and stores data
5. Admin login works with JWT
6. Portfolio CRUD operations functional
7. Fully responsive on all devices
8. Animations are smooth (60fps)
9. Dark theme is consistent throughout
10. All text is readable with proper contrast

