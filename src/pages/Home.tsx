import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { usePet } from "@/contexts/PetContext";
import { format } from "date-fns";
import ReminderCard from "@/components/ReminderCard";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight, PawPrint, Calendar, Pill, Building } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PetIcon from "@/components/PetIcon";
import type { Appointment } from "@/types/appointment"; // Import Appointment type

// Mock appointment data for now
const MOCK_UPCOMING_APPOINTMENTS: Appointment[] = [
  {
    id: "appt1",
    petId: "pet1",
    providerId: "vet1",
    dateTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
    type: "checkup",
    status: "confirmed",
    reminderSent: false,
  },
  {
    id: "appt2",
    petId: "pet2",
    providerId: "groomer1",
    dateTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
    type: "grooming",
    status: "pending",
    reminderSent: false,
  },
];

const Home = () => {
  const { pets, getTodayReminders } = usePet();
  const navigate = useNavigate();

  const todayReminders = getTodayReminders();
  const upcomingAppointments = MOCK_UPCOMING_APPOINTMENTS; // Use mock data

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Hello! <span className="text-primary">Today is {format(new Date(), "EEEE, MMMM d")}</span>
        </h1>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Button
          onClick={() => navigate("/appointments/new")}
          variant="outline"
          className="h-20 bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/30"
        >
          <div className="flex flex-col items-center">
            <Calendar className="mb-1 h-5 w-5 text-blue-500" />
            <span>Book Appt</span>
          </div>
        </Button>
        <Button
          onClick={() => navigate("/reminders/new")}
          variant="outline"
          className="h-20 bg-pet-teal/10 hover:bg-pet-teal/20 border-pet-teal/30"
        >
          <div className="flex flex-col items-center">
            <Plus className="mb-1 h-5 w-5 text-pet-teal" />
            <span>Add Reminder</span>
          </div>
        </Button>
        <Button
          onClick={() => navigate("/pets/new")}
          variant="outline"
          className="h-20 bg-pet-orange/10 hover:bg-pet-orange/20 border-pet-orange/30"
        >
          <div className="flex flex-col items-center">
            <PawPrint className="mb-1 h-5 w-5 text-pet-orange" />
            <span>Add Pet</span>
          </div>
        </Button>
        <Button
          onClick={() => alert("Medication refill coming soon!")} // Placeholder action
          variant="outline"
          className="h-20 bg-green-500/10 hover:bg-green-500/20 border-green-500/30"
        >
          <div className="flex flex-col items-center">
            <Pill className="mb-1 h-5 w-5 text-green-500" />
            <span>Request Refill</span>
          </div>
        </Button>
      </div>

      {/* Today's Reminders */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle>Today's Reminders</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center text-primary"
              onClick={() => navigate("/reminders")}
            >
              View All
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            {todayReminders.length} reminder{todayReminders.length !== 1 && 's'} for today
          </CardDescription>
        </CardHeader>
        <CardContent>
          {todayReminders.length > 0 ? (
            <div className="space-y-3">
              {todayReminders.slice(0, 3).map((reminder) => (
                <ReminderCard key={reminder.id} reminder={reminder} />
              ))}
              {todayReminders.length > 3 && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate("/reminders")}
                >
                  View {todayReminders.length - 3} more reminder{todayReminders.length - 3 !== 1 && 's'}
                </Button>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-3">
              <p className="text-muted-foreground">No reminders for today</p>
              <Button 
                onClick={() => navigate("/reminders/new")}
                className="bg-pet-teal hover:bg-pet-teal/90"
              >
                <Plus className="mr-2 h-4 w-4" /> Add Reminder
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Upcoming Appointments */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle>Upcoming Appointments</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center text-primary"
              onClick={() => navigate("/appointments")} // Navigate to appointments page
            >
              View All
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            {upcomingAppointments.length} upcoming appointment{upcomingAppointments.length !== 1 && 's'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-3">
              {upcomingAppointments.slice(0, 2).map((appointment) => (
                <Card 
                  key={appointment.id} 
                  className="p-3 cursor-pointer hover:bg-muted/50"
                  onClick={() => navigate("/appointments")} // Placeholder: Link to appointment detail later
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium capitalize">{appointment.type}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(appointment.dateTime), "EEE, MMM d 'at' h:mm a")} 
                      </p>
                    </div>
                    <span 
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${ 
                        appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                        appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-gray-100 text-gray-800' 
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>
                </Card>
              ))}
              {upcomingAppointments.length > 2 && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate("/appointments")}
                >
                  View {upcomingAppointments.length - 2} more appointment{upcomingAppointments.length - 2 !== 1 && 's'}
                </Button>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-3">
              <p className="text-muted-foreground">No upcoming appointments</p>
              <Button 
                onClick={() => navigate("/appointments/new")}
                className="bg-blue-500 hover:bg-blue-500/90 text-white"
              >
                <Calendar className="mr-2 h-4 w-4" /> Book Appointment
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* My Pets */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle>My Pets</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center text-primary"
              onClick={() => navigate("/pets")}
            >
              View All
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            {pets.length} pet{pets.length !== 1 && 's'} in your care
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pets.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {pets.slice(0, 4).map((pet) => (
                <Button
                  key={pet.id}
                  variant="outline"
                  className="flex items-center justify-start h-16 p-3"
                  onClick={() => navigate(`/pets/${pet.id}`)}
                >
                  <div className="bg-primary/10 p-2 rounded-full mr-2">
                    <PetIcon petType={pet.type} size={18} className="text-primary" />
                  </div>
                  <span className="font-medium truncate">{pet.name}</span>
                </Button>
              ))}
              {pets.length > 4 && (
                <Button
                  variant="outline"
                  className="col-span-2"
                  onClick={() => navigate("/pets")}
                >
                  View {pets.length - 4} more pet{pets.length - 4 !== 1 && 's'}
                </Button>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-3">
              <p className="text-muted-foreground">No pets added yet</p>
              <Button 
                onClick={() => navigate("/pets/new")}
                className="bg-pet-orange hover:bg-pet-orange/90"
              >
                <PawPrint className="mr-2 h-4 w-4" /> Add Pet
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Clinic Info Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building className="mr-2 h-5 w-5 text-gray-500"/> 
            Your Primary Clinic
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">
            Clinic details and quick contact info coming soon.
          </p>
        </CardContent>
      </Card>

    </div>
  );
};

export default Home;
