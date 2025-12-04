// Constants
const PI = 3.1415;
const radius = 5; // meters
const maxCapacity = PI * radius * radius; // Total area in square meters
const minSpacePerPlant = 0.8; // square meters per plant

// Initial number of plants
let plantCount = 20;

// --- Week 1 ---
let weeks = 1;
plantCount = 20 * Math.pow(2, weeks);
const spaceRequired1 = plantCount * minSpacePerPlant;

if (spaceRequired1 > 0.8 * maxCapacity) {
  console.log(`After ${weeks} week(s): Pruning is needed`);
} else if (spaceRequired1 >= 0.5 * maxCapacity && spaceRequired1 <= 0.8 * maxCapacity) {
  console.log(`After ${weeks} week(s): Monitoring is sufficient`);
} else {
  console.log(`After ${weeks} week(s): More plants can be planted`);
}

// --- Week 2 ---
weeks = 2;
plantCount = 20 * Math.pow(2, weeks);
const spaceRequired2 = plantCount * minSpacePerPlant;

if (spaceRequired2 > 0.8 * maxCapacity) {
  console.log(`After ${weeks} week(s): Pruning is needed`);
} else if (spaceRequired2 >= 0.5 * maxCapacity && spaceRequired2 <= 0.8 * maxCapacity) {
  console.log(`After ${weeks} week(s): Monitoring is sufficient`);
} else {
  console.log(`After ${weeks} week(s): More plants can be planted`);
}

// --- Week 3 ---
weeks = 3;
plantCount = 20 * Math.pow(2, weeks);
const spaceRequired3 = plantCount * minSpacePerPlant;

if (spaceRequired3 > 0.8 * maxCapacity) {
  console.log(`After ${weeks} week(s): Pruning is needed`);
} else if (spaceRequired3 >= 0.5 * maxCapacity && spaceRequired3 <= 0.8 * maxCapacity) {
  console.log(`After ${weeks} week(s): Monitoring is sufficient`);
} else {
  console.log(`After ${weeks} week(s): More plants can be planted`);
}

// Part 2: Calculate additional space needed for 100 plants over 10 weeks (only when weeks is 3)
if (weeks === 3) {
  const initialPlants = 100;
  const plantsAfter10Weeks = initialPlants * Math.pow(2, 10);
  const spaceNeeded = plantsAfter10Weeks * minSpacePerPlant;
  const newRadius = Math.sqrt(spaceNeeded / PI);

  console.log(`For 100 plants over 10 weeks: Additional space needed = ${spaceNeeded.toFixed(2)} m²`);
  console.log(`New garden radius would be ${newRadius.toFixed(2)} meters`);
}

// Part 3: Error handling for exceeding space
if (plantCount * minSpacePerPlant > maxCapacity) {
  throw new Error("Space required exceeds available space!");
}
