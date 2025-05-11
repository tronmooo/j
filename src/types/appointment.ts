export type Provider = {
  id: string;
  name: string;
  type: 'veterinary' | 'grooming' | 'boarding' | 'other';
  address: string;
  phone: string;
  email: string;
  availableSlots?: TimeSlot[];
};

export type TimeSlot = {
  id: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
};

export type Appointment = {
  id: string;
  petId: string;
  providerId: string;
  dateTime: string;
  type: 'checkup' | 'grooming' | 'vaccination' | 'boarding' | 'other';
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
  reminderSent: boolean;
};
