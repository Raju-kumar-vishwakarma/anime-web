import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./UpcomingAnime.css"; // Styling

const UpcomingAnime = () => {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUpcomingAnime = async () => {
      try {
        const response = await axios.get("https://api.jikan.moe/v4/top/anime?filter=upcoming");
        console.log("Upcoming Anime:", response.data);
        setAnimeList(response.data.data);
      } catch (error) {
        console.error("Error fetching upcoming anime:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchUpcomingAnime();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading upcoming anime.</h2>;

  return (
    <div className="upcoming-anime-container">
      <h2 className="text-2xl font-extrabold">🔥 UPCOMING ANIME</h2>
      <div className="upcoming-anime-grid">
        {animeList.map((anime) => (
          <Link to={`/anime/${anime.mal_id}`} className="upcoming-view-details" key={anime.mal_id}>
            <div className="upcoming-anime-card">
              <img src={anime.images.jpg.image_url} alt={anime.title} className="upcoming-anime-image" />
              <h3>{anime.title}</h3>
              <p>Release Year: {anime.aired.prop.from.year || "TBA"}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default UpcomingAnime;