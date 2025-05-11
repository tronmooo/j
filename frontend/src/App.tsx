import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppNav from "./components/AppNav";
import ProfilePage from "./pages/ProfilePage";
import PetsPage from "./pages/PetsPage";
import NutritionPage from "./pages/NutritionPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import ForumPage from "./pages/ForumPage";
import FindVetsPage from "./pages/FindVetsPage";

function App() {
  return (
    <BrowserRouter>
      <AppNav />
      <Routes>
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/pets" element={<PetsPage />} />
        <Route path="/nutrition" element={<NutritionPage />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
        <Route path="/forum" element={<ForumPage />} />
        <Route path="/find-vets" element={<FindVetsPage />} />
        <Route path="/" element={<Navigate to="/profile" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
