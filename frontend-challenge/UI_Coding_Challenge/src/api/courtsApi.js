const initialCourts = [
  {
    id: '1',
    name: 'Central Park Tennis Courts',
    location: 'New York, NY',
    address: '123 West Meadow Lane, New York, NY 10024',
    averageRating: 4.6,
  },
  {
    id: '2',
    name: 'Golden Gate Park Courts',
    location: 'San Francisco, CA',
    address: '450 Sunset Drive, San Francisco, CA 94122',
    averageRating: 4.2,
  },
  {
    id: '3',
    name: 'Griffith Park Tennis Courts',
    location: 'Los Angeles, CA',
    address: '789 Observatory Way, Los Angeles, CA 90027',
    averageRating: 3.9,
  },
  {
    id: '4',
    name: 'Millennium Park Tennis Club',
    location: 'Chicago, IL',
    address: '210 Lakeshore Plaza, Chicago, IL 60601',
    averageRating: 4.8,
  },
  {
    id: '5',
    name: 'Zilker Park Tennis Courts',
    location: 'Austin, TX',
    address: '365 Barton Springs Road, Austin, TX 78704',
    averageRating: 4.1,
  },
];


// Initialize localStorage with mock data
const initializeStorage = () => {
  if (!localStorage.getItem('courts')) {
    localStorage.setItem('courts', JSON.stringify(initialCourts));
  }

  if (!localStorage.getItem('courtReviews')) {
    localStorage.setItem('courtReviews', JSON.stringify({}));
  }
};


// Fetch all courts
export const fetchCourts = async () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem('courts') || '[]');
};

// Update courts in storage
export const updateCourts = async (courts) => {
  localStorage.setItem('courts', JSON.stringify(courts));
  return courts;
};
