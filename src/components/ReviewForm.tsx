"use client";

import { useState } from "react";

export default function ReviewForm({
	onSubmit,
}: {
	onSubmit: (review: string) => void;
}) {
	const [text, setText] = useState("");
	const [touched, setTouched] = useState(false);

	const isEmpty = text.trim().length === 0;
	const maxChars = 300;

	const handleSubmit = () => {
		if (isEmpty) return;
		onSubmit(text.trim());
		setText("");
		setTouched(false);
	};

	return (
		<div className="mt-6 bg-white border rounded-xl p-4 shadow-sm">
			<label className="block text-sm font-medium text-gray-700 mb-2">
				Leave a Review
			</label>

			<textarea
				className={`w-full h-28 p-3 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-black
          ${touched && isEmpty ? "border-red-400" : "border-gray-300"}
        `}
				placeholder="Write your thoughts about this court..."
				value={text}
				onBlur={() => setTouched(true)}
				onChange={(e) => {
					if (e.target.value.length <= maxChars) setText(e.target.value);
				}}
			/>

			<div className="flex justify-between text-xs text-gray-500 mt-1">
				{touched && isEmpty ? (
					<span className="text-red-500">Review cannot be empty.</span>
				) : (
					<span></span>
				)}
				<span>
					{text.length}/{maxChars}
				</span>
			</div>

			<button
				onClick={handleSubmit}
				disabled={isEmpty}
				className={`mt-4 w-full py-3 rounded-lg font-medium text-sm transition active:scale-95
          ${
						isEmpty
							? "bg-gray-300 text-gray-600 cursor-not-allowed"
							: "bg-blue-600 text-white hover:bg-blue-700"
					}
        `}
			>
				Submit Review
			</button>
		</div>
	);
}
