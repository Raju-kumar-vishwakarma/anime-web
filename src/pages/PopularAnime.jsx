import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./PopularAnime.css";

const PopularAnime = () => {
  const [popularAnime, setPopularAnime] = useState([]);

  useEffect(() => {
    const fetchPopularAnime = async () => {
      try {
        const response = await axios.get("https://api.jikan.moe/v4/top/anime");
        setPopularAnime(response.data.data);
      } catch (error) {
        console.error("Error fetching popular anime:", error);
      }
    };

    fetchPopularAnime();
  }, []);

  return (
    <div className="popular-anime-container">
      <h1 className="popular-anime">🔥 Popular Anime</h1>
      <div className="popular-anime-grid">
        {popularAnime.map((anime) => (
          <Link to={`/anime/${anime.mal_id}`} className="popular-view-details" key={anime.mal_id}>
          <div key={anime.mal_id} className="popular-anime-card">
            <img src={anime.images.jpg.image_url} alt={anime.title} />
            <h3>{anime.title}</h3>
            <p>⭐ {anime.score || "N/A"}</p>
        
            
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularAnime;