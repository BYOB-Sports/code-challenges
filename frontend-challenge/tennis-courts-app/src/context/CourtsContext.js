import React, { createContext, useContext, useState } from 'react';
import { initialCourts } from '../data/courts';

const CourtsContext = createContext();

export const CourtsProvider = ({ children }) => {
  const [courts, setCourts] = useState(initialCourts);

  const addReview = (courtId, { rating, text }) => {
    setCourts((prevCourts) =>
      prevCourts.map((court) => {
        if (court.id !== courtId) return court;

        const newReview = {
          id: `r-${court.id}-${Date.now()}`,
          author: 'You',
          rating,
          text,
          createdAt: new Date().toISOString(),
        };

        const updatedReviews = [newReview, ...court.reviews];
        const avg =
          updatedReviews.reduce((sum, r) => sum + r.rating, 0) /
          updatedReviews.length;

        return {
          ...court,
          reviews: updatedReviews,
          reviewCount: updatedReviews.length,
          rating: Math.round(avg * 10) / 10,
        };
      })
    );
  };

  return (
    <CourtsContext.Provider value={{ courts, addReview }}>
      {children}
    </CourtsContext.Provider>
  );
};

export const useCourts = () => useContext(CourtsContext);

