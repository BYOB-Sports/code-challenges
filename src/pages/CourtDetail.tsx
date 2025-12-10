"use client";

import { useState, useMemo } from "react";
import { courts } from "../data/mockCourt";
import ReviewForm from "../components/ReviewForm";

export default function CourtDetail({
	id,
	onBack,
}: {
	id: number;
	onBack: () => void;
}) {
	const court = useMemo(() => courts.find((c) => c.id === id), [id]);
	const [reviews, setReviews] = useState<string[]>(court?.reviews ?? []);

	if (!court) {
		return (
			<div className="p-4">
				<p className="text-red-500 font-medium">Court not found.</p>
				<button
					onClick={onBack}
					className="mt-4 text-blue-600 underline text-sm"
				>
					Go Back
				</button>
			</div>
		);
	}

	const addReview = (review: string) => {
		setReviews((prev) => [...prev, review]);
	};

	return (
		<div className="min-h-screen bg-white flex flex-col">
			<header className="sticky top-0 bg-white border-b px-4 py-3 flex items-center gap-2 z-10">
				<button
					onClick={onBack}
					className="text-blue-600 font-medium active:scale-95 transition"
				>
					← Back
				</button>
			</header>

			<main className="px-4 py-6 flex-1">
				<h1 className="text-2xl font-bold text-gray-900">{court.name}</h1>

				<p className="text-gray-600 mt-1">
					{court.location.city}, {court.location.state}
				</p>

				<p className="mt-2 text-lg font-semibold text-yellow-600">
					⭐ {court.rating}
				</p>

				<section className="mt-8">
					<h2 className="text-xl font-semibold mb-3 text-gray-800">Reviews</h2>

					<div className="flex flex-col gap-3">
						{reviews.length > 0 ? (
							reviews.map((review, i) => (
								<div
									key={i}
									className="rounded-lg border border-gray-200 bg-gray-50 p-3 shadow-sm"
								>
									<p className="text-sm text-gray-700 leading-relaxed">
										{review}
									</p>
								</div>
							))
						) : (
							<p className="text-gray-500 text-sm">No reviews yet.</p>
						)}
					</div>
				</section>

				<div className="mt-6">
					<ReviewForm onSubmit={addReview} />
				</div>
			</main>
		</div>
	);
}
