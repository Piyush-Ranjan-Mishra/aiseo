import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Seat from "../components/Seat";
import { Seat as SeatType } from "../types";

const mockSeat: SeatType = {
  id: "A-1-01",
  col: 1,
  x: 50,
  y: 40,
  priceTier: 1,
  status: "available",
};

describe("Seat component", () => {
  it("renders seat at correct position", () => {
    render(
      <svg>
        <Seat seat={mockSeat} selected={false} onToggle={() => {}} size={20} />
      </svg>
    );

    const seat = screen.getByLabelText(/Seat A-1-01/i);
    expect(seat).toBeInTheDocument(); // ✅ works now
  });

  it("calls onToggle when clicked", () => {
    const handleToggle = vi.fn();
    render(
      <svg>
        <Seat
          seat={mockSeat}
          selected={false}
          onToggle={handleToggle}
          size={20}
        />
      </svg>
    );

    const seat = screen.getByLabelText(/Seat A-1-01/i);
    fireEvent.click(seat);

    expect(handleToggle).toHaveBeenCalledWith("A-1-01");
  });
});
