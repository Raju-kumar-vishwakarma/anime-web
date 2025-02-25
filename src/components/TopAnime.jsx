// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";
// import "./TopAnime.css"; // Ensure this CSS file exists

// const TopAnime = () => {
//   const [topAnimes, setTopAnimes] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchTopAnime = async () => {
//       try {
//         const response = await axios.get("https://api.jikan.moe/v4/top/anime");
//         setTopAnimes(response.data.data);
//       } catch (error) {
//         console.error("Error fetching top anime:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTopAnime();
//   }, []);

//   if (loading) return <h2>Loading Top Anime...</h2>;

//   return (
//     <div className="top-anime-container">
//       <h2 className="top-anime-title">🏆 Top Anime</h2>
//       <div className="anime-grid">
//         {topAnimes.slice(0, 10).map((anime) => (
//           <div key={anime.mal_id} className="anime-card">
//             <Link to={`/anime/${anime.mal_id}`} className="anime-link">
//               <img src={anime.images.jpg.image_url} alt={anime.title} className="anime-image" />
//               <div className="anime-info">
//                 <h3>{anime.title}</h3>
//                 <p>⭐ {anime.score || "N/A"}</p>
//                 <p>🎥 {anime.episodes || "Unknown"} Episodes</p>
//               </div>
//             </Link>

//             {/* 🎥 Watch Now Button */}
//             <a
//               href={`https://gogoanimehd.io/search.html?keyword=${anime.title}`}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="watch-now-btn"
//             >
//               🎥 Watch Now
//             </a>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TopAnime;