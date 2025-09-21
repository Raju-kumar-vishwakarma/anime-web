import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; 
import "../styles/MangaList.css";

const MangaList = () => {
  const [manga, setManga] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://api.jikan.moe/v4/manga")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch manga data");
        return res.json();
      })
      .then((data) => {
        setManga(data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching manga:", error);
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="loading">Loading Manga...</h2>; 
  if (error) return <h2 className="error">Error: {error}</h2>; 

  return (
    <div className="manga-container">
      <h2 className="manga-title">Manga List</h2>
      <div className="manga-grid">
        {manga.map((item) => (
          <div
            key={item.mal_id}
            className="manga-card"
            onClick={() => navigate(`/manga/${item.mal_id}`)} 
          >
            <img src={item.images.jpg.image_url} alt={item.title} className="manga-img" />
            <p className="manga-name">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MangaList;