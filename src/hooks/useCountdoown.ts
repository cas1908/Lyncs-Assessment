"use client";

import { generateId, ACCENT_COLORS } from "@/lib/countdown";
import { CountdownEvent } from "@/lib/types";
import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "countdown-events";

export function useCountdowns() {
  const [events, setEvents] = useState<CountdownEvent[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect( () => {
    const loadEvents = async () => {
      try {
        const raw = await localStorage.getItem(STORAGE_KEY);
        if (raw) {
          setEvents(JSON.parse(raw));
        }
      } catch {
       
      }
      setLoaded(true);
    };
    loadEvents()
  }, []);

  // Persist to localStorage on every change (after initial load)
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }, [events, loaded]);

  const addEvent = useCallback(
    (
      data: Omit<CountdownEvent, "id" | "createdAt" | "accentColor"> & {
        accentColor?: string;
      },
    ) => {
      const newEvent: CountdownEvent = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
        accentColor:
          data.accentColor ??
          ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)],
      };
      setEvents((prev) => [newEvent, ...prev]);
      return newEvent;
    },
    [],
  );

  const updateEvent = useCallback(
    (id: string, data: Partial<Omit<CountdownEvent, "id" | "createdAt">>) => {
      setEvents((prev) =>
        prev.map((e) => (e.id === id ? { ...e, ...data } : e)),
      );
    },
    [],
  );

  const deleteEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return { events, addEvent, updateEvent, deleteEvent, loaded };
}
