# MediQueue – Tutor Booking System

[![Live Site](https://img.shields.io/badge/Live%20Demo-MediQueue-blue?style=for-the-badge)](https://mediqueue.vercel.app)

**MediQueue** is a modern, full-stack tutor booking web application designed to simplify the tutor selection and booking process. Students can register, log in, browse available tutors across subjects, and book online learning sessions in real time with dynamic slot management and session tokens.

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
   NEXT_PUBLIC_SERVER_URI=http://localhost:5000
   BETTER_AUTH_URL=http://localhost:3000
   MONGO_URI=your_mongodb_connection_string
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.
