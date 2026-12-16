# 🏡 Atithi — Verified Homestay & Travel Guide Platform

> **Atithi** is a mobile-first travel platform where travelers can book **physically verified homestays** and, after booking, get access to a curated **local travel guide** for their destination.

The goal is to make travel in smaller cities and offbeat destinations more **trustworthy, simple, and local**.

---

## 📌 Project Status

**Current Phase:** Phase 1 — Core Platform Development
**Current Module:** Module 9 — AI Travel Assistant
**Next Module:** Module 10 — Reviews, Ratings & Trust System

### Current Development Snapshot

```text
Modules 1–6  → Core platform + booking + payment       ✅
Module 7     → Travel Guide Engine                      ✅
Module 8     → Smart Travel Guide / Personalization    ✅
Module 9     → AI Travel Assistant                     ✅
Next         → Reviews, Ratings & Trust System         ⏳
```

### Overall Progress

| Module                     | Status      |
| -------------------------- | ----------- |
| Project Setup              | ✅ Completed |
| Frontend Setup             | ✅ Completed |
| Backend Setup              | ✅ Completed |
| MongoDB Integration        | ✅ Completed |
| Authentication             | ✅ Completed |
| Role-Based Access          | ✅ Completed |
| Homestay Management        | ✅ Completed |
| Admin Verification         | ✅ Completed |
| Explore & Homestay Details | ✅ Completed |
| Booking Engine             | ✅ Completed |
| Availability Checking      | ✅ Completed |
| Booking Cancellation       | ✅ Completed |
| Traveler Bookings          | ✅ Completed |
| Host Bookings              | ✅ Completed |
| Payment Gateway            | ✅ Implemented |
| Travel Guide               | ✅ Implemented |
| Guide Unlock After Booking | ✅ Implemented |
| Smart Personalization      | ✅ Implemented |
| AI Travel Assistant        | ✅ Implemented |
| Notifications              | ⏳ Upcoming  |
| Production Deployment      | ⏳ Upcoming  |

---

# 🎯 Core Idea

Atithi combines:

```text
Verified Homestays
        +
Booking System
        +
Local Travel Guides
        =
Complete Local Travel Experience
```

### How Atithi Works

```text
Traveler
   ↓
Explore Verified Homestays
   ↓
Select Homestay
   ↓
Check Availability
   ↓
Book Stay
   ↓
Complete Payment
   ↓
Booking Confirmed
   ↓
Travel Guide Unlocked
   ↓
Explore Local Places
```

---

# 👥 User Roles

Atithi has three main user roles.

## 1. Traveler

Travelers can:

* Register and login
* Explore verified homestays
* View homestay details
* Check availability
* Select dates
* Select number of guests
* Create bookings
* View their trips
* View booking details
* Cancel bookings
* Access travel guides after booking

---

## 2. Host

Hosts can:

* Register and login
* Add homestays
* Add property details
* Add location
* Set pricing
* Add amenities
* Submit property for verification
* View booking requests
* View traveler information
* Manage their properties

---

## 3. Admin

Admins can:

* View submitted homestays
* Verify homestays
* Reject homestays
* Manage platform data
* Monitor users and bookings

---

# 🏗️ Project Architecture

Atithi uses a separate frontend and backend architecture.

```text
Atithi/
│
├── frontend/
│
└── backend/
```

### Frontend

```text
React.js
JavaScript
Tailwind CSS
React Router
Axios
```

### Backend

```text
Node.js
Express.js
MongoDB
Mongoose
JWT
bcrypt
Razorpay
```

---

# 📁 Project Structure

## Frontend

```text
frontend/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── BookingCard.jsx
│   │   ├── PaymentButton.jsx
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Explore.jsx
│   │   ├── HomestayDetails.jsx
│   │   ├── TravelerDashboard.jsx
│   │   ├── MyBookings.jsx
│   │   ├── BookingConfirmation.jsx
│   │   ├── TravelGuides.jsx
│   │   ├── TravelGuideDetails.jsx
│   │   ├── AdminGuides.jsx
│   │   ├── HostDashboard.jsx
│   │   ├── HostBookings.jsx
│   │   └── ...
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── bookingApi.js
│   │   ├── paymentApi.js
│   │   └── guideApi.js
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   └── App.jsx
│
└── package.json
```

---

## Backend

```text
backend/
│
├── src/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── homestayController.js
│   │   ├── adminController.js
│   │   ├── bookingController.js
│   │   ├── paymentController.js
│   │   └── guideController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Homestay.js
│   │   ├── Booking.js
│   │   └── Guide.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── homestayRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── guideRoutes.js
│   │
│   └── utils/
│       ├── bookingId.js
│       └── dateUtils.js
│
├── .env
├── package.json
└── server.js
```

---

# 🔐 Important Coding Rule

The entire Atithi project uses **ES Modules**.

### ✅ Use

```javascript
import express from "express";
```

```javascript
export default router;
```

```javascript
export const login = async () => {};
```

### ❌ Never use

```javascript
require();
```

```javascript
module.exports = {};
```

### Import extensions

Use `.js` extensions for JavaScript imports:

```javascript
import Booking from "../models/Booking.js";
```

This rule applies to all future Atithi code.

---

# 🔑 Authentication

Authentication has been implemented using:

```text
JWT
+
bcrypt
+
Role-Based Authorization
```

### Authentication Flow

```text
Register
   ↓
Password Hash
   ↓
MongoDB
   ↓
Login
   ↓
JWT Token
   ↓
Frontend Session
   ↓
Protected Routes
```

---

# 👤 Role-Based Access

Atithi supports:

```text
traveler
host
admin
```

Example:

```text
Traveler
   ↓
Can book homestays

Host
   ↓
Can add/manage homestays

Admin
   ↓
Can verify homestays
```

Protected backend routes use:

```javascript
protect
```

and:

```javascript
authorize("traveler")
```

or:

```javascript
authorize("host")
```

or:

```javascript
authorize("admin")
```

---

# 🏠 Homestay Module

The Homestay module allows hosts to submit properties.

A homestay contains information such as:

```text
Name
Description
Location
Price per Night
Maximum Guests
Amenities
Images
Host
Verification Status
Active Status
```

### Verification Flow

```text
Host Creates Homestay
        ↓
Pending
        ↓
Admin Reviews
        ↓
   ┌────┴────┐
   ↓         ↓
Verified   Rejected
   ↓
Visible to Travelers
```

Only verified and active homestays can be booked.

---

# 🔎 Explore Module

Travelers can:

* Browse available verified properties
* View property cards
* Open property details
* See pricing
* See location
* See amenities
* Start the booking process

The platform only exposes properties that have passed verification.

---

# 📅 Booking Engine

The booking engine is currently implemented.

### Booking Flow

```text
Homestay Details
      ↓
Select Check-in
      ↓
Select Check-out
      ↓
Select Guests
      ↓
Check Availability
      ↓
Calculate Price
      ↓
Create Booking
      ↓
Booking Confirmation
```

---

# 🗓️ Availability System

The backend checks for overlapping bookings.

Example:

```text
Existing Booking
10 Aug → 15 Aug

New Booking
12 Aug → 17 Aug

Result:
❌ Not Available
```

But:

```text
Existing Booking
10 Aug → 15 Aug

New Booking
15 Aug → 18 Aug

Result:
✅ Available
```

The availability check happens on the **backend**, not only on the frontend.

---

# 💰 Booking Price Calculation

Current calculation:

```text
Price per Night
       ×
Number of Nights
       =
Subtotal
```

Then:

```text
Subtotal × 5%
=
Atithi Platform Fee
```

Finally:

```text
Subtotal + Platform Fee
=
Total Amount
```

### Example

```text
₹2,000 / night
3 nights

₹2,000 × 3
= ₹6,000

Platform Fee
= ₹300

Total
= ₹6,300
```

---


---

# 💳 Payment Module

Module 6 adds Razorpay test-mode payment processing and server-side payment verification.

### Payment Flow

```text
Create Booking
      ↓
pending_payment
      ↓
Create Razorpay Order
      ↓
Razorpay Checkout
      ↓
Payment
      ↓
Server-side Signature Verification
      ↓
Payment Verified
      ↓
paymentStatus = paid
status = confirmed
```

### Payment Features

* Razorpay integration
* Test-mode configuration
* Server-side Razorpay order creation
* Amount calculated from the database
* INR amount converted to paise
* Razorpay order ID stored with booking
* Payment ID stored after successful payment
* Signature stored for verification/audit
* HMAC-SHA256 signature verification
* Failed payment handling
* Booking confirmation after verified payment
* Payment button in the booking confirmation page
* Payment status displayed in My Trips

### Important Security Rules

* `RAZORPAY_KEY_SECRET` remains on the backend only.
* The frontend sends only the booking ID when requesting an order.
* The backend reads the payable amount from MongoDB instead of trusting a frontend amount.
* Payment is not considered successful until the backend verifies the Razorpay signature.
* Razorpay webhook support is planned for production hardening because browser callbacks alone are not sufficient for reliable fulfillment.

### Payment Environment Variables

```env
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_test_secret

OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=your_selected_openai_model
```

Never commit real secrets to GitHub.


---

# 🗺️ Module 7 — Travel Guide Engine

Module 7 implements Atithi's core differentiator: a curated local travel guide that becomes available to travelers after they have a **confirmed and paid Atithi booking** in the destination.

### Travel Guide Flow

```text
Confirmed Booking
      ↓
Destination Detected
      ↓
Guide Access Checked
      ↓
Guide Unlocked
      ↓
SEE / EAT / DO
      ↓
Story
      ↓
What To Do
      ↓
Where To Go Next
```

### Guide Data Model

Each destination guide contains:

```text
Destination
City
State
Country
Title
Subtitle
Introduction
Cover Image
Estimated Duration
Published Status
```

Each guide place can contain:

```text
Name
Category
Short Description
Story
What To Do
Next Stop
Address
Images
Latitude / Longitude
Estimated Time
Best Time
Entry Fee
Mood
Tags
Display Order
Active Status
```

### Guide Categories

```text
SEE
EAT
DO
```

### Guide Access Rule

A traveler can access the full guide only when:

```text
Traveler
+
Confirmed Booking
+
Paid Booking
+
Matching Destination
=
Guide Unlocked
```

If the traveler has no qualifying booking, the backend returns:

```text
GUIDE_LOCKED
```

The authorization check is performed on the backend; the frontend cannot unlock the guide by itself.

### Module 7 Backend

New files:

```text
backend/
│
├── src/
│   ├── controllers/
│   │   └── guideController.js
│   ├── models/
│   │   └── Guide.js
│   └── routes/
│       └── guideRoutes.js
│
└── scripts/
    └── seedGuide.js
```

### Module 7 Frontend

New files:

```text
frontend/
│
└── src/
    ├── pages/
    │   ├── TravelGuides.jsx
    │   ├── TravelGuideDetails.jsx
    │   └── AdminGuides.jsx
    │
    └── services/
        └── guideApi.js
```

### Guide APIs

```text
GET    /api/guides
GET    /api/guides/my
GET    /api/guides/destination?city=<city>&state=<state>
GET    /api/guides/:id

POST   /api/guides
PUT    /api/guides/:id
DELETE /api/guides/:id
```

### Traveler Guide Experience

```text
My Trips / Dashboard
        ↓
Travel Guides
        ↓
Destination Guide
        ↓
Everything | See | Eat | Do
        ↓
Guide Place
        ↓
The Story
        ↓
What To Do
        ↓
Where To Go Next
```

### Admin Guide Management

Admins can create a guide with:

```text
Destination details
+
Introduction
+
Cover image
+
Guide places
+
Category
+
Story
+
Activities
+
Next stop
+
Timing
+
Best time
+
Address
```

### Development Seed

A development seed script is available:

```bash
npm run seed:guide
```

The seed creates an example Ayodhya guide for testing the complete booking → payment → guide-unlock flow.

### Module 7 Security Principle

The frontend never decides whether a traveler owns guide access.

The backend verifies:

```text
JWT
 ↓
Traveler identity
 ↓
Confirmed booking
 ↓
Paid booking
 ↓
Homestay destination
 ↓
Guide destination
```

Only then is the complete guide content returned.




# 🤖 Module 9 — AI Travel Assistant

Module 9 adds a conversational AI layer on top of Atithi’s verified travel guides and personalization system. Travelers with a qualifying confirmed and paid booking can ask natural-language questions and receive itinerary guidance based only on verified Atithi guide data.

### Flow
```text
Traveler → JWT → Booking/Guide Access Check → Verified Guide Data
        → Recommendation Engine → OpenAI → Structured Response
        → Chat + Personalized Itinerary
```

### Backend
```text
backend/src/controllers/assistantController.js
backend/src/models/Conversation.js
backend/src/routes/assistantRoutes.js
backend/src/services/assistantService.js
```

### Frontend
```text
frontend/src/pages/TravelAssistant.jsx
frontend/src/components/ChatMessage.jsx
frontend/src/components/ChatInput.jsx
frontend/src/components/AssistantItinerary.jsx
frontend/src/services/assistantApi.js
```

### APIs
```text
POST /api/assistant/chat
GET  /api/assistant/conversation/:conversationId
```

### AI Rules
- Use only verified Atithi guide data supplied by the backend.
- Do not invent attractions, prices, hours, addresses, distances, or travel times.
- Respect traveler time, mood, interests, and itinerary preferences.
- Return structured AI output for predictable frontend behavior.
- Keep OpenAI credentials on the backend.

### Conversation Persistence
Conversations store traveler, guide, destination, messages, last preferences, and last itinerary so a traveler can continue a conversation after refresh.

### Module 9 Status
```text
Backend integration        ✅
OpenAI service             ✅
Structured responses       ✅
Guide access verification  ✅
Conversation persistence   ✅
React chat UI              ✅
Itinerary display          ✅
Guide → AI integration     ✅
```

# 🧾 Booking Status

Bookings currently support:

```text
pending_payment
confirmed
cancelled
completed
```

Payment status supports:

```text
pending
paid
failed
refunded
```

Currently newly created bookings are:

```text
status = pending_payment
paymentStatus = pending
```

Payment integration is implemented. Production webhook/refund hardening remains.

---

# 🆔 Booking ID

Every booking receives a unique reference.

Example:

```text
ATI-20260810-AB12CD
```

This allows travelers and hosts to easily identify bookings.

---

# 👨‍💻 Traveler Dashboard

Travelers can access:

```text
Dashboard
    ↓
My Trips
    ↓
Booking Details
```

The My Trips page displays:

* Homestay
* Location
* Check-in
* Check-out
* Number of nights
* Guests
* Booking ID
* Total amount
* Booking status
* Cancellation option

---

# 🏡 Host Dashboard

Hosts can access:

```text
Host Dashboard
       ↓
My Properties
       +
Bookings
```

Hosts can see:

* Property
* Traveler
* Booking ID
* Check-in
* Check-out
* Number of guests
* Booking status

---

# ❌ Cancellation

Travelers can cancel eligible bookings.

Flow:

```text
My Trips
   ↓
Select Booking
   ↓
Cancel
   ↓
Booking Status
   ↓
cancelled
```

If a paid booking is cancelled, the system is designed to support:

```text
paymentStatus = refunded
```

Actual payment/refund processing will be connected during the payment module.

---

# 🔌 Current API Structure

## Authentication

```text
POST /api/auth/register
POST /api/auth/login
```

---

## Homestays

```text
GET    /api/homestays
GET    /api/homestays/:id
POST   /api/homestays
PUT    /api/homestays/:id
DELETE /api/homestays/:id
```

---

## Admin

```text
GET  /api/admin/homestays
PUT  /api/admin/homestays/:id/verify
PUT  /api/admin/homestays/:id/reject
```

---

## Bookings

### Check Availability

```text
GET /api/bookings/availability
```

### Create Booking

```text
POST /api/bookings
```

### Traveler Bookings

```text
GET /api/bookings/my
```

### Host Bookings

```text
GET /api/bookings/host
```

### Single Booking

```text
GET /api/bookings/:id
```

### Cancel Booking

```text
PUT /api/bookings/:id/cancel
```


### Payments

```text
POST /api/payments/create-order
POST /api/payments/verify
```


---

# ⚙️ Local Setup

## 1. Clone / Open Project

```bash
cd Atithi
```

---

## 2. Start Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

## 3. Start Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend normally runs on:

```text
http://localhost:5173
```

---

# 🔐 Environment Variables

Backend `.env` should contain values similar to:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_test_secret

OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=your_selected_openai_model
```

Never commit the real `.env` file to GitHub.

Add:

```text
.env
```

to `.gitignore`.

---

# 🧪 Current Testing Flow

The current complete test flow is:

```text
1. Register Traveler
        ↓
2. Login Traveler
        ↓
3. Register/Login Host
        ↓
4. Host Creates Homestay
        ↓
5. Admin Logs In
        ↓
6. Admin Verifies Homestay
        ↓
7. Traveler Opens Explore
        ↓
8. Traveler Opens Verified Homestay
        ↓
9. Select Dates
        ↓
10. Check Availability
        ↓
11. See Price Summary
        ↓
12. Create Booking
        ↓
13. Booking Confirmation
        ↓
14. My Trips
        ↓
15. Host Bookings
        ↓
16. Cancel Booking
        ↓
17. Create Razorpay Test Order
        ↓
18. Open Razorpay Checkout
        ↓
19. Complete Test Payment
        ↓
20. Verify Payment on Backend
        ↓
21. Booking Becomes Confirmed
```

---

# 🚧 Upcoming Development

## Module 6 — Payment System

Next we will implement:

```text
Booking
   ↓
Payment
   ↓
Payment Gateway
   ↓
Payment Verification
   ↓
Booking Confirmed
```

Planned features:

* Payment gateway integration
* Payment order creation
* Payment verification
* Successful payment handling
* Failed payment handling
* Booking confirmation
* Payment receipt
* Refund handling

---

# 🗺️ Future Development Roadmap

## Phase 1 — Core Platform

```text
✅ Project Setup
✅ Authentication
✅ Roles
✅ Homestays
✅ Verification
✅ Explore
✅ Booking
✅ Availability
✅ Traveler Dashboard
✅ Host Dashboard
```

---

## Phase 2 — Payments & Travel Experience

```text
✅ Payment Gateway
✅ Payment Verification
✅ Booking Confirmation
✅ Travel Guide
✅ Guide Unlock
✅ Destination Content
✅ Places to Visit
✅ Food Recommendations
✅ Things to Do
```

---

## Phase 3 — Smart Travel Guide

The travel guide will become personalized based on:

```text
Destination
+
Available Time
+
Traveler Mood
+
Interests
```

Example:

```text
Destination:
Ayodhya

Time:
4 Hours

Mood:
Relaxed

Atithi Guide:
Temple
   ↓
Local Food
   ↓
Cultural Spot
   ↓
Sunset Location
```

---

## Phase 4 — Advanced Features

Future features may include:

* Saved places
* Favorites
* Reviews and ratings
* Host reviews
* Traveler profiles
* Notifications
* Email notifications
* Booking reminders
* Maps integration
* Location-based recommendations
* Search filters
* Sorting
* Nearby attractions
* Offline/lightweight guide support

---

# 🎯 Atithi's Unique Feature

Atithi is not only a homestay booking platform.

Traditional flow:

```text
Book Hotel
    ↓
Search Google
    ↓
Search Instagram
    ↓
Search YouTube
    ↓
Ask Locals
    ↓
Plan Trip
```

Atithi:

```text
Book Verified Homestay
        ↓
Travel Guide Automatically Unlocks
        ↓
Things To See
        ↓
Things To Eat
        ↓
Things To Do
        ↓
What To Do Next
```

This is the core product differentiation.

---

# 🧠 Development Philosophy

Atithi will be built in small, testable modules.

```text
Build
 ↓
Test
 ↓
Fix
 ↓
Connect
 ↓
Move to Next Module
```

We should **not** build the entire project at once.

Each module should be completed and tested before moving forward.

---

# 📌 Current Development Rule

For all future Atithi development:

* Use ES Modules
* Use `import`
* Use `export`
* Use `export default`
* Use `.js` extensions in imports
* Do not use `require()`
* Do not use `module.exports`
* Keep frontend and backend separate
* Test backend APIs before connecting frontend
* Keep authentication and authorization on the backend
* Never trust frontend-only validation
* Validate booking availability on the backend
* Never expose secrets in frontend code

---

# 📊 Current Status

```text
ATITHI
├── Authentication            ✅
├── User Roles                ✅
├── Host / Homestay           ✅
├── Admin Verification        ✅
├── Explore / Details         ✅
├── Availability              ✅
├── Booking Engine            ✅
├── My Trips / Host Bookings  ✅
├── Cancellation              ✅
├── Payment + Verification    ✅
├── Travel Guide              ✅
├── Guide Unlock              ✅
├── See / Eat / Do             ✅
├── Personalization           ✅
├── Recommendation Engine     ✅
├── AI Travel Assistant       ✅
├── Conversation Persistence  ✅
├── Reviews                   ⏳
├── Notifications             ⏳
├── Maps                      ⏳
└── Deployment                ⏳
```

---

# 🚀 Next Step

**Module 10 — Reviews, Ratings & Trust System**

```text
Completed / Eligible Booking
        ↓
Traveler Review + Rating
        ↓
Admin Moderation
        ↓
Published Review
        ↓
Homestay / Host Trust Signals
```

Before production, continue end-to-end testing from registration through booking, payment, guide unlock, personalization, and AI assistant.

---

# 🛡️ Production Hardening

Still required before production: Razorpay webhook/refund hardening, review moderation, notifications, rate limiting, validation/security hardening, logging/monitoring, error tracking, production configuration, deployment, backups, privacy/terms, and broader automated test coverage.

---

# 📌 Development Rule

- Use ES Modules only.
- Use `import`, `export`, and `export default`.
- Use `.js` extensions in JavaScript imports.
- Never use `require()` or `module.exports`.
- Keep frontend and backend separate.
- Keep authentication, authorization, booking availability, and AI access checks on the backend.
- Never expose secrets in frontend code.
- Keep OpenAI API keys on the backend.
- AI must use verified Atithi guide data rather than inventing destinations.

---

# 🏁 Current Milestone

```text
Verified Homestay
       ↓
Booking
       ↓
Payment
       ↓
Guide Unlock
       ↓
Personalized Recommendations
       ↓
AI Travel Assistant
       ↓
NEXT: Reviews + Ratings + Trust
```
