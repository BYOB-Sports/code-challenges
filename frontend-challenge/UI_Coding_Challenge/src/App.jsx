import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import CourtList from "./components/CourtList";
import CourtDetail from "./components/CourtDetail";
import "./App.css";

function App() {
  const [headerOpen, setHeaderOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.body.style.overflow = headerOpen ? "hidden" : "auto";
  }, [headerOpen]);

  return (
    <Router>
      <header className={`app-header ${headerOpen ? "open" : ""}`}>
        <div className="header-top">
          <h1 className="app-title">Tennis Courts</h1>

          <button
            className="header-toggle"
            onClick={() => setHeaderOpen(prev => !prev)}
          >
            V
          </button>
        </div>

        {headerOpen && (
          <div className="header-expanded">
            <input
              type="text"
              placeholder="Search courts..."
              className="search-input"
              value={searchQuery}
              autoFocus
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setHeaderOpen(false);
                }
              }}
            />


          </div>
        )}
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={<CourtList searchQuery={searchQuery} />}
          />
          <Route path="/court/:id" element={<CourtDetail />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>© Privacy Policy · Terms and Conditions</p>
      </footer>
    </Router>
  );
}

export default App;
