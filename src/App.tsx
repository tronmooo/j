import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import PetsPage from "@/pages/PetsPage";
import CalendarPage from "@/pages/CalendarPage";
import RemindersPage from "@/pages/RemindersPage";
import NewReminderPage from "@/pages/NewReminderPage";
import NewPetPage from "@/pages/NewPetPage";
import EditPetPage from "@/pages/EditPetPage";
import PetDetailPage from "@/pages/PetDetailPage";
import CommunityPage from "@/pages/CommunityPage";
import AppointmentsPage from "@/pages/AppointmentsPage";
import NewAppointmentPage from "@/pages/NewAppointmentPage";
import NewBehaviorLogPage from "@/pages/NewBehaviorLogPage";
import BehaviorPage from "@/pages/BehaviorPage";
import Layout from "@/components/Layout";
import NotFound from "@/pages/NotFound";
import { PetProvider } from "@/contexts/PetContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import EmergencyPage from "@/pages/EmergencyPage";
import NutritionPage from "@/pages/NutritionPage";
import ProfilePage from "@/pages/ProfilePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <PetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/pets" element={<PetsPage />} />
              <Route path="/pets/new" element={<NewPetPage />} />
              <Route path="/pets/:id" element={<PetDetailPage />} />
              <Route path="/pets/edit/:id" element={<EditPetPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/reminders" element={<RemindersPage />} />
              <Route path="/reminders/new" element={<NewReminderPage />} />
              <Route path="/appointments" element={<AppointmentsPage />} />
              <Route path="/appointments/new" element={<NewAppointmentPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/behavior/new" element={<NewBehaviorLogPage />} />
              <Route path="/behavior" element={<BehaviorPage />} />
              <Route path="/emergency" element={<EmergencyPage />} />
              <Route path="/nutrition" element={<NutritionPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </PetProvider>
  </QueryClientProvider>
);

export default App;
