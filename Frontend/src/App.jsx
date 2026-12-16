import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";

import TravelerDashboard from "./pages/TravelerDashboard";
import HostDashboard from "./pages/HostDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import AdminHomestays from "./pages/AdminHomestays";
import AddHomestay from "./pages/AddHomestay";
import HomestayDetails from "./pages/HomestayDetails";

// Traveler Pages
import BookingConfirmation from "./pages/BookingConfirmation.jsx";
import MyBookings from "./pages/MyBookings.jsx";

// NEW HOST PAGE
import HostBookings from "./pages/HostBookings.jsx";


import TravelGuides from "./pages/TravelGuides.jsx";
import TravelGuideDetails from "./pages/TravelGuideDetails.jsx";

import AdminGuides from "./pages/AdminGuides.jsx";

import SmartGuide from "./pages/SmartGuide.jsx";
import PersonalizedGuide from "./pages/PersonalizedGuide.jsx";

import TravelAssistant from "./pages/TravelAssistant.jsx";

import AdminReviews from "./pages/AdminReviews.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />

        <Route
          path="/explore"
          element={
            <>
              <Navbar />
              <Explore />
              <Footer />
            </>
          }
        />

        <Route
          path="/homestays/:id"
          element={
            <>
              <Navbar />
              <HomestayDetails />
              <Footer />
            </>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/unauthorized"
          element={<Unauthorized />}
        />

        {/* ================= TRAVELER ================= */}

        <Route
          element={
            <ProtectedRoute
              allowedRoles={["traveler"]}
            />
          }
        >
          <Route
            path="/dashboard"
            element={
              <>
                <Navbar />
                <TravelerDashboard />
                <Footer />
              </>
            }
          />

          <Route
  path="/smart-guide"
  element={
    <>
      <Navbar />
      <SmartGuide />
      <Footer />
    </>
  }
/>

<Route
  path="/personalized-guide"
  element={
    <>
      <Navbar />
      <PersonalizedGuide />
      <Footer />
    </>
  }
/>

          <Route
            path="/my-trips"
            element={
              <>
                <Navbar />
                <MyBookings />
                <Footer />
              </>
            }
          />

          <Route
            path="/booking/:id"
            element={
              <>
                <Navbar />
                <BookingConfirmation />
                <Footer />
              </>
            }
          />

          <Route
  path="/travel-guides"
  element={
    <>
      <Navbar />
      <TravelGuides />
      <Footer />
    </>
  }
/>

<Route
  path="/travel-guides/:id"
  element={
    <>
      <Navbar />
      <TravelGuideDetails />
      <Footer />
    </>
  }
/>

<Route
  path="/travel-assistant"
  element={<TravelAssistant />}
/>
          
        </Route>

        <Route
  element={
    <ProtectedRoute
      allowedRoles={[
        "admin",
      ]}
    />
  }
>
  <Route
    path="/admin/guides"
    element={
      <>
        <Navbar />
        <AdminGuides />
        <Footer />
      </>
    }
  />
</Route>

        

        {/* ================= HOST ================= */}

        <Route
          element={
            <ProtectedRoute
              allowedRoles={["host"]}
            />
          }
        >
          <Route
            path="/host"
            element={
              <>
                <Navbar />
                <HostDashboard />
                <Footer />
              </>
            }
          />

          <Route
            path="/host/add-homestay"
            element={
              <>
                <Navbar />
                <AddHomestay />
                <Footer />
              </>
            }
          />

          {/* NEW HOST BOOKINGS ROUTE */}
          <Route
            path="/host/bookings"
            element={
              <>
                <Navbar />
                <HostBookings />
                <Footer />
              </>
            }
          />
        </Route>

        {/* ================= ADMIN ================= */}

        <Route
          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            />
          }
        >
          <Route
            path="/admin"
            element={
              <>
                <Navbar />
                <AdminDashboard />
                <Footer />
              </>
            }
          />

          <Route
            path="/admin/homestays"
            element={
              <>
                <Navbar />
                <AdminHomestays />
                <Footer />
              </>
            }
          />

          <Route
  path="/admin/reviews"
  element={
    <>
      <Navbar />
      <AdminReviews />
      <Footer />
    </>
  }
/>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;