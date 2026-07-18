import { create } from "zustand";

interface Habit {
    id: string;
    name: string;
    pillar: string;
}

interface HabitsState {
    habits: Habit[];
    setHabits: (habits: Habit[]) => void;
    addHabit: (Habit: Habit) => void;
}

export const useHabitsStore = create<HabitsState>((set) => ({
    habits: [],
    setHabits: (habits) => set({ habits }),
    addHabit: (habit) =>
        set((state) => ({habits: [...state.habits, habit]})),
}));
