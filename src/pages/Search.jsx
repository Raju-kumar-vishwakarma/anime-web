import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Search.css";

function Search() {
  const [query, setQuery] = useState("");
  const [animeList, setAnimeList] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    try {
      const response = await axios.get(
        `https://api.jikan.moe/v4/anime?q=${query}&limit=10`
      );
      setAnimeList(response.data.data);
    } catch (error) {
      console.error("Error fetching search results:", error);
    }
  };

  return (
    <div className="search-container">
      <h1>Search Anime</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter anime name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="search-results">
        {animeList.map((anime) => (
          <div key={anime.mal_id} className="anime-card">
            <Link to={`/anime/${anime.mal_id}`}>
              <img src={anime.images.jpg.image_url} alt={anime.title} />
            </Link>
            <h3>{anime.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;