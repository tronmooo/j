import { create } from 'zustand';
import { BehaviorLog } from '@/types';
import { produce } from 'immer';
import { v4 as uuidv4 } from 'uuid';

// Mock Behavior Logs
const MOCK_BEHAVIOR_LOGS: BehaviorLog[] = [
  {
    id: 'bhlog1',
    petId: 'pet1', // Buddy
    dateTime: new Date(new Date().setDate(new Date().getDate() - 1)), // Yesterday
    behavior: 'Excessive Barking',
    trigger: 'Mail carrier arrived',
    context: 'Barked non-stop for 5 minutes at the window.',
    intensity: 4,
  },
  {
    id: 'bhlog2',
    petId: 'pet2', // Luna
    dateTime: new Date(new Date().setDate(new Date().getDate() - 2)), // 2 days ago
    behavior: 'Hiding',
    trigger: 'Vacuum cleaner',
    context: 'Hid under the bed while vacuuming.',
    intensity: 3,
  },
  {
    id: 'bhlog3',
    petId: 'pet1',
    dateTime: new Date(), // Today
    behavior: 'Pacing',
    trigger: 'Owner preparing to leave',
    context: 'Paced back and forth by the door for 10 minutes.',
    intensity: 2,
  },
];

interface BehaviorState {
  behaviorLogs: BehaviorLog[];
  addBehaviorLog: (logData: Omit<BehaviorLog, 'id'>) => BehaviorLog;
  getBehaviorLogsByPetId: (petId: string) => BehaviorLog[];
  getBehaviorLogById: (logId: string) => BehaviorLog | undefined;
  updateBehaviorLog: (logId: string, updatedData: Partial<Omit<BehaviorLog, 'id'>>) => void;
  deleteBehaviorLog: (logId: string) => void;
}

export const useBehaviorStore = create<BehaviorState>((set, get) => ({
  behaviorLogs: MOCK_BEHAVIOR_LOGS,

  addBehaviorLog: (logData) => {
    const newLog: BehaviorLog = {
      ...logData,
      id: uuidv4(),
    };
    set(produce((state: BehaviorState) => {
      state.behaviorLogs.push(newLog);
      // Optional: Sort logs by date after adding
      state.behaviorLogs.sort((a, b) => b.dateTime.getTime() - a.dateTime.getTime());
    }));
    console.log('Behavior log added:', newLog);
    return newLog;
  },

  getBehaviorLogsByPetId: (petId) => {
    return get().behaviorLogs.filter(log => log.petId === petId);
  },

  getBehaviorLogById: (logId) => {
    return get().behaviorLogs.find(log => log.id === logId);
  },

  updateBehaviorLog: (logId, updatedData) => {
    set(produce((state: BehaviorState) => {
      const logIndex = state.behaviorLogs.findIndex(log => log.id === logId);
      if (logIndex !== -1) {
        state.behaviorLogs[logIndex] = { 
          ...state.behaviorLogs[logIndex], 
          ...updatedData 
        };
        // Re-sort if necessary, e.g., if dateTime changed
        state.behaviorLogs.sort((a, b) => b.dateTime.getTime() - a.dateTime.getTime());
      }
    }));
    console.log('Behavior log updated:', logId);
  },

  deleteBehaviorLog: (logId) => {
    set(produce((state: BehaviorState) => {
      state.behaviorLogs = state.behaviorLogs.filter(log => log.id !== logId);
    }));
    console.log('Behavior log deleted:', logId);
  },
}));
