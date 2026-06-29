# DishDraft: Technical Implementation Plan

Welcome to the architectural and implementation plan for **DishDraft**, a comprehensive food, recipe, and nutrition platform powered by the Spoonacular API.

This document outlines the technology stack, system architecture, development roadmap, and UI/UX strategy required to build a scalable, secure, and visually stunning application.

## User Review Required

> [!IMPORTANT]
> Please review the updated plan below which incorporates your feedback on using local storage for the MVP, using Tailwind v4, utilizing your existing 3D models, and prioritizing a mobile-first design.

---

## Deliverable 1: Tech Stack Analysis

### Framework: Next.js (App Router) vs Vite
You asked: *"Don't we just use Spoonacular API key in the env file normally and use vite, why do we need a separate backend or next.js?"* and *"you mean when i deploy in vercel with vite and adding the key to the env ? in dev we can simply add it to .gitingore"*

**The Answer:** Adding `.env` to `.gitignore` keeps your key safe on GitHub, but it **does not keep it safe in the browser**. 

Because Vite is a purely client-side framework, when you use a variable like `VITE_SPOONACULAR_API_KEY`, Vite takes the actual text of your key and hardcodes it into the JavaScript bundle sent to the user. When the user's browser makes the request to Spoonacular, the key is attached to that request. Anyone using your app (in dev or deployed on Vercel) can simply right-click, open Developer Tools, go to the Network tab, and copy your API key from the request headers or URL.

A backend (like Next.js Route Handlers) solves this because the browser *never talks to Spoonacular*. The browser talks to your Next.js server, and the Next.js server talks to Spoonacular. The key stays on the server and is never sent to the user's browser. Next.js gives you both the React frontend and this secure backend in one project.

### State Management & Data Fetching
- **TanStack Query (React Query):** This is non-negotiable for this app. It will handle all client-side fetching from our Next.js proxy. It provides aggressive caching, deduplication, and stale-time management, which is critical for minimizing Spoonacular API calls and avoiding rate limits.
- **Zustand:** For global UI state (e.g., "Is the mobile menu open?", "What is currently in the shopping cart?"). It is lightweight and pairs perfectly with React Three Fiber.
- **Local Storage:** For the MVP, all user data (saved meal plans, customized shopping lists) will be saved in Local Storage. We will introduce a Supabase Auth & Database phase later.

### 3D & Styling
- **Three.js & React Three Fiber (R3F):** For the interactive landing page. We will use the `fried knuckle and vegtables` object (from your `public` folder) as the primary floating, mouse-reactive 3D element. We can also experiment with the `kitchen bot` later.
- **Tailwind CSS v4:** We will use the latest version of Tailwind for the Bento-box UI, configuring a custom color palette centering on deep greens and clean whites.

---

## Deliverable 2: Architecture & Security

To account for scalability and API rate limiting, the architecture will utilize a **BFF (Backend-For-Frontend) pattern**.

### Secure API Interaction Flow
1. **Client Request:** The React frontend requests data from our internal Next.js API (e.g., `GET /api/recipes/search?query=pasta`).
2. **Next.js Proxy:** The Next.js Route Handler intercepts this request.
3. **Cache Check:** The server checks if this exact query exists in a caching layer. If yes, it returns the cached data instantly (0 API credits used).
4. **Spoonacular Request:** If not cached, the server attaches the `SPOONACULAR_API_KEY` (stored safely in `.env.local`) and makes the request to Spoonacular.
5. **Response & Cache:** The server receives the data, caches it for future identical requests, and sends it back to the client.

---

## Deliverable 3: Development Roadmap

The project will be built in vertical slices to ensure functional deliverables at the end of each phase. This roadmap strictly adheres to the provided feature list (excluding Wine Pairing and AI Chatbots).

### Phase 1: Foundation & 3D Landing Page
- Initialize Next.js project with Tailwind CSS v4, TypeScript, and Zustand.
- Configure the design system (color tokens: dark green `#004D40`, clean white, soft gray).
- Set up React Three Fiber canvas for the landing page.
- Implement the `fried knuckle and vegtables` 3D model with mouse-reactive interactivity.

### Phase 2: Core Recipes & Ingredients
- Build the secure Next.js API proxy structure.
- **Recipes & Cooking:** Implement Complex Search, Find by Ingredients ("Pantry chef"), Find by Nutrients, Bulk Info, Similar/Random Recipes, Autocomplete, Extract from URL, Analyze Instructions, and Recipe Cards.
- **Ingredients & Pantry:** Implement Ingredient Information, Autocomplete, Substitutes (string/ID), and Amount computation.

### Phase 3: Nutrition & Diet Integration
- **Nutrition & Diet:** Implement Guess Nutrition by Dish Name, Recipe Nutrition Widget (HTML/JSON), Ingredient-to-Grocery Product mapping, Equipment Widget, and Price Breakdown Widget.

### Phase 4: Meal Planning & Grocery
- **Meal Planning:** Build UI for Generate Meal Plan, Templates, Adding Items, Daily/Weekly schedules, and Shopping List generation. Implement Local Storage persistence for the MVP.
- **Grocery Products:** Implement Packaged Food Search, UPC Barcode Scanning (using device camera), and Product Information.

### Phase 5: Menu Items (Restaurants)
- **Menu Items:** Integrate Restaurant Dish Search, Menu Item Information, and Autocomplete.
- Final UI polish, micro-animations (Framer Motion), and performance auditing.

### Phase 6: Future Expansion (Post-MVP)
- **Supabase Integration:** Migrate Local Storage data to Supabase Postgres.
- **Authentication:** Add user login/signup flows via Supabase Auth.

---

## Deliverable 4: UI/UX Guidance

Managing a massive feature set requires strict organizational principles, built with a **Mobile-First Responsive Design** approach.

### Aesthetic: "Fresh & Clean"
- **Color Palette:** Use Dark Green as a primary accent to convey health and freshness. Use stark white for backgrounds and light gray for inactive elements to keep the interface sanitary and uncluttered.
- **Bento Box UI:** Utilize CSS Grid/Tailwind v4 to create distinct, rounded-corner cards (bento boxes) with subtle drop shadows. This compartmentalizes information visually. On mobile, these boxes stack elegantly into a single column.

### Navigation Strategy (Mobile-First)
- **Bottom Tab Bar (Mobile) / Sidebar (Desktop):** Core navigation (Dashboard, Recipes, Meal Plan, Grocery, Pantry) must be thumb-accessible at the bottom of the screen on mobile devices. On desktop, this shifts to a clean sidebar.
- **Progressive Disclosure:** Do not show every feature on the dashboard. The dashboard should consist of overview Bento boxes (e.g., "Today's Macros", "Next Meal", "Pantry Low Stock"). Tapping a box expands it or navigates to a dedicated page for that feature.
- **Search as Primary UX:** Given the vast amount of data, a unified, omni-present Command Menu / Search Bar should be the fastest way to navigate and find specific items on both mobile and desktop.
