import React, { useState } from "react";
import { FaSearch, FaUserFriends, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import "./SearchBar.css"; // optional styling file

const SearchBar = ({ onSearch }) => {
  const [where, setWhere] = useState("");
  const [when, setWhen] = useState("");
  const [who, setWho] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ where, when, who });
  };

  return (
    <div className="container mt-4 mb-4">
      <form onSubmit={handleSubmit} className="search-bar d-flex align-items-center shadow rounded-pill p-2 bg-white">
        {/* WHERE */}
        <div className="d-flex align-items-center px-3 flex-grow-1 border-end">
          <FaMapMarkerAlt className="me-2 text-danger" />
          <input
            type="text"
            className="form-control border-0"
            placeholder="Where"
            value={where}
            onChange={(e) => setWhere(e.target.value)}
          />
        </div>

        {/* WHEN */}
        <div className="d-flex align-items-center px-3 flex-grow-1 border-end">
          <FaCalendarAlt className="me-2 text-primary" />
          <input
            type="text"
            className="form-control border-0"
            placeholder="When"
            value={when}
            onChange={(e) => setWhen(e.target.value)}
          />
        </div>

        {/* WHO */}
        <div className="d-flex align-items-center px-3 flex-grow-1 border-end">
          <FaUserFriends className="me-2 text-success" />
          <input
            type="text"
            className="form-control border-0"
            placeholder="Who"
            value={who}
            onChange={(e) => setWho(e.target.value)}
          />
        </div>

        {/* SEARCH BUTTON */}
        <button type="submit" className="btn btn-danger rounded-pill px-4 d-flex align-items-center">
          <FaSearch className="me-2" /> Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
