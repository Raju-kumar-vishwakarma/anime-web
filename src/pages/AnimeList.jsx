import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AnimeList.css"; // Make sure this file exists

const AnimeList = () => {
  const [anime, setAnime] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://api.jikan.moe/v4/top/anime") // Fetch top anime
      .then((response) => setAnime(response.data.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="anime-list">
      <h1>Top Anime</h1>
      
      {/* Search Box */}
      <input 
        type="text" 
        placeholder="Search anime..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} 
      />

      {/* Display Anime */}
      <div className="anime-grid">
        {anime
          .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
          .map((item) => (
            <div key={item.mal_id} className="anime-card">
              <Link to={`/anime/${item.mal_id}`}>
                <img src={item.images.jpg.image_url} alt={item.title} />
                <h3>{item.title}</h3>
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
};

export default AnimeList;