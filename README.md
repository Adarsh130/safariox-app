# 🌍 SafariOX - Travel Booking Platform

A mobile-first travel booking platform built with React + Vite and Firebase.

## Features

- **Google Authentication** via Firebase Auth
- **User Profiles** stored in Firestore
- **Service Booking** for School Tours, Industrial Visits, Family Tours, and International Tourism
- **My Bookings** view for users to track their bookings
- **Admin Dashboard** with booking management, status updates, and invoice generation
- **Invoice Generation** with print support
- **Mobile-first responsive design**

## Tech Stack

- React + Vite (JavaScript)
- Firebase (Authentication + Firestore)
- React Router DOM
- React Icons
- Plain CSS (mobile-first)

## Setup

### 1. Clone and install dependencies

```bash
npm install
```

### 2. Configure Firebase

Copy `.env.example` to `.env` and fill in your Firebase project credentials:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Firebase Setup

- Enable **Google Sign-In** in Firebase Authentication
- Create a **Firestore** database in production mode
- Add Firestore security rules as needed

### 4. Admin Access

To grant admin access, either:
- Add email to `ADMIN_EMAILS` array in `Navbar.jsx` and `ProtectedRoute.jsx`
- Or set `isAdmin: true` on a user document in Firestore

### 5. Run locally

```bash
npm run dev
```

### 6. Build for production

```bash
npm run build
```

## Project Structure

```
src/
  firebase.js          # Firebase config and exports
  App.jsx              # Main app with routing
  main.jsx             # Entry point
  index.css            # Global styles
  components/
    Navbar.jsx         # Navigation with hamburger menu
    ProtectedRoute.jsx # Auth guards
    ServiceCard.jsx    # Service listing card
    BookingCard.jsx    # Booking summary card
    InvoiceModal.jsx   # Printable invoice modal
  pages/
    Login.jsx          # Google OAuth login
    Profile.jsx        # User profile create/edit
    Home.jsx           # Services landing page
    Booking.jsx        # Booking form
    MyBookings.jsx     # User's booking list
    Admin/
      AdminDashboard.jsx      # Stats overview
      AdminBookings.jsx       # All bookings with filters
      AdminBookingDetail.jsx  # Booking detail + status management
  contexts/
    AuthContext.jsx    # Auth state provider
```
