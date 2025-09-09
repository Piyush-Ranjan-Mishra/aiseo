import React from "react";
import type { Seat as SeatType } from "../types";

type Props = {
  seat: SeatType;
  selected: boolean;
  onToggle: (id: string) => void;
  onFocus?: (seat: SeatType) => void;
  size?: number;
};

export default function Seat({
  seat,
  selected,
  onToggle,
  onFocus,
  size = 24,
}: Props) {
  const { id, x, y, status, priceTier } = seat;
  const ariaLabel = `Section ${
    id.split("-")[0]
  }, Seat ${id}, Price tier ${priceTier}, ${status}`;

  const isAvailable = status === "available";

  // stroke color mapping
  const strokeColor = selected
    ? "#2b8aef" // blue highlight
    : status === "available"
    ? "#4caf50"
    : status === "reserved"
    ? "#ff9800"
    : "#9e9e9e";

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${size / 32})`} // scale from original 32x32 viewBox
      style={{ cursor: isAvailable ? "pointer" : "not-allowed" }}
      aria-label={ariaLabel}
      tabIndex={isAvailable ? 1 : -1}
      role="button"
      onClick={(e) => {
        e.stopPropagation();
        if (isAvailable) onToggle(id);
      }}
      onKeyDown={(e) => {
        if (!isAvailable) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle(id);
        }
      }}
      //   onFocus={() => onFocus?.(seat)}
    >
      {/* seat SVG paths */}
      <path
        d="M9,29H5c-1.1,0-2-0.9-2-2V17c0-1.7,1.3-3,3-3h0c1.7,0,3,1.3,3,3V29z"
        fill="transparent"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27,29h-4V17c0-1.7,1.3-3,3-3h0c1.7,0,3,1.3,3,3v10C29,28.1,28.1,29,27,29z"
        fill="transparent"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x={9}
        y={19}
        width={14}
        height={10}
        fill="transparent"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6,14V7.8C6,5.7,7.7,4,9.8,4h12.3C24.3,4,26,5.7,26,7.8V14"
        fill="transparent"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
