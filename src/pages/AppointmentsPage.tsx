import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import { Appointment, AppointmentStatus } from "@/types";
import { format } from "date-fns";
import { useAppointmentStore } from "@/store/appointmentStore";
import { usePetStore } from "@/store/petStore";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function AppointmentsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { toast } = useToast();
  const navigate = useNavigate();
  const { appointments, providers, updateAppointmentStatus } = useAppointmentStore((state) => state);
  const { pets, getPetById } = usePetStore((state) => ({ pets: state.pets, getPetById: state.getPetById }));

  const handleNewAppointment = () => {
    navigate("/appointments/new");
  };

  const handleCancelAppointment = (id: string) => {
    updateAppointmentStatus(id, 'cancelled');
    toast({ title: "Appointment Cancelled", description: "The appointment has been cancelled." });
  };

  const handleConfirmAppointment = (id: string) => {
    updateAppointmentStatus(id, 'confirmed');
    toast({ title: "Appointment Confirmed", description: "The appointment has been confirmed." });
  }

  const getProviderName = (providerId: string) => {
    return providers.find(p => p.id === providerId)?.name ?? 'Unknown Provider';
  };

  const getPetName = (petId: string) => {
    return getPetById(petId)?.name ?? 'Unknown Pet';
  }

  const now = new Date();
  const upcomingAppointments = appointments.filter(a => a.status === 'confirmed' && a.dateTime >= now);
  const pendingAppointments = appointments.filter(a => a.status === 'pending' && a.dateTime >= now);
  const pastAppointments = appointments.filter(a => ['completed', 'cancelled', 'no-show'].includes(a.status) || a.dateTime < now);

  const renderAppointmentCard = (appointment: Appointment) => (
    <div
      key={appointment.id}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg mb-3 gap-4"
    >
      <div className="flex-grow">
        <p className="font-semibold text-lg">{appointment.type}</p>
        <p className="text-sm text-muted-foreground">
          <span className="font-medium">Pet:</span> {getPetName(appointment.petId)}
        </p>
        <p className="text-sm text-muted-foreground">
          <span className="font-medium">Provider:</span> {getProviderName(appointment.providerId)}
        </p>
        <p className="text-sm text-muted-foreground">
          <span className="font-medium">Date:</span> {format(appointment.dateTime, "PPP 'at' h:mm a")}
        </p>
        <p className={cn(
          "text-sm font-medium",
          appointment.status === 'confirmed' && "text-green-600",
          appointment.status === 'pending' && "text-yellow-600",
          appointment.status === 'cancelled' && "text-red-600",
          appointment.status === 'completed' && "text-blue-600",
          appointment.status === 'no-show' && "text-gray-500",
        )}>
          Status: {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
        </p>
        {appointment.notes && <p className="text-sm text-muted-foreground mt-1 italic">Notes: {appointment.notes}</p>}
      </div>
      <div className="flex flex-col sm:flex-row gap-2 self-end sm:self-center">
        {appointment.status === 'pending' && (
          <Button variant="secondary" size="sm" onClick={() => handleConfirmAppointment(appointment.id)}>
            Confirm
          </Button>
        )}
        {(appointment.status === 'pending' || appointment.status === 'confirmed') && appointment.dateTime >= now && (
          <Button variant="destructive" size="sm" onClick={() => handleCancelAppointment(appointment.id)}>
            Cancel
          </Button>
        )}
         {/* Add View Details button later if needed */}
      </div>
    </div>
  );

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Appointments</h1>
        <Button onClick={handleNewAppointment}>Book New Appointment</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Calendar</CardTitle>
            <CardDescription>View and manage your appointments</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="upcoming">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="past">Past</TabsTrigger>
              </TabsList>
              <TabsContent value="upcoming">
                {upcomingAppointments.length > 0 ? (
                  upcomingAppointments.map(renderAppointmentCard)
                ) : (
                  <p className="text-center text-gray-500 py-4">
                    No upcoming confirmed appointments
                  </p>
                )}
              </TabsContent>
              <TabsContent value="pending">
                {pendingAppointments.length > 0 ? (
                  pendingAppointments.map(renderAppointmentCard)
                ) : (
                  <p className="text-center text-gray-500 py-4">
                    No pending appointments
                  </p>
                )}
              </TabsContent>
              <TabsContent value="past">
                {pastAppointments.length > 0 ? (
                  pastAppointments.map(renderAppointmentCard)
                ) : (
                  <p className="text-center text-gray-500 py-4">
                    No past appointments
                  </p>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
