import { useEffect, useRef, useState } from "react";
import { Venue, Seat } from "../types";
import SeatComponent from "./Seat"; // your seat SVG renderer

type Props = {
  venue: Venue;
  selected: Set<string>;
  onToggle: (id: string) => void;
};

export default function SeatMap({ venue, selected, onToggle }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [viewport, setViewport] = useState({
    x: 0,
    y: 0,
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // Flatten seats once
  const allSeats: Seat[] = [];
  venue.sections.forEach((section) => {
    section.rows.forEach((row) => {
      row.seats.forEach((seat) => {
        allSeats.push(seat);
      });
    });
  });

  // Track scroll + resize
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setViewport({
        x: container.scrollLeft,
        y: container.scrollTop,
        width: container.clientWidth,
        height: container.clientHeight,
      });
    };

    const handleResize = () => {
      setViewport((v) => ({
        ...v,
        width: container.clientWidth,
        height: container.clientHeight,
      }));
    };

    container.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    handleScroll(); // initial

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Visible seats only (virtualisation)
  const buffer = 500;
  const visibleSeats = allSeats.filter(
    (seat) =>
      seat.x >= viewport.x - buffer &&
      seat.x <= viewport.x + viewport.width + buffer &&
      seat.y >= viewport.y - buffer &&
      seat.y <= viewport.y + viewport.height + buffer
  );

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      style={{
        maxWidth: "100vw",
        maxHeight: "100vh",
        overflow: "auto",
      }}
    >
      <svg
        width={venue.map.width}
        height={venue.map.height}
        style={{ display: "block", background: "#000000ff" }}
      >
        {visibleSeats.map((seat) => (
          <SeatComponent
            key={seat.id}
            seat={seat}
            selected={selected.has(seat.id)}
            onToggle={onToggle}
            size={20}
          />
        ))}

        {/* Screen text */}
        <text
          x={venue.map.width / 2}
          y={venue.map.height - 20}
          textAnchor="middle"
          fontSize={24}
          fill="black"
        >
          SCREEN
        </text>
      </svg>
    </div>
  );
}
