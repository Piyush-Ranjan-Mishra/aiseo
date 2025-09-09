import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "./App";

// static import

beforeEach(() => {
  // mock global fetch to return our venue.json
  global.fetch = vi.fn().mockResolvedValue({
    json: async () => venueTestData,
  }) as any;
});

describe("App seat selection logic", () => {
  it("allows selecting up to 8 seats only", async () => {
    render(<App />);

    // wait until seats are rendered
    await waitFor(() =>
      expect(screen.queryByText(/Loading venue/i)).not.toBeInTheDocument()
    );

    const availableSeats = venueTestData.sections
      .flatMap((s) => s.rows)
      .flatMap((r) => r.seats)
      .filter((seat) => seat.status === "available")
      .slice(0, 10);

    availableSeats.forEach((seat) => {
      const seatEl = screen.getByLabelText(new RegExp(`Seat ${seat.id}`, "i"));
      fireEvent.click(seatEl);
    });

    const summary = screen.getByTestId("summary");
    expect(summary.textContent).toMatch(/8 seats selected/i);
  });
});

const venueTestData = {
  venueId: "test-01",
  name: "Test",
  map: { width: 500, height: 500 },
  sections: [
    {
      id: "a",
      label: "Test",
      transform: { x: 0, y: 0, scale: 1 },
      rows: [
        {
          index: 1,
          seats: [
            {
              id: "A-1-01",
              col: 1,
              x: 50,
              y: 40,
              priceTier: 1,
              status: "available",
            },
            {
              id: "A-1-02",
              col: 2,
              x: 80,
              y: 40,
              priceTier: 1,
              status: "reserved",
            },
            {
              id: "A-1-03",
              col: 3,
              x: 110,
              y: 40,
              priceTier: 1,
              status: "available",
            },
            {
              id: "A-1-04",
              col: 4,
              x: 140,
              y: 40,
              priceTier: 2,
              status: "sold",
            },
            {
              id: "A-1-05",
              col: 5,
              x: 170,
              y: 40,
              priceTier: 2,
              status: "available",
            },
            {
              id: "A-1-06",
              col: 6,
              x: 200,
              y: 40,
              priceTier: 2,
              status: "available",
            },
            {
              id: "A-1-07",
              col: 7,
              x: 230,
              y: 40,
              priceTier: 3,
              status: "held",
            },
            {
              id: "A-1-08",
              col: 8,
              x: 260,
              y: 40,
              priceTier: 3,
              status: "available",
            },
            {
              id: "A-1-09",
              col: 9,
              x: 290,
              y: 40,
              priceTier: 1,
              status: "available",
            },
            {
              id: "A-1-10",
              col: 10,
              x: 320,
              y: 40,
              priceTier: 1,
              status: "reserved",
            },
          ],
        },
        {
          index: 2,
          seats: [
            {
              id: "A-2-01",
              col: 1,
              x: 50,
              y: 80,
              priceTier: 1,
              status: "available",
            },
            {
              id: "A-2-02",
              col: 2,
              x: 80,
              y: 80,
              priceTier: 1,
              status: "available",
            },
            {
              id: "A-2-03",
              col: 3,
              x: 110,
              y: 80,
              priceTier: 1,
              status: "sold",
            },
            {
              id: "A-2-04",
              col: 4,
              x: 140,
              y: 80,
              priceTier: 2,
              status: "available",
            },
            {
              id: "A-2-05",
              col: 5,
              x: 170,
              y: 80,
              priceTier: 2,
              status: "reserved",
            },
            {
              id: "A-2-06",
              col: 6,
              x: 200,
              y: 80,
              priceTier: 2,
              status: "available",
            },
            {
              id: "A-2-07",
              col: 7,
              x: 230,
              y: 80,
              priceTier: 3,
              status: "available",
            },
            {
              id: "A-2-08",
              col: 8,
              x: 260,
              y: 80,
              priceTier: 3,
              status: "held",
            },
            {
              id: "A-2-09",
              col: 9,
              x: 290,
              y: 80,
              priceTier: 1,
              status: "available",
            },
            {
              id: "A-2-10",
              col: 10,
              x: 320,
              y: 80,
              priceTier: 1,
              status: "available",
            },
          ],
        },
      ],
    },
  ],
};
