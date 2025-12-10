"use client";

import { useMemo, useState } from "react";
import { courts } from "../data/mockCourt";
import CourtCard from "../components/CourtCard";
import SearchBar from "../components/SearchBar";

export default function CourtList({
	onSelectCourt,
}: {
	onSelectCourt: (id: number) => void;
}) {
	const [query, setQuery] = useState("");

	const filteredCourts = useMemo(() => {
		const lower = query.toLowerCase();
		return courts.filter((court) =>
			court.location.city.toLowerCase().includes(lower)
		);
	}, [query]);

	return (
		<div className="min-h-screen bg-white flex flex-col">
			<header
				className="
    sticky top-0 z-20
    bg-[#EAF059]
    px-4 py-4
    border-b border-black/10
    flex items-center justify-center
  "
			>
				<h1 className="text-2xl font-semibold text-black tracking-tight">
					Tennis Courts
				</h1>
			</header>

			<main className="px-4 py-4 flex-1">
				<SearchBar
					value={query}
					onChange={setQuery}
					onSelectSuggestion={(id) => onSelectCourt(id)}
				/>

				<div className="mt-5 flex flex-col gap-3">
					{filteredCourts.length > 0 ? (
						filteredCourts.map((court) => (
							<CourtCard
								key={court.id}
								court={court}
								onClick={() => onSelectCourt(court.id)}
							/>
						))
					) : (
						<p className="text-gray-500 text-sm mt-4">
							No courts match your search.
						</p>
					)}
				</div>
			</main>
		</div>
	);
}
