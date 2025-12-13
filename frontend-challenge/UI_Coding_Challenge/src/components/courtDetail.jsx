import { useParams, useNavigate } from "react-router-dom";
import { fetchCourts } from "../api/courtsApi";
import { useEffect, useState } from "react";
import "../styles/courtDetail.css";

export default function CourtDetail() {
  const { id } = useParams();
  const [court, setCourt] = useState(null);
  const [display, setDisplay] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const loadCourt = async () => {
      const courts = await fetchCourts();
      const found = courts.find((c) => c.id === id);
      setCourt(found);
    };

    loadCourt();
  }, [id]);

  if (!court) return <p>Loading...</p>;

  function handleReviewForm() {
    setDisplay(prev => !prev);
    setSubmitted(false); // reset message when reopening
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true); //submission simulated since im not 
                        //working with a database        
    setReviewText("");
  }

  return (
    <div className="outer-container">
      <div className="name-container">
        <h2 className="court-name">{court.name}</h2>
      </div>

      <p>{court.address}</p>
      <p>Average Rating: {court.averageRating}</p>

      <img
        src={court.image || "/map.jpg"}
        alt={court.name}
        style={{ width: "300px", marginTop: "20px" }}
      />

      <img
        src={court.image || "/court.jpg"}
        alt={court.name}
        style={{ width: "300px", marginTop: "20px" }}
      />

      {/* Review button */}
      <button className="reviews-button" onClick={handleReviewForm}>
        Want to leave a review?
      </button>

      {/* Conditionally render the form */}
      {display && (
        <div className="review-form">
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <h3>Leave your review</h3>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Write your review here..."
                required
              />
              <button type="submit">Submit</button>
            </form>
          ) : (
            <p className="success-message">✅ You sent a review!</p>
          )}
        </div>
      )}

      {/* Back button */}
      <button onClick={() => navigate(-1)} className="back-button">
        Back
      </button>
    </div>
  );
}
