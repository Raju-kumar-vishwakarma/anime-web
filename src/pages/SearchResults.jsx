import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const SearchResults = () => {
  const { query } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    axios.get(`https://api.jikan.moe/v4/anime?q=${query}&limit=10`)
      .then((response) => {
        setResults(response.data.data);
      })
      .catch((error) => console.error(error));
  }, [query]);

  return (
    <div className="search-results">
      <h2>Search Results for "{query}"</h2>
      <div className="anime-grid">
        {results.map((anime) => (
          <div key={anime.mal_id} className="anime-card">
            <img src={anime.images.jpg.image_url} alt={anime.title} />
            <p>{anime.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;