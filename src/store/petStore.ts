import { create } from 'zustand';
import { Pet, PetType } from '@/types'; // Use alias assuming tsconfig is set up
import { produce } from 'immer';
import { v4 as uuidv4 } from 'uuid';

// Mock Pets (replace with actual data fetching later)
const MOCK_PETS: Pet[] = [
  {
    id: 'pet1',
    name: 'Buddy',
    type: 'dog',
    breed: 'Golden Retriever',
    dateOfBirth: new Date(2020, 5, 15),
    weight: 30,
    gender: 'male',
    microchipNumber: '985112001234567',
    notes: 'Loves fetch, scared of thunderstorms.',
    medications: [],
    vaccinations: [],
    medicalHistory: [],
  },
  {
    id: 'pet2',
    name: 'Luna',
    type: 'cat',
    breed: 'Siamese',
    dateOfBirth: new Date(2021, 8, 1),
    weight: 5,
    gender: 'female',
    notes: 'Very vocal, loves sunbathing.',
    medications: [],
    vaccinations: [],
    medicalHistory: [],
  },
  {
    id: 'pet3',
    name: 'Kiwi',
    type: 'bird',
    breed: 'Cockatiel',
    dateOfBirth: new Date(2022, 1, 10),
    gender: 'unknown',
    notes: 'Enjoys singing, especially in the morning.',
    medications: [],
    vaccinations: [],
    medicalHistory: [],
  },
];

interface PetState {
  pets: Pet[];
  getPetById: (id: string) => Pet | undefined;
  addPet: (petData: Omit<Pet, 'id'>) => Pet;
  updatePet: (petData: Pet) => void;
  deletePet: (id: string) => void;
  // TODO: Add functions for fetching real data later
}

export const usePetStore = create<PetState>((set, get) => ({
  pets: MOCK_PETS,

  getPetById: (id) => {
    return get().pets.find(pet => pet.id === id);
  },

  addPet: (petData) => {
    const newPet: Pet = {
      ...petData,
      id: uuidv4(),
    };
    set(produce((state: PetState) => {
      state.pets.push(newPet);
    }));
    console.log('Pet added:', newPet);
    return newPet;
  },

  updatePet: (petData) => {
    set(produce((state: PetState) => {
      const index = state.pets.findIndex(p => p.id === petData.id);
      if (index !== -1) {
        state.pets[index] = petData;
        console.log('Pet updated:', petData);
      } else {
        console.warn(`Pet with ID ${petData.id} not found for update.`);
      }
    }));
  },

  deletePet: (id) => {
    set(produce((state: PetState) => {
      state.pets = state.pets.filter(pet => pet.id !== id);
      console.log('Pet deleted:', id);
    }));
  },
}));
