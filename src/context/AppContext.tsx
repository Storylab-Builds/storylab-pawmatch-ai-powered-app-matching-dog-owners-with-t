// PawMatch - Application Context
// Global state management for dogs, bookings, search, and selected profiles

import React, { createContext, useContext, useCallback, useMemo } from 'react';
import type { Dog, Booking, SearchFilters } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { mockDogs, mockBookings } from '../data/mockData';
import { generateId } from '../lib/utils';

interface AppState {
  dogs: Dog[];
  bookings: Booking[];
  filters: SearchFilters;
  selectedDogId: string | null;
}

interface AppActions {
  addDog: (dog: Omit<Dog, 'id'>) => void;
  updateDog: (id: string, updates: Partial<Dog>) => void;
  removeDog: (id: string) => void;
  addBooking: (booking: Omit<Booking, 'id'>) => void;
  cancelBooking: (id: string) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  selectDog: (dogId: string | null) => void;
  selectedDog: Dog | null;
}

type AppContextValue = AppState & AppActions;

const defaultFilters: SearchFilters = {
  sortBy: 'match',
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [dogs, setDogs] = useLocalStorage<Dog[]>('pawmatch-dogs', mockDogs);
  const [bookings, setBookings] = useLocalStorage<Booking[]>('pawmatch-bookings', mockBookings);
  const [filters, setFiltersState] = useLocalStorage<SearchFilters>('pawmatch-filters', defaultFilters);
  const [selectedDogId, setSelectedDogId] = useLocalStorage<string | null>('pawmatch-selected-dog', mockDogs[0]?.id ?? null);

  const addDog = useCallback(
    (dog: Omit<Dog, 'id'>) => {
      const newDog: Dog = { ...dog, id: generateId() };
      setDogs((prev) => [...prev, newDog]);
    },
    [setDogs]
  );

  const updateDog = useCallback(
    (id: string, updates: Partial<Dog>) => {
      setDogs((prev) =>
        prev.map((dog) => (dog.id === id ? { ...dog, ...updates } : dog))
      );
    },
    [setDogs]
  );

  const removeDog = useCallback(
    (id: string) => {
      setDogs((prev) => prev.filter((dog) => dog.id !== id));
      setSelectedDogId((prevId) => {
        if (prevId === id) {
          return null;
        }
        return prevId;
      });
    },
    [setDogs, setSelectedDogId]
  );

  const addBooking = useCallback(
    (booking: Omit<Booking, 'id'>) => {
      const newBooking: Booking = { ...booking, id: generateId() };
      setBookings((prev) => [...prev, newBooking]);
    },
    [setBookings]
  );

  const cancelBooking = useCallback(
    (id: string) => {
      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === id ? { ...booking, status: 'cancelled' as const } : booking
        )
      );
    },
    [setBookings]
  );

  const setFilters = useCallback(
    (updates: Partial<SearchFilters>) => {
      setFiltersState((prev) => ({ ...prev, ...updates }));
    },
    [setFiltersState]
  );

  const resetFilters = useCallback(() => {
    setFiltersState(defaultFilters);
  }, [setFiltersState]);

  const selectDog = useCallback(
    (dogId: string | null) => {
      setSelectedDogId(dogId);
    },
    [setSelectedDogId]
  );

  const selectedDog = useMemo(
    () => dogs.find((d) => d.id === selectedDogId) ?? null,
    [dogs, selectedDogId]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      dogs,
      bookings,
      filters,
      selectedDogId,
      selectedDog,
      addDog,
      updateDog,
      removeDog,
      addBooking,
      cancelBooking,
      setFilters,
      resetFilters,
      selectDog,
    }),
    [
      dogs,
      bookings,
      filters,
      selectedDogId,
      selectedDog,
      addDog,
      updateDog,
      removeDog,
      addBooking,
      cancelBooking,
      setFilters,
      resetFilters,
      selectDog,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Access the global application state and actions.
 *
 * Provides dogs, bookings, search filters, and the currently selected dog
 * along with CRUD actions for each. Must be rendered inside an `<AppProvider>`.
 *
 * @returns The current {@link AppContextValue} containing state and actions.
 * @throws {Error} If called outside of an `<AppProvider>`.
 *
 * @example
 * ```tsx
 * const { dogs, selectedDog, addDog, setFilters } = useApp();
 * ```
 */
export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
