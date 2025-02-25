import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./GenreAnime.css"; // Make sure to create this file

const GenreAnime = () => {
  const { id } = useParams(); // Get genre ID from URL
  const [animeList, setAnimeList] = useState([]);
  const [genreName, setGenreName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnimeByGenre = async () => {
      try {
        const genreResponse = await axios.get("https://api.jikan.moe/v4/genres/anime");
        const selectedGenre = genreResponse.data.data.find((g) => g.mal_id.toString() === id);
        setGenreName(selectedGenre ? selectedGenre.name : "Unknown Genre");

        const response = await axios.get(`https://api.jikan.moe/v4/anime?genres=${id}`);
        setAnimeList(response.data.data);
      } catch (error) {
        console.error("Error fetching anime by genre:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnimeByGenre();
  }, [id]);

  if (loading) return <h2>Loading anime...</h2>;

  return (
    <div className="genre-anime-container">
      <h1>{genreName} Anime</h1>
      <div className="anime-list">
        {animeList.map((anime) => (
          <Link key={anime.mal_id} to={`/anime/${anime.mal_id}`} className="anime-card">
            <img src={anime.images.jpg.image_url} alt={anime.title} />
            <p>{anime.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default GenreAnime;