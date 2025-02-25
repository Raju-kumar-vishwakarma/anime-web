import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Genres.css"; // Make sure to create this file

const Genres = () => {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch genres from Jikan API
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await axios.get("https://api.jikan.moe/v4/genres/anime");
        setGenres(response.data.data);
      } catch (error) {
        console.error("Error fetching genres:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGenres();
  }, []);

  if (loading) return <h2>Loading genres...</h2>;

  return (
    <div className="genres-container">
      <h1>Browse Anime by Genre</h1>
      <div className="genres-list">
        {genres.map((genre) => (
            <Link key={genre.mal_id} to={`/genre/${genre.mal_id}`} className="genre-card">            {genre.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Genres;