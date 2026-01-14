import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import SpacesPage from "./pages/SpacesPage";
import SpaceDetailsPage from "./pages/SpaceDetailsPage";
import ReservationsPage from "./pages/ReservationsPage";
import NewReservationPage from "./pages/NewReservationPage";
import AdminTelemetryPage from "./pages/AdminTelemetryPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/espacios" replace />} />
        <Route path="/espacios" element={<SpacesPage />} />
        <Route path="/espacios/:id" element={<SpaceDetailsPage />} />
        <Route path="/reservas" element={<ReservationsPage />} />
        <Route path="/reservas/nueva" element={<NewReservationPage />} />

        {/* Bonus */}
        <Route path="/admin/telemetria" element={<AdminTelemetryPage />} />

        <Route
          path="*"
          element={<div style={{ padding: 16 }}>Not found</div>}
        />
      </Route>
    </Routes>
  );
}
