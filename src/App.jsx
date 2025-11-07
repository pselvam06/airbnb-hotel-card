import React from "react";
import HotelList from "./pages/HotelList";
import SearchBar from "./components/SearchBar";

export default function App() {
  const handleSearch = (data) => {
    console.log("Search filters:", data);
  };
  return (
    <div className="container py-4">
      <h2 className="mb-4 text-left text-danger fs-4 fw-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>🏨 airbnb</h2>
      <SearchBar onSearch={handleSearch} />
      <HotelList />
    </div>
  );
}
