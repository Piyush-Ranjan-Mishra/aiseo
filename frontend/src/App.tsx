import React, { useEffect, useState } from "react";
import type { Venue } from "./types";
import SeatMap from "./components/SeatMap";
import { useSelection } from "./hooks/useSelection";
import { useMediaQuery } from "react-responsive";

export default function App({ initialVenue }: { initialVenue?: Venue }) {
  const [venue, setVenue] = useState<Venue | null>(initialVenue ?? null);
  const isMobile = useMediaQuery({ maxWidth: 768 });
  useEffect(() => {
    if (!initialVenue) {
      fetch("/venue.json")
        .then((res) => res.json())
        .then(setVenue);
    }
  }, [initialVenue]);
  const { selected, toggle, clear, max } = useSelection();
  const [seatPriceMap, setSeatPriceMap] = useState<Record<string, number>>({});

  // simple price mapping by priceTier (in a real app tiers would be provided)
  useEffect(() => {
    if (!venue) return;
    const map: Record<string, number> = {};
    for (const section of venue.sections) {
      for (const row of section.rows) {
        for (const seat of row.seats) {
          // price lookup: tier 1 -> 100, 2 -> 80 etc.
          const base =
            seat.priceTier === 1
              ? 100
              : seat.priceTier === 2
              ? 80
              : seat.priceTier === 3
              ? 50
              : 30;
          map[seat.id] = base;
        }
      }
    }
    setSeatPriceMap(map);
  }, [venue]);

  const subtotal = selected.reduce(
    (sum, id) => sum + (seatPriceMap[id] ?? 0),
    0
  );

  if (!venue) return <div>Loading venue…</div>;

  return (
    <div
      style={{
        padding: 16,
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#e6eef8",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <h1 style={{ margin: 0 }}>{venue.name}</h1>
        <div>
          Selected: {selected.length}/{max} — Subtotal: ₹{subtotal}
        </div>
      </header>

      <main
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 320px",
          gap: 16,
        }}
      >
        <div
          style={{
            borderRadius: 8,
            overflow: "hidden",
            background: "#071024",
            padding: 8,
          }}
        >
          <SeatMap
            venue={venue}
            selected={new Set(selected) as any}
            onToggle={toggle}
          />
        </div>

        <aside style={{ background: "#051224", padding: 12, borderRadius: 8 }}>
          <h2>Selection</h2>
          <ul>
            {selected.map((id) => (
              <li key={id}>
                {id} — ₹{seatPriceMap[id] ?? "-"}{" "}
                <button onClick={() => toggle(id)}>remove</button>
              </li>
            ))}
          </ul>
          <div data-testid="summary">
            <strong>{selected.length} seats selected – Subtotal:</strong> ₹
            {subtotal}
          </div>
          <div style={{ marginTop: 12 }}>
            <button onClick={clear}>Clear selection</button>
          </div>
          <div style={{ marginTop: 12, fontSize: 12, color: "#9fb6d8" }}>
            Keyboard: focus a seat and press Enter/Space to select. Use Tab to
            navigate focus.
          </div>
        </aside>
      </main>
    </div>
  );
}
