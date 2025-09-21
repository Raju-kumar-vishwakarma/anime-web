import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Search.css";
import "tailwindcss";

function Search() {
  const [query, setQuery] = useState("");
  const [animeList, setAnimeList] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    try {
      const response = await axios.get(
        `https://api.jikan.moe/v4/anime?q=${query}&limit=15`
      );
      setAnimeList(response.data.data);
    } catch (error) {
      console.error("Error fetching search results:", error);
    }
  };

  return (
    <div className="search-container">
      <span className="search-Anime">Search Anime</span>
      <form onSubmit={handleSearch}>
        <input 
          type="text"
          placeholder="Enter anime name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        className="search-input-anime border-2 border-yellowgreen"/>
        <button className="search-btn" type="submit">Search</button>
      </form>

      <div className="search-results">
        {animeList.map((anime) => (
          <div key={anime.mal_id} className="search-anime-card">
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