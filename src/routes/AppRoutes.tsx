import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Loader from "../components/ui/Loader";
import ProtectedRoute from "./ProtectedRoute";

const Home = lazy(() => import("../pages/public/Home"));
const Book = lazy(() => import("../pages/public/Book"));
const Track = lazy(() => import("../pages/public/Track"));

const AdminLogin = lazy(() => import("../pages/admin/Login"));
const Dashboard = lazy(() => import("../pages/admin/Dashboard"));
const Categories = lazy(() => import("../pages/admin/Categories"));
const Settings = lazy(() => import("../pages/admin/Settings"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader full />}>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/track" element={<Track />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute>
              <Categories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}