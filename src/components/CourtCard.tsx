"use client";

import type { Court } from "../data/mockCourt";
import { MapPin, Star } from "lucide-react";

export default function CourtCard({
	court,
	onClick,
}: {
	court: Court;
	onClick: () => void;
}) {
	return (
		<button
			onClick={onClick}
			className="
        w-full text-left
        dark:bg-white
        border border-gray-300
        rounded-2xl
        p-5
        shadow-md
        hover:shadow-xl
        transition-all
        active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-blue-500

      "
		>
			<div className="flex justify-between items-center mb-2">
				<h3 className="text-lg font-semibold text-gray-900">{court.name}</h3>

  				<div className="flex items-center gap-1 bg-yellow-200 text-yellow-800 px-2 py-0.5 rounded-full text-xs font-medium shadow-sm">
					<Star size={12} className="fill-yellow-500 text-yellow-500" />
					{court.rating}
				</div>
			</div>

			<div className="flex items-center text-gray-700 text-sm">
				<MapPin size={14} className="mr-1 text-blue-600" />
				{court.location.city}, {court.location.state}
			</div>

			<div className="mt-3">
				<span
					className={`
            text-xs font-medium px-2 py-1 rounded-md shadow-sm
            ${
							court.surface === "Clay"
								? "bg-red-100 text-red-700"
								: court.surface === "Grass"
								? "bg-green-100 text-green-800"
								: "bg-blue-100 text-blue-800"
						}
          `}
				>
					{court.surface} Court
				</span>
			</div>
		</button>
	);
}
