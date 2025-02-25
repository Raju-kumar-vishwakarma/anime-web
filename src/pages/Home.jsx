import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Home.css";
import TrendingAnime from "../components/TrendingAnime";

function Home() {
  const [animeList, setAnimeList] = useState([]);
  const [hoveredAnime, setHoveredAnime] = useState(null);

  useEffect(() => {
    axios.get("https://api.jikan.moe/v4/top/anime?limit=10")
      .then(response => setAnimeList(response.data.data))
      .catch(error => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="home-container">
    <h1>Welcome to Raju-Anime</h1>
    <TrendingAnime />
      <h1>Top 10 Series Today</h1>
      <div className="top-anime-grid">
        {animeList.map((anime, index) => (
          <div 
            key={anime.mal_id} 
            className="top-anime-card"
            onMouseEnter={() => setHoveredAnime(anime)}
            onMouseLeave={() => setHoveredAnime(null)}
          >
            <div className="rank">{index + 1}</div>
            <img 
              src={anime.images?.jpg?.image_url || "fallback.jpg"} 
              alt={anime.title} 
            />
            <h3>{anime.title}</h3>

            {/* Hover Effect (Details Box) */}
            {hoveredAnime === anime && (
  <div className="anime-hover-box">
    <h3>{anime.title}</h3>
    <p>⭐ {anime.score || "N/A"} | {anime.year || "Unknown"} | {anime.duration || "N/A"}</p>
    <button className="watch-btn">▶ Watch Series</button>
  </div>
)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;