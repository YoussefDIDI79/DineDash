# Food Delivery Website - Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from premium food delivery platforms (Uber Eats, DoorDash, Deliveroo, Talabat) combined with modern glassmorphism aesthetics and warm, appetizing visual language.

## Core Design Principles
- **Premium Glassmorphism**: Elevated UI with backdrop blur effects and transparency
- **Warm & Appetizing**: Color palette designed to stimulate appetite and create warmth
- **Alive & Dynamic**: Every element should feel interactive and responsive to user actions
- **Immersive Experience**: Combine smooth animations with parallax effects for depth

---

## Color Palette

### Dark Mode (Primary Theme)
- **Primary**: 18 100% 61% (Orange #FF6B35)
- **Secondary**: 47 100% 62% (Gold #FFD23F)
- **Accent**: 355 82% 56% (Red #E63946)
- **Dark Background**: 240 26% 13% (#1A1A2E)
- **Deep Background**: 240 33% 9% (#0F0F1E)
- **Glass Cards**: rgba(255,255,255,0.05) with backdrop-filter: blur(10px)
- **Text Primary**: 0 0% 95%
- **Text Secondary**: 0 0% 70%

### Gradients
- **Hero Background**: Linear gradient from primary to accent (45deg)
- **Card Hovers**: Subtle gradient overlays with primary/secondary colors
- **Button Gradients**: Primary to secondary on interactive elements
- **Offer Banners**: Vibrant multi-color gradients (orange → gold → red)

---

## Typography

### Font Families
- **Headlines**: 'Poppins', sans-serif (600-700 weight)
- **Body**: 'Inter', sans-serif (400-500 weight)
- **Accents**: 'Poppins', sans-serif (500 weight)

### Scale
- **Hero Headline**: 3.5rem (desktop), 2.5rem (mobile), bold
- **Section Headers**: 2.5rem (desktop), 2rem (mobile), semibold
- **Card Titles**: 1.25rem, medium
- **Body Text**: 1rem, regular
- **Captions**: 0.875rem, regular

---

## Layout System

### Spacing Primitives
- **Primary Units**: 4, 8, 12, 16, 24, 32, 48, 64 (Tailwind units)
- **Section Padding**: py-16 to py-24 (desktop), py-12 (mobile)
- **Card Gaps**: gap-6 to gap-8
- **Container**: max-w-7xl with px-4 to px-8

### Grid Systems
- **Features**: 4 columns (lg), 2 columns (md), 1 column (mobile)
- **Restaurants**: Horizontal scroll carousel
- **Trending Dishes**: Masonry grid - 4 columns (lg), 3 (md), 2 (sm), 1 (mobile)
- **Categories**: 6 columns (lg), 4 (md), 3 (sm), 2 (mobile)

---

## Component Specifications

### Navigation Bar
- Sticky header with backdrop blur
- Logo (left), navigation links (center), cart icon with badge counter (right)
- Transforms on scroll: reduce height, increase blur, add shadow
- Dark mode toggle switch
- Shopping cart badge with animated counter

### Hero Section
- **Height**: 90vh minimum with overflow content
- **Background**: Animated gradient with floating food images (parallax effect)
- **Headline**: Typing animation effect on load
- **Search Bar**: Central, glassmorphism style with autocomplete dropdown
- **Filters**: Icon buttons below search (Cuisine, Price, Rating, Delivery Time)
- **CTA Button**: Large, gradient background, pulse animation
- **Floating Elements**: 4-6 food images with subtle float/parallax animations

### Features Section (6-8 Cards)
- **Card Style**: Glassmorphism with backdrop blur
- **Hover Effect**: 3D flip or lift with scale transform
- **Icons**: Large (3rem), gradient colored
- **Features**: Fast Delivery, Live Tracking, Multiple Payments, Best Prices, Quality Guarantee, 24/7 Support, Easy Refunds, Loyalty Rewards
- **Layout**: Grid with equal height cards

### Restaurant Carousel
- **10+ Cards** in horizontal scroll
- **Card Content**: Logo (circular, 80px), name, star rating (animated), cuisine type badge, delivery time icon, minimum order amount
- **Hover State**: Lift effect reveals "Order Now" button overlay
- **Scroll**: Smooth infinite scroll with navigation arrows
- **Auto-advance**: Optional auto-scroll with pause on hover

### Trending Dishes Grid
- **Masonry Layout** with staggered heights
- **Card Design**: Food image (large, lazy loaded), dish name, restaurant name (secondary text), price (bold), discount badge (top-right corner)
- **Heart Icon**: Favorite button with fill animation
- **Add to Cart**: Button appears on hover with slide-up animation
- **Filter Tabs**: All, Pizza, Burgers, Sushi, Desserts, Drinks, Salads, Pasta (sticky on scroll)
- **Sort Options**: Price, Rating, Popularity

### How It Works Timeline
- **4 Steps**: Browse Menu → Select Items → Secure Payment → Enjoy Food
- **Design**: Horizontal timeline with connecting gradient line
- **Step Circles**: Numbered circles (gradient background), 4rem diameter
- **Icons**: Animated on scroll (fade in with slight bounce)
- **Descriptions**: Below each step

### Categories Section
- **12+ Circular Icons**: Italian, Chinese, Indian, Mexican, Japanese, Arabic, Fast Food, Healthy, Seafood, Desserts, Breakfast, BBQ
- **Size**: 100px diameter circles
- **Hover**: Rotate or zoom effect with color shift
- **Active State**: Gradient border highlight
- **Click**: Filters restaurant list

### Special Offers Banner
- **Slider Carousel**: 3-5 promotional banners
- **Content**: Large headline, discount percentage, countdown timer, CTA button
- **Design**: Vibrant gradients, bold typography
- **Badges**: "30% OFF", "Buy 1 Get 1", "Free Delivery", "New User Offer"
- **Timer**: Animated countdown (hours:minutes:seconds)

### Testimonials Carousel
- **Card Design**: Quote marks, review text, 5-star rating (animated stars), customer photo (circular avatar), name, location
- **Layout**: 3 cards visible (desktop), 1 card (mobile)
- **Animation**: Auto-play slider with smooth transitions
- **Navigation**: Dots below, arrows on sides

### Mobile App Section
- **Split Layout**: Phone mockup (left/right 50%), benefits list (opposite side)
- **Mockup**: Floating device with screen animation showing app interface
- **Download Buttons**: App Store and Google Play with brand styling
- **QR Code**: For quick mobile download
- **Benefits**: 5-6 bullet points with icons

### Newsletter Section
- **Headline**: "Get 20% OFF on Your First Order"
- **Design**: Gradient background with food pattern overlay (low opacity)
- **Email Input**: Large, glassmorphism style with icon
- **Subscribe Button**: Gradient with hover animation
- **Promise**: "No spam, unsubscribe anytime"

### Footer
- **4 Columns**: About Us, Quick Links, Contact Info, Social Media
- **About**: Brand description, mission statement
- **Quick Links**: Home, Restaurants, Cuisines, Offers, Help, Careers
- **Contact**: Address with location icon, phone, email, business hours
- **Social Media**: Icon links (Instagram, Facebook, Twitter, LinkedIn) with hover effects
- **Payment Icons**: Visa, Mastercard, PayPal, Apple Pay, Google Pay
- **Bottom Bar**: Copyright, Privacy Policy, Terms, Language Selector

---

## Interactive Features

### Modals & Overlays
- **Restaurant Details**: Full menu, photos gallery, reviews, delivery info
- **Dish Details**: Large image, description, ingredients, nutritional info, customization options
- **Cart Drawer**: Slide from right with item list, quantity controls, subtotal, checkout button
- **Order Tracking**: Real-time simulation with map and status updates

### Micro-Interactions
- **Add to Cart**: Button transforms to checkmark, cart badge animates
- **Favorite**: Heart fills with color pulse
- **Notifications**: Toaster from top-right (success, error, info)
- **Loading States**: Skeleton loaders with shimmer effect
- **Empty States**: Friendly illustrations with call-to-action

### Animations (Scroll-Based)
- **Fade In**: Elements fade in when entering viewport
- **Slide**: From left/right based on position
- **Scale**: Cards scale up on hover
- **Parallax**: Background elements move slower than foreground
- **Float**: Subtle up/down motion on food images
- **Gradient Shift**: Animated gradient backgrounds

---

## Images

### Hero Section
- **Large Hero Background**: Abstract food photography or gradient with overlay (full viewport width, 90vh height)
- **Floating Food Images**: 4-6 high-quality food photos (transparent PNG) - burger, pizza slice, sushi, dessert - positioned around hero content with parallax effect

### Restaurant Cards
- **Restaurant Logos**: Circular, 80x80px, each restaurant's branding

### Trending Dishes
- **Food Photography**: High-quality dish images, 400x300px minimum, various cuisines

### Mobile App Section
- **Phone Mockup**: Modern smartphone showing app interface with animated screen

### Category Icons
- **Cuisine Icons**: Stylized vector icons for each category (Italian, Chinese, etc.)

### Testimonial Avatars
- **Customer Photos**: Circular headshots, 60x60px

---

## Responsive Behavior

### Breakpoints
- **Mobile**: < 640px - Single column, stacked sections, hamburger menu
- **Tablet**: 640-1024px - 2-column grids, condensed spacing
- **Desktop**: > 1024px - Full multi-column layouts, generous spacing

### Key Adaptations
- Hero headline size reduces, search bar full width on mobile
- Restaurant carousel becomes vertical scroll
- Categories reduce from 6 to 3 to 2 columns
- Footer stacks to single column
- Modals become full-screen on mobile

---

## Functional Requirements

### Cart System
- Add/remove items with quantity selector
- Real-time price calculation
- Persistent storage (localStorage)
- Badge counter animation on updates

### Search & Filter
- Real-time search with debounce
- Multi-filter support (cuisine, price range, rating, delivery time)
- Sort by price, rating, popularity, delivery time
- Visual filter chips showing active filters

### Wishlist/Favorites
- Heart icon toggle
- Stored in localStorage
- Dedicated favorites page
- Sync with cart functionality

### Dark/Light Mode
- Toggle switch in navigation
- Smooth color transitions
- Persistent preference (localStorage)
- Adjust all color values proportionally

This design creates a premium, immersive food delivery experience that combines modern aesthetics with exceptional usability and interactivity.