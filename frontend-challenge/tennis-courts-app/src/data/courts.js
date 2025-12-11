const baseCourts = [
  { name: 'Riverside Tennis Center', city: 'Austin, TX', surface: 'Hard' },
  { name: 'Lakeside Racquet Club', city: 'Dallas, TX', surface: 'Clay' },
  { name: 'Cedar Park Courts', city: 'Houston, TX', surface: 'Hard' },
  { name: 'Summit View Tennis', city: 'Denver, CO', surface: 'Hard' },
  { name: 'Bayfront Tennis Park', city: 'San Francisco, CA', surface: 'Hard' },
  { name: 'Palm Grove Courts', city: 'Miami, FL', surface: 'Clay' },
  { name: 'Maple Leaf Tennis', city: 'Seattle, WA', surface: 'Hard' },
  { name: 'Brookside Courts', city: 'Chicago, IL', surface: 'Hard' },
  { name: 'Central Racquet Club', city: 'New York, NY', surface: 'Hard' },
  { name: 'Desert Springs Tennis', city: 'Phoenix, AZ', surface: 'Hard' },
];

let idCounter = 1;

function buildCourts() {
  const courts = [];

  for (let i = 0; i < baseCourts.length; i++) {
    const base = baseCourts[i];

    for (let j = 1; j <= 6; j++) {
      const ratingRaw = 3 + (i % 3) + (j % 2) * 0.3;
      const rating = Math.min(5, Math.round(ratingRaw * 10) / 10);

      courts.push({
        id: idCounter.toString(),
        name: j === 1 ? base.name : `${base.name} Court ${j}`,
        city: base.city,
        surface: base.surface,
        rating,
        reviewCount: 1,
        reviews: [
          {
            id: `r-${idCounter}-1`,
            author: 'Local Player',
            rating,
            text: 'Nice courts, easy to book and well maintained.',
            createdAt: '2025-01-01T10:00:00.000Z',
          },
        ],
      });

      idCounter += 1;
    }
  }

  return courts;
}

export const initialCourts = buildCourts();
