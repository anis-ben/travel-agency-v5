'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'aetheria_saved_trips_v1';

export interface SavedTripsContextValue {
  savedSlugs: string[];
  isSaved: (slug: string) => boolean;
  toggleTrip: (slug: string) => void;
  saveTrip: (slug: string) => void;
  removeTrip: (slug: string) => void;
  clearAll: () => void;
  count: number;
  isMounted: boolean;
}

const SavedTripsContext = createContext<SavedTripsContextValue | undefined>(undefined);

export function SavedTripsProvider({ children }: { children: React.ReactNode }) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Initialize from localStorage safely on client mount
  useEffect(() => {
    setIsMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSavedSlugs(parsed);
        }
      }
    } catch (e) {
      console.warn('Failed to read saved expeditions from localStorage:', e);
    }
  }, []);

  // Save to localStorage whenever state changes after mount
  const persist = useCallback((newSlugs: string[]) => {
    setSavedSlugs(newSlugs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSlugs));
    } catch (e) {
      console.warn('Failed to write saved expeditions to localStorage:', e);
    }
  }, []);

  const isSaved = useCallback(
    (slug: string) => {
      return savedSlugs.includes(slug);
    },
    [savedSlugs]
  );

  const saveTrip = useCallback(
    (slug: string) => {
      if (!savedSlugs.includes(slug)) {
        persist([...savedSlugs, slug]);
      }
    },
    [savedSlugs, persist]
  );

  const removeTrip = useCallback(
    (slug: string) => {
      persist(savedSlugs.filter((s) => s !== slug));
    },
    [savedSlugs, persist]
  );

  const toggleTrip = useCallback(
    (slug: string) => {
      if (savedSlugs.includes(slug)) {
        removeTrip(slug);
      } else {
        saveTrip(slug);
      }
    },
    [savedSlugs, saveTrip, removeTrip]
  );

  const clearAll = useCallback(() => {
    persist([]);
  }, [persist]);

  return (
    <SavedTripsContext.Provider
      value={{
        savedSlugs,
        isSaved,
        toggleTrip,
        saveTrip,
        removeTrip,
        clearAll,
        count: isMounted ? savedSlugs.length : 0,
        isMounted,
      }}
    >
      {children}
    </SavedTripsContext.Provider>
  );
}

export function useSavedTrips(): SavedTripsContextValue {
  const ctx = useContext(SavedTripsContext);
  if (!ctx) {
    throw new Error('useSavedTrips must be used within a SavedTripsProvider');
  }
  return ctx;
}
