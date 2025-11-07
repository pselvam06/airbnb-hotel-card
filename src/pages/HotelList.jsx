import React from "react";
import HotelCard from "../components/HotelCard";

export const hotelsData = [
  // 🌴 BEACH RESORTS
  {
    id: 1,
    category: "Beach Resort",
    image: "https://images.pexels.com/photos/20200292/pexels-photo-20200292.jpeg",
    title: "Luxury Beachside Resort",
    location: "Goa, India",
    rating: 4.9,
    reviews: 230,
    pricePerNight: 2400,
    isSuperhost: true,
  },
  {
    id: 2,
    category: "Beach Resort",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title: "Ocean Breeze Villa",
    location: "Kovalam, Kerala",
    rating: 4.7,
    reviews: 180,
    pricePerNight: 3200,
    isSuperhost: false,
  },
  {
    id: 3,
    category: "Beach Resort",
    image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
    title: "Palm Paradise",
    location: "Pondicherry, India",
    rating: 4.8,
    reviews: 215,
    pricePerNight: 2800,
    isSuperhost: true,
  },

  // 🏔️ HILL STAYS
  {
    id: 4,
    category: "Hill Stay",
    image: "https://images.pexels.com/photos/30070557/pexels-photo-30070557.jpeg",
    title: "Mountain Mist Cottage",
    location: "Ooty, India",
    rating: 4.6,
    reviews: 145,
    pricePerNight: 1900,
    isSuperhost: false,
  },
  {
    id: 5,
    category: "Hill Stay",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    title: "Pine Valley Retreat",
    location: "Munnar, Kerala",
    rating: 4.9,
    reviews: 290,
    pricePerNight: 3100,
    isSuperhost: true,
  },
  {
    id: 6,
    category: "Hill Stay",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    title: "Cloud Haven Villa",
    location: "Kodaikanal, India",
    rating: 4.7,
    reviews: 180,
    pricePerNight: 2700,
    isSuperhost: false,
  },

  // 🏙️ CITY APARTMENTS
  {
    id: 7,
    category: "City Apartment",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    title: "Urban Comfort Apartment",
    location: "Chennai, India",
    rating: 4.5,
    reviews: 130,
    pricePerNight: 2200,
    isSuperhost: false,
  },
  {
    id: 8,
    category: "City Apartment",
    image: "https://images.pexels.com/photos/37347/office-sitting-room-executive-sitting.jpg",
    title: "Skyline Executive Suite",
    location: "Bangalore, India",
    rating: 4.8,
    reviews: 310,
    pricePerNight: 4000,
    isSuperhost: true,
  },
  {
    id: 9,
    category: "City Apartment",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
    title: "Central Metro Loft",
    location: "Mumbai, India",
    rating: 4.6,
    reviews: 210,
    pricePerNight: 3500,
    isSuperhost: false,
  },
];
const hotels = hotelsData;

export default function HotelList() {
  return (
    <div className="row">
      {hotels.map((hotel) => (
        <div key={hotel.id} className="col-md-4 mb-4">
          <HotelCard {...hotel} />
        </div>
      ))}
    </div>
  );
}
