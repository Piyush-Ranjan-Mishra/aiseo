// scripts/generateVenueWithRandomAisles.js
import fs from "fs";
const rows = 150;
const cols = 100;
const seatSize = 20;
const gap = 5;

// choose random aisle positions
function pickRandomIndices(count, max) {
  const indices = new Set();
  while (indices.size < count) {
    indices.add(Math.floor(Math.random() * max) + 1);
  }
  return Array.from(indices).sort((a, b) => a - b);
}

const verticalAisles = pickRandomIndices(8, cols); // 8 random vertical aisles
const horizontalAisles = pickRandomIndices(5, rows); // 5 random horizontal aisles

const seats = [];

for (let r = 1; r <= rows; r++) {
  const rowSeats = [];
  // add extra Y spacing if this row comes after a horizontal aisle
  const y =
    r * (seatSize + gap) + horizontalAisles.filter((h) => r > h).length * 40; // each aisle adds 40px

  for (let c = 1; c <= cols; c++) {
    // add extra X spacing if this column comes after a vertical aisle
    const x =
      c * (seatSize + gap) + verticalAisles.filter((v) => c > v).length * 40; // each aisle adds 40px

    rowSeats.push({
      id: `A-${r}-${c}`,
      col: c,
      x,
      y,
      priceTier: (c % 3) + 1,
      status: ["available", "reserved", "sold", "held"][
        Math.floor(Math.random() * 4)
      ],
    });
  }
  seats.push({ index: r, seats: rowSeats });
}

// compute map size (last seat + aisles)
const mapWidth = cols * (seatSize + gap) + verticalAisles.length * 40 + 200; // +screen
const mapHeight = rows * (seatSize + gap) + horizontalAisles.length * 40 + 200;

const venue = {
  venueId: "arena-random",
  name: "Random Aisle Arena",
  map: { width: mapWidth, height: mapHeight },
  sections: [
    {
      id: "A",
      label: "Lower Bowl A",
      transform: { x: 0, y: 100, scale: 1 }, // push down for screen
      rows: seats,
    },
  ],
  aisles: { verticalAisles, horizontalAisles },
};

fs.writeFileSync("public/venue.json", JSON.stringify(venue, null, 2));
console.log("Generated arena with random aisles:", {
  verticalAisles,
  horizontalAisles,
});
