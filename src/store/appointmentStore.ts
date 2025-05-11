import { create } from 'zustand';
import { Appointment, Provider, AppointmentStatus } from '@/types';
import { produce } from 'immer';
import { v4 as uuidv4 } from 'uuid';

// Mock Providers
const MOCK_PROVIDERS: Provider[] = [
  {
    id: 'vet1',
    name: 'Happy Paws Vet Clinic',
    type: 'vet',
    address: '123 Animal Ave, Pet City, PC 12345',
    phone: '555-123-4567',
    website: 'https://happypawsvet.example.com',
  },
  {
    id: 'groomer1',
    name: 'Furry Friends Grooming',
    type: 'groomer',
    address: '456 Style St, Pet City, PC 12345',
    phone: '555-987-6543',
  },
  {
    id: 'vet2',
    name: 'Downtown Animal Hospital',
    type: 'vet',
    address: '789 Health Rd, Pet City, PC 12345',
    phone: '555-111-2222',
  },
];

// Mock Appointments
const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'appt1',
    petId: 'mock-pet-id-1', // Replace with actual pet IDs later
    providerId: 'vet1',
    dateTime: new Date(new Date().setDate(new Date().getDate() + 7)), // +7 days
    type: 'Annual Wellness Exam',
    status: 'confirmed',
    notes: 'Check for lumps, general wellness check.',
    reminderSent: false,
  },
  {
    id: 'appt2',
    petId: 'mock-pet-id-2', // Replace with actual pet IDs later
    providerId: 'groomer1',
    dateTime: new Date(new Date().setDate(new Date().getDate() + 14)), // +14 days
    type: 'Full Groom (Wash & Cut)',
    status: 'confirmed',
    notes: 'Needs a summer cut.',
    reminderSent: false,
  },
  {
    id: 'appt3',
    petId: 'mock-pet-id-1',
    providerId: 'vet1',
    dateTime: new Date(new Date().setDate(new Date().getDate() - 10)), // Past
    type: 'Vaccination Booster',
    status: 'completed',
    clinicNotes: 'Administered Rabies & Distemper boosters. Pet handled well.',
  },
  {
    id: 'appt4',
    petId: 'mock-pet-id-2',
    providerId: 'vet2',
    dateTime: new Date(new Date().setDate(new Date().getDate() + 3)), // +3 days
    type: 'Sick Visit - Sneezing',
    status: 'pending', // Needs confirmation
    notes: 'Luna has been sneezing a lot for 2 days.',
  },
];

interface AppointmentState {
  appointments: Appointment[];
  providers: Provider[];
  addAppointment: (appointmentData: Omit<Appointment, 'id' | 'status' | 'reminderSent'>) => Appointment;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  // TODO: Add functions for fetching real data later
}

export const useAppointmentStore = create<AppointmentState>((set, get) => ({
  appointments: MOCK_APPOINTMENTS,
  providers: MOCK_PROVIDERS,

  addAppointment: (appointmentData) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: uuidv4(),
      status: 'pending', // New appointments start as pending confirmation
      reminderSent: false,
    };
    set(produce((state: AppointmentState) => {
      state.appointments.push(newAppointment);
    }));
    console.log('Appointment added:', newAppointment);
    return newAppointment;
  },

  updateAppointmentStatus: (appointmentId, status) => {
    set(produce((state: AppointmentState) => {
      const appointment = state.appointments.find(a => a.id === appointmentId);
      if (appointment) {
        appointment.status = status;
        console.log(`Appointment ${appointmentId} status updated to ${status}`);
      } else {
        console.warn(`Appointment with ID ${appointmentId} not found for status update.`);
      }
    }));
  },
}));
