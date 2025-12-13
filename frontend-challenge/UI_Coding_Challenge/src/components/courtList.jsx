import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { fetchCourts } from "../api/courtsApi"
import '../styles/courtCard.css'

export function CourtCard({ court, imageRight }) {

  const navigate = useNavigate()

  function handlePageChange() {
    navigate(`/court/${court.id}`)
  }

  return (
    <div className="court-card"
      onClick={handlePageChange}
      style={{ cursor: "pointer" }}>
      <div className="court-card-image">
        <img className="court-image" src="/vite.svg" alt="court" />
      </div>
      <div className="court-details">
        <h3>{court.name}</h3>
        <p>{court.address}</p>
        <p>Average Rating: {court.averageRating}</p>
      </div>
    </div>
  );
}




export default function CourtList({ searchQuery }) {
  const [courts, setCourts] = useState([]);

  useEffect(() => {
    const loadCourts = async () => {
      const data = await fetchCourts();
      setCourts(data);
    };
    loadCourts();
  }, []);

  const filteredCourts = courts.filter((court) => {
    const query = searchQuery.toLowerCase();

    return (
      court.name.toLowerCase().includes(query) ||
      court.address.toLowerCase().includes(query)
    );
  });

  return (
    <div className="outer-container">
      {filteredCourts.length === 0 ? (
        <p>No courts found.</p>
      ) : (
        filteredCourts.map((court) => (
          <CourtCard key={court.id} court={court} />
        ))
      )}
    </div>
  );
}