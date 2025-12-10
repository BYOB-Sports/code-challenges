export interface Court {
	id: number;
	name: string;
	location: {
		city: string;
		state: string;
	};
	surface: "Hard" | "Clay" | "Grass";
	lighting: boolean;
	coordinates: {
		lat: number;
		lng: number;
	};
	rating: number;
	reviews: string[];
}

// More realistic cities for the Portland area
const cities = [
	{ city: "Portland", state: "OR" },
	{ city: "Vancouver", state: "WA" },
	{ city: "Beaverton", state: "OR" },
	{ city: "Gresham", state: "OR" },
	{ city: "Hillsboro", state: "OR" },
	{ city: "Tigard", state: "OR" },
];

// Realistic surface types
const surfaces: Court["surface"][] = ["Hard", "Clay", "Grass"];

// Some variety in review examples
const sampleReviews = [
	"Great court, well maintained!",
	"Lighting at night could be better.",
	"Good surface quality and enough space.",
	"Crowded during peak hours but worth it.",
	"Loved playing here with friends!",
	"Would love to see this court resurfaced soon.",
	"One of my favorite courts in the metro area.",
];

// Helper to generate coordinates near Portland
function generateCoordinates() {
	const baseLat = 45.5152;
	const baseLng = -122.6784;
	return {
		lat: baseLat + (Math.random() - 0.5) * 0.2,
		lng: baseLng + (Math.random() - 0.5) * 0.2,
	};
}

export const courts: Court[] = Array.from({ length: 50 }, (_, i) => {
	const cityData = cities[i % cities.length];
	const surface = surfaces[i % surfaces.length];

	return {
		id: i + 1,
		name: `${cityData.city} Court ${i + 1}`,
		location: cityData,
		surface,
		lighting: Math.random() > 0.3, // 70% of courts have lighting
		coordinates: generateCoordinates(),
		rating: parseFloat((Math.random() * 1.5 + 3.5).toFixed(1)), // between 3.5 and 5.0
		reviews: Array.from(
			{ length: Math.floor(Math.random() * 4) },
			() => sampleReviews[Math.floor(Math.random() * sampleReviews.length)]
		),
	};
});
