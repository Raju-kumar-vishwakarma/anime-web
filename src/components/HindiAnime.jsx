import React, { useEffect, useState } from "react";

const HindiAnime = () => {
    const [animeList, setAnimeList] = useState([]);

    useEffect(() => {
        fetch("/hindi_anime_data.json")
            .then((res) => res.json())
            .then((data) => setAnimeList(data))
            .catch((err) => console.error("Failed to load data", err));
    }, []);

    return (
        <div>
            <h2>📺 Hindi Dubbed Anime – Raju-Anime</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                {animeList.map((anime, index) => (
                    <div
                        key={index}
                        style={{
                            width: "200px",
                            border: "1px solid #ccc",
                            borderRadius: "12px",
                            padding: "10px",
                            backgroundColor: "#f9f9f9",
                        }}
                    >
                        <img
                            src={anime.image || "/placeholder.jpg"}
                            alt={anime.title || "Anime"}
                            style={{ width: "100%", borderRadius: "8px" }}
                        />
                        <h3 style={{ fontSize: "1rem", margin: "10px 0" }}>
                            {anime.title || "Untitled"}
                        </h3>
                        <p style={{ fontSize: "0.9rem", color: "#666" }}>
                          {anime.genre ? anime.genre.join(", ") : ""}
                        </p>
            <a href={anime.link} target="_blank" rel="noreferrer">
              🔗 Watch on Crunchyroll
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HindiAnime;