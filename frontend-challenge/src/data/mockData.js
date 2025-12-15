// Generate 50+ tennis courts with reviews
const generateCourts = () => {
  const locations = [
    'Central Park', 'Riverside Park', 'Prospect Park', 'Flushing Meadows', 'Forest Hills',
    'Brooklyn Bridge Park', 'East River Park', 'Van Cortlandt Park', 'Pelham Bay Park',
    'Astoria Park', 'Fort Greene Park', 'Washington Square Park', 'Tompkins Square Park',
    'McCarren Park', 'Sunset Park', 'Highbridge Park', 'Inwood Hill Park', 'Randalls Island',
    'Roosevelt Island', 'Governors Island', 'Battery Park', 'Hudson River Park', 'Chelsea Piers',
    'Manhattan Beach', 'Coney Island', 'Brighton Beach', 'Rockaway Beach', 'Orchard Beach',
    'Jones Beach', 'Long Beach', 'Montauk', 'Hamptons', 'Southampton', 'East Hampton',
    'Westchester', 'Yonkers', 'White Plains', 'New Rochelle', 'Mount Vernon', 'Peekskill',
    'Stamford', 'Norwalk', 'Bridgeport', 'New Haven', 'Hartford', 'Newport', 'Providence',
    'Boston Common', 'Fenway Park', 'Cambridge', 'Somerville', 'Quincy', 'Worcester'
  ];

  const amenities = [
    ['Lighting', 'Parking', 'Restrooms'],
    ['Lighting', 'Parking'],
    ['Parking', 'Restrooms', 'Water Fountain'],
    ['Lighting', 'Restrooms', 'Pro Shop'],
    ['Parking', 'Restrooms'],
    ['Lighting', 'Parking', 'Restrooms', 'Seating'],
    ['Parking', 'Restrooms', 'Water Fountain', 'Seating'],
    ['Lighting', 'Parking', 'Restrooms', 'Pro Shop', 'Seating'],
    ['Lighting', 'Parking'],
    ['Parking', 'Restrooms', 'Water Fountain']
  ];

  const reviewComments = [
    'Great court with excellent lighting!',
    'Well-maintained surface, highly recommend.',
    'Beautiful location but can get crowded on weekends.',
    'Perfect for evening games, lights work great.',
    'Court surface is in excellent condition.',
    'Love playing here, always clean and well-kept.',
    'Great amenities and easy parking.',
    'One of the best courts in the area!',
    'Surface could use some maintenance.',
    'Good court but parking is limited.',
    'Excellent facilities, highly recommend.',
    'Great for both singles and doubles.',
    'Beautiful setting, very peaceful.',
    'Well-lit and safe for evening play.',
    'Court is always busy but worth the wait.',
    'Professional-grade surface, love it!',
    'Great location with easy access.',
    'Well-maintained, one of my favorites.',
    'Good court but needs better lighting.',
    'Excellent quality, highly recommended!'
  ];

  const authors = [
    'John Smith', 'Sarah Johnson', 'Mike Davis', 'Emily Chen', 'David Wilson',
    'Lisa Anderson', 'Chris Brown', 'Jessica Taylor', 'Robert Martinez', 'Amanda White',
    'James Lee', 'Michelle Garcia', 'Daniel Rodriguez', 'Jennifer Lopez', 'Kevin Moore',
    'Nicole Jackson', 'Brian Thompson', 'Stephanie Harris', 'Matthew Clark', 'Lauren Lewis'
  ];

  const generateReviews = (courtId) => {
    const numReviews = Math.floor(Math.random() * 3) + 3; // 3-5 reviews
    const reviews = [];
    for (let i = 0; i < numReviews; i++) {
      const rating = Math.floor(Math.random() * 2) + 4; // 4-5 stars mostly
      reviews.push({
        id: `${courtId}-review-${i + 1}`,
        author: authors[Math.floor(Math.random() * authors.length)],
        rating: rating,
        comment: reviewComments[Math.floor(Math.random() * reviewComments.length)],
        date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0]
      });
    }
    return reviews;
  };

  const courts = [];
  for (let i = 1; i <= 55; i++) {
    const location = locations[i % locations.length];
    const reviews = generateReviews(i);
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    
    courts.push({
      id: `court-${i}`,
      name: `${location}`,
      location: location,
      image: `https://via.placeholder.com/400x300?text=${encodeURIComponent(location)}`,
      rating: Math.round(avgRating * 10) / 10,
      amenities: amenities[i % amenities.length],
      description: `A well-maintained tennis court located in ${location}. Features include ${amenities[i % amenities.length].join(', ').toLowerCase()}. Perfect for both recreational and competitive play.`,
      reviews: reviews
    });
  }

  return courts;
};

export const courtsData = generateCourts();

