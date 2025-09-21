import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { GoGoAnime } from 'gogoanime-api';
import "./AnimeDetails.css"; // Ensure this file exists

const AnimeDetails = () => {
  const { id } = useParams(); // Get anime ID from the URL
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch anime details from API
  useEffect(() => {
    const fetchAnimeDetails = async () => {
      try {
        const response = await axios.get(`https://api.jikan.moe/v4/anime/${id}`);
        setAnime(response.data.data);
      } catch (error) {
        console.error("Error fetching anime details:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchAnimeDetails();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading anime details.</h2>;

  return (
    <div className="anime-details-container">
      <img src={anime.images.jpg.image_url} alt={anime.title} className="anime-image" />
      <div className="anime-info">
        <h1>{anime.title}</h1>
        <p><strong>Episodes:</strong> {anime.episodes || "Unknown"}</p>
        <p><strong>⭐ Rating:</strong> {anime.score || "N/A"}</p>
        <p><strong>Synopsis:</strong> {anime.synopsis}</p>
        
        {/* Watch Now Button */}
        <div className="buttons">
          <a
            href={`https://gogoanimehd.io/search.html?keyword=${anime.title}`} 
            target="_blank"
            rel="noopener noreferrer"
            className="watch-now"
          >
            🎥 Watch Now
          </a>
        </div>
      </div>
    </div>
    
  );
};

export default AnimeDetails;