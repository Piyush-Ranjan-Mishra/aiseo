export type SeatStatus = "available" | "reserved" | "sold" | "held";

export type Seat = {
  id: string;
  col: number;
  x: number;
  y: number;
  priceTier: number;
  status: SeatStatus;
};

export type Row = {
  index: number;
  seats: Seat[];
};

export type Section = {
  id: string;
  label: string;
  transform?: { x: number; y: number; scale?: number };
  rows: Row[];
};

export type Venue = {
  venueId: string;
  name: string;
  map: { width: number; height: number };
  sections: Section[];
};
