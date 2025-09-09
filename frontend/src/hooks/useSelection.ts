import { useEffect, useState } from "react";

const STORAGE_KEY = "selectedSeats_v1";
const MAX_SELECTION = 8;

export function useSelection() {
  const [selected, setSelected] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
    } catch {
      // ignore storage errors
    }
  }, [selected]);

  function toggle(id: string) {
    setSelected((prev: string[]) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= MAX_SELECTION) return prev; // ignore
      return [...prev, id];
    });
  }

  function clear() {
    setSelected([]);
  }

  function canSelectMore() {
    return selected.length < MAX_SELECTION;
  }

  return { selected, toggle, clear, canSelectMore, max: MAX_SELECTION };
}
