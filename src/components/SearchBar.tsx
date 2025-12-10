"use client";

import { useState, useEffect, useRef } from "react";
import { courts } from "../data/mockCourt";

export default function SearchBar({
	value,
	onChange,
	onSelectSuggestion,
}: {
	value: string;
	onChange: (v: string) => void;
	onSelectSuggestion: (id: number) => void;
}) {
	const [suggestions, setSuggestions] = useState<typeof courts>([]);
	const wrapperRef = useRef<HTMLDivElement | null>(null);

	// Filter by CITY
	useEffect(() => {
		if (!value.trim()) {
			setSuggestions([]);
			return;
		}

		const lower = value.toLowerCase();
		const matches = courts.filter((court) =>
			court.location.city.toLowerCase().includes(lower)
		);

		setSuggestions(matches.slice(0, 5));
	}, [value]);

	// Close dropdown on outside click
	useEffect(() => {
		function handleClick(e: MouseEvent) {
			if (!wrapperRef.current?.contains(e.target as Node)) {
				setSuggestions([]);
			}
		}

		document.addEventListener("mousedown", handleClick);
		return () => document.removeEventListener("mousedown", handleClick);
	}, []);

	return (
		<div ref={wrapperRef} className="relative w-full">
			<input
				className="w-full px-4 py-3 border border-gray-300 rounded-full shadow-sm
        text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none text-black"
				placeholder="Search by city..."
				value={value}
				onChange={(e) => onChange(e.target.value)}
			/>

			{suggestions.length > 0 && (
				<div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-md z-20">
					{suggestions.map((court) => (
						<button
							key={court.id}
							onClick={() => {
								onSelectSuggestion(court.id);
								setSuggestions([]);
							}}
							className="w-full text-left px-4 py-2 text-sm active:bg-gray-100 hover:bg-gray-50"
						>
							{court.location.city}, {court.location.state}
						</button>
					))}
				</div>
			)}
		</div>
	);
}
