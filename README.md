# MediQueue – Tutor Booking System

[![Live Site](https://img.shields.io/badge/Live%20Demo-MediQueue-blue?style=for-the-badge)](https://medi-queue-tutor-booking-system-theta.vercel.app/)

**Live Website URL**: [https://medi-queue-tutor-booking-system-theta.vercel.app/](https://medi-queue-tutor-booking-system-theta.vercel.app/)

**Server API URL**: [https://medi-queue-server-kappa.vercel.app/](https://medi-queue-server-kappa.vercel.app/)

**MediQueue** is a modern, full-stack tutor booking web application where students can register, log in, browse available tutors, and book online learning sessions based on subject and time availability.

## 🌟 Key Features

- 🎓 **Interactive Tutor Discovery**: Browse verified professional tutors in a responsive 3-column card grid with case-insensitive search by tutor name using MongoDB `$regex`.
- 📅 **Date Range Filtering**: Filter tutors by session start date ranges (`$gte` and `$lte`) to find upcoming learning sessions conveniently.
- ⏱️ **Smart Booking System**: Automatic slot availability validation — system prevents overbooking when `totalSlot` reaches 0 or if booking before the session start date, and auto-decrements total slots on booking.
- 🔐 **JWT Token Authentication**: Secure user authentication powered by `better-auth` supporting email/password registration with strict password validation (uppercase, lowercase, min 6 characters) and Google Social Login.
- 📊 **User Dashboards**: Dedicated "My Tutors" management table (with inline edit modal and delete confirmation dialog) and "My Booked Sessions" dashboard with interactive cancellation confirmation.
- 🌗 **Dark / Light Theme**: Built-in theme toggling across the entire application with smooth HeroUI components and Tailwind CSS styling.

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS v4, HeroUI, Framer Motion, Lucide Icons, React Toastify, Swiper
- **Backend**: Express.js 5, Node.js, MongoDB Atlas (Native Node SDK)
- **Authentication**: Better Auth with JWT plugin & MongoDB Adapter

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas Database

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/AbdulJulilShahria/MediQueue-Tutor-Booking-System.git
   cd client\ side
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env.local`:
   ```env
   NEXT_PUBLIC_SERVER_URI=https://medi-queue-server-kappa.vercel.app
   BETTER_AUTH_URL=https://medi-queue-tutor-booking-system-theta.vercel.app
   BETTER_AUTH_SECRET=your_secure_auth_secret
   MONGO_URI=your_mongodb_connection_string
   GOOGLE_CLIENT_ID=your_google_oauth_client_id
   GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
   ```

   For Google OAuth, create a Web application OAuth client in Google Cloud and add:

   - Authorized JavaScript origin: `https://medi-queue-tutor-booking-system-theta.vercel.app`
   - Authorized redirect URI: `https://medi-queue-tutor-booking-system-theta.vercel.app/api/auth/callback/google`

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.
