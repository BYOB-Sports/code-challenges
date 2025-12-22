import { createMockReview } from "@/mock-data/reviews";
import { Review } from "@/types/review";
import { User } from "@/types/user";
import React, { createContext, PropsWithChildren, useEffect } from "react";
import { createMockTennisCourt } from "../mock-data/tennisCourts";
import type { TennisCourt } from "../types/court";

export type CourtsContextType = {
  loading: boolean;
  error: Error | null;
  data: undefined | TennisCourt[];
  submitNewReview: (review: Review) => void;
};

export const CourtsContext = createContext<CourtsContextType>({
  loading: false,
  error: null,
  data: undefined,
  submitNewReview: () => {},
});

type CourtsProviderProps = {};

let MOCK_USERS: User[] = [];
for (let i = 0; i < 10; i++) {
  MOCK_USERS.push({
    id: i.toString(),
    name: "U_" + i.toString(),
    email: "",
  });
}

const NUMBER_OF_MOCK_COURTS = 200;
const MOCK_COURTS_DATA: TennisCourt[] = [];

let mockReviewId = 0;
for (let i = 0; i < NUMBER_OF_MOCK_COURTS; i++) {
  const court = createMockTennisCourt(i.toString());

  // Add 0-5 reviews
  const numberOfReviews = Math.floor(Math.random() * 6);
  for (let reviewIndex = 0; reviewIndex < numberOfReviews; reviewIndex++) {
    const user = MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)];
    const review = createMockReview(
      (mockReviewId++).toString(),
      user.id,
      court
    );
    court.reviews.push(review);
  }

  MOCK_COURTS_DATA.push(court);
}

export function CourtsProvider({
  children,
}: PropsWithChildren<CourtsProviderProps>) {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<Error | null>(null);
  const [data, setData] = React.useState<TennisCourt[] | undefined>(undefined);

  const submitNewReview = (review: Review) => {
    setData((prevData) => {
      if (!prevData) return prevData;

      return prevData.map((court) => {
        if (court.id === review.courtId) {
          return {
            ...court,
            reviews: [...court.reviews, review],
          };
        }
        return court;
      });
    });
  };

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      try {
        // TODO: Replace with real API call
        setData(MOCK_COURTS_DATA);
        setLoading(false);
      } catch (err) {
        setError(err as Error);
        setLoading(false);
      }
    }, 2000);
  }, []);

  return (
    <CourtsContext.Provider
      value={{
        loading,
        error,
        data,
        submitNewReview,
      }}
    >
      {children}
    </CourtsContext.Provider>
  );
}
