import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'syfters',
    name: 'Syfters Real Estate',
    summary:
      'A multi-tenant property marketplace and agency management platform for discovering, renting and selling homes across The Gambia.',
    discipline: 'Web app',
    role: 'Full-stack developer',
    year: '2026',
    challenge:
      'Property agencies were coordinating listings, viewings, leases, tenants, maintenance and finances across separate tools, while buyers and renters had no single trusted place to search verified homes. The platform also needed to serve agencies, agents and clients from one codebase without leaking one company’s records into another.',
    approach:
      'I built the app in Next.js App Router with TypeScript, Tailwind and route handlers backed by Prisma/PostgreSQL, using TanStack Query for data fetching. It combines a public marketplace with search filters, map view, reviews and blog with role-scoped dashboards for super admins, agency admins, staff and clients. Agencies manage properties, bookings, leases with proration and renewals, maintenance, finance and messaging, while super admins manage companies, platform settings and Wave subscription payments through signed, idempotent webhooks. Public pages include metadata, JSON-LD and a live sitemap.',
    heading: 'Marketplace front door, agency back office',
    decisions: [
      [
        'Scope every query in the API',
        'Role and company are resolved from the session, so admins see only their agency, staff only their assigned records and clients only their own data; related IDs are re-validated on every write and route guards remain UX only.',
      ],
      [
        'Keep REST the source of truth for realtime',
        'Route handlers persist writes first, then emit lightweight Socket.IO hints to user rooms; the browser patches its TanStack Query cache, so live messaging and booking updates never become a second source of truth.',
      ],
    ],
    image: '/projects/syfters.png',
    imageNote: 'FIG. 01 / MARKETPLACE OVERVIEW',
    url: 'https://syfters1.com',
  },
  {
    id: 'farm-erp',
    name: 'Farm ERP',
    summary:
      'A multi-tenant farm management platform with a national agriculture layer for registering farmers, monitoring production and reporting across The Gambia.',
    discipline: 'Web app',
    role: 'Full-stack developer',
    year: '2026',
    challenge:
      'Individual farms managed livestock, crops, poultry, inventory and finances in one system, but the Ministry of Agriculture had no way to see national or regional production without tapping into private farm records.',
    approach:
      'I built the admin app in React, TypeScript, Vite and Tailwind against an Express and Prisma/PostgreSQL API, with every operational record scoped to its farm. On top of that I added NAMIS: government roles with enforced national, regional and district scopes, read-only analytics and map views, farmer onboarding that atomically creates a farm, user and farmer profile, geography management, PDF/Excel report exports, and an append-only audit log.',
    heading: 'Farm-level tools, national-scale oversight',
    decisions: [
      [
        'Enforce scope in the backend',
        'Region and district limits are resolved and validated in middleware and services, so frontend route guards only improve the experience and cannot be bypassed.',
      ],
      [
        'Aggregate instead of exposing tenant rows',
        'Government users get dedicated read-only analytics services over existing tables, with no duplicated operational data and missing values shown as “not recorded” rather than estimated.',
      ],
    ],
    url: 'https://farm-erp-two.vercel.app',
    image: '/projects/farm-erp.png',
    imageNote: 'FIG. 01 / LOGIN',
  },
  {
    id: 'turfaura',
    name: 'TurfAura',
    summary:
      'A football pitch booking marketplace for The Gambia where players find a pitch and request a slot without an account, and owners manage availability, bookings and fees from one place.',
    discipline: 'Web & mobile app',
    role: 'Full-stack developer',
    year: '2026',
    challenge:
      'Pitch owners were coordinating bookings manually over WhatsApp with no shared view of availability, while players had no simple way to see which pitches were free. The product needed account-free booking for customers, a management dashboard for owners and a mobile app for new-booking alerts without duplicating business rules or allowing two customers to claim the same slot.',
    approach:
      'I built the marketplace and owner dashboard in Next.js App Router with React, TypeScript, Tailwind and Prisma/PostgreSQL, alongside a self-hosted Express and PostgreSQL API and an Expo React Native app. Customers search by area, pitch type, price and date/time, request a slot and track it through a short reference link with no sign-up or in-app payment. Owners approve bookings and manage pitches, photos, pricing, blocked slots and recurring availability from the dashboard, while the mobile app receives live booking updates and Expo push notifications.',
    heading: 'Account-free bookings, race-safe scheduling',
    decisions: [
      [
        'Keep booking rules in one API',
        'Availability, pricing, expiry and booking transitions are implemented once in an Express service layer shared by the web and mobile clients, so neither client can drift from the rules that guard the calendar.',
      ],
      [
        'Let the database settle collisions',
        'A Postgres EXCLUDE constraint makes double-booking impossible at the database level: concurrent requests race against the constraint rather than read-then-write checks, and the losing request gets a clean slot-taken response.',
      ],
    ],
    image: '/projects/turfaura.png',
    imageNote: 'FIG. 01 / PITCH MARKETPLACE',
    url: 'https://turfaura-edif.vercel.app/',
  },
  {
    id: 'dinehub',
    name: 'DineHub',
    summary:
      'A multi-tenant restaurant platform with QR table ordering, live kitchen and order updates, and a back office for menus, staff, inventory, expenses and reports.',
    discipline: 'Web app',
    role: 'Full-stack developer',
    year: '2025',
    challenge:
      'Restaurants needed a way for guests to browse the menu and order from their table without downloading an app, while owners still needed control over when tables accept orders, which staff can see what, and how orders move from kitchen to bill. Each restaurant also had to keep its menu, staff, tables and reports isolated from every other tenant.',
    approach:
      'I built the platform in Next.js with TypeScript, Tailwind, Prisma/PostgreSQL and a custom Node server with Socket.IO. Guests scan a permanent table QR, browse the menu and place an order that is accepted only while staff have an open table session; order, status and payment changes push live to customer and restaurant rooms. A role-based admin covers menus, orders, tables, staff, transactions, inventory, suppliers, waste, expenses and reports, with superadmin tools for onboarding and managing restaurants.',
    heading: 'QR ordering with live kitchen operations',
    decisions: [
      [
        'Gate ordering with table sessions',
        'A permanent table QR only identifies the table; customers can order only while staff have opened a session, and per-device tokens are revoked when the table closes or the bill is settled.',
      ],
      [
        'Keep realtime rooms tenant-scoped',
        'Socket.IO rooms separate staff-only restaurant updates from public order and table status rooms, so every client gets live updates without cross-tenant leaks.',
      ],
    ],
    url: 'https://chopsass.onrender.com/',
    image: '/projects/dinehub.png',
    imageNote: 'FIG. 01 / QR ORDERING PLATFORM',
  },
  {
    id: 'amadeo-shoes',
    name: 'Amadeo Shoes',
    summary:
      'A shoe storefront and admin workspace with product browsing, cart, Supabase auth and storage, order and message management, plus an Amazon affiliate buy option.',
    discipline: 'Web app',
    role: 'Full-stack developer',
    year: '2025',
    challenge:
      'A small shoe brand needed a storefront that could sell directly from its own catalogue while also letting customers buy some items through Amazon. The admin side had to manage products, orders, customer questions and revenue without requiring a separate back-office tool.',
    approach:
      'I built the store and admin in Next.js App Router with TypeScript, Tailwind, Prisma/PostgreSQL and Supabase. The storefront includes product listing, product detail pages, cart state and an Amazon buy button that redirects to an affiliate link. The admin area includes dashboard stats and revenue charts, product creation, order views and a threaded message inbox. The Prisma schema covers products, categories, orders, order items, reviews, messages and customers.',
    heading: 'Direct storefront with Amazon fallback and admin tools',
    decisions: [
      [
        'Support two purchase paths on one product',
        'Products can carry an Amazon ASIN and URL, so the storefront can either add an item to the cart or hand the customer off to Amazon without duplicating catalogue entries.',
      ],
      [
        'Keep admin messaging in the same schema',
        'Customer contact messages, replies and status sit alongside orders and products, giving the admin one place to follow up on sales and questions.',
      ],
    ],
    url: 'https://amadeo-shoes.vercel.app',
    image: '/projects/amadeo-shoes.png',
    imageNote: 'FIG. 01 / STOREFRONT',
  },
  {
    id: 'quran-okasha',
    name: 'Quran App ',
    summary:
      'A Quran and prayer companion mobile app built around recitations by Muhammed Okasha Badjie, with reading, background audio, offline downloads, prayer times, tafsir and daily tools.',
    discipline: 'Mobile app',
    role: 'Full-stack developer',
    year: '2026',
    challenge:
      'Listeners wanted a simple way to follow Muhammed Okasha Badjie’s recitations and keep up with daily worship without jumping between separate Quran, prayer-time and study apps. The app also needed a way to add reciters, tafsir and audio links over time without shipping a new build to the app stores.',
    approach:
      'I built the app in Expo and React Native with Expo Router and TypeScript, backed by TanStack Query and expo-audio. The home screen shows the Hijri date, next-prayer countdown, daily prayer times and an opening streak; the Quran tab combines 114-surah reading with reciter audio, playback controls and offline downloads. Tafsir, Hadith, Tasbi, Qibla, Zakat and Dawah screens extend the experience, while a small Next.js admin commits reciter, scholar and tafsir content to JSON files on GitHub, which the app fetches and caches through jsDelivr with bundled fallbacks.',
    heading: 'Daily worship and recitations in one app',
    decisions: [
      [
        'Treat content as data, not releases',
        'Reciters, their available surahs and audio URLs live in versioned JSON files served through jsDelivr, so adding Muhammed Okasha Badjie’s next surah is a content update rather than an app-store release; offline downloads keep playback working without a connection.',
      ],
      [
        'Keep playback global across screens',
        'A single audio provider wraps the router, holding the active reciter, surah queue and playback state while screens come and go; tafsir uses the same controller with its own ordered item list and stable download keys.',
      ],
    ],
    image: '/projects/quran-okasha.png',
    imageNote: 'FIG. 01 / PRAYER TIMES & QURAN',
    url: 'https://github.com/mahad8v/Muhammed-Okasha',
  },
  {
    id: 'portfolio-v1',
    name: 'Portfolio v1',
    summary:
      'My first personal portfolio: a responsive single-page site built with HTML, Sass and vanilla JavaScript, featuring animated sections, project modals and a mobile menu.',
    discipline: 'Web app',
    role: 'Designer & developer',
    year: '2020',
    challenge:
      'I wanted a home on the web that presented my services, skills and early projects the way I wanted, and that worked on both desktop and mobile. At the time I was learning front-end development, so building it from scratch meant working through layout, responsive breakpoints and interaction without a framework.',
    approach:
      'I designed and built the site with semantic HTML, Sass compiled with node-sass, and vanilla JavaScript. The page is a set of full-width sections for services, about, skills, projects and contact, with a CSS-driven modal for each project card, an animated hamburger navigation for small screens, SVG icons and custom CSS keyframes for section entrances. Project cases open in a modal overlay and the layout was refined by hand across screen sizes.',
    heading: 'A hand-built brand and project showcase',
    decisions: [
      [
        'Keep project details in-page',
        'Each project card opens its own modal with imagery and case notes, keeping the project grid fast to scan while keeping detail one click away.',
      ],
      [
        'Handle navigation and motion without libraries',
        'Sass variables and mixins keep breakpoints and animations consistent, and a small vanilla JavaScript file manages the mobile menu and modal state with no dependency overhead.',
      ],
    ],
    image: '/projects/portfolio-v1.png',
    imageNote: 'FIG. 01 / PORTFOLIO V1 HOME',
    url: 'https://mahad8v.github.io/muhammed-portfolio/',
  },
];
