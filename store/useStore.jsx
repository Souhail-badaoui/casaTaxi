import { create } from "zustand";

export const useTaxiStore = create((set) => ({
  start: null,
  destination: null,
  distance: 0,
  duration: 0,
  price: 0,

  mode: "day", 

  setStart: (val) => set({ start: val }),
  setDestination: (val) => set({ destination: val }),
  setMode: (val) => set({ mode: val }),

  setResults: (distance, duration, price) =>
    set({ distance, duration, price }),
}));
