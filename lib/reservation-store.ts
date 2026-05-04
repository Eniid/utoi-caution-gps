'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { RunnerData } from './validators';

type ReservationState = {
  runner: Partial<RunnerData>;
  setRunner: (data: Partial<RunnerData>) => void;
  reset: () => void;
};

export const useReservation = create<ReservationState>()(
  persist(
    (set) => ({
      runner: {},
      setRunner: (data) => set((s) => ({ runner: { ...s.runner, ...data } })),
      reset: () => set({ runner: {} }),
    }),
    {
      name: 'utoi-reservation',
      storage: createJSONStorage(() => (typeof window !== 'undefined' ? localStorage : (undefined as any))),
    },
  ),
);
