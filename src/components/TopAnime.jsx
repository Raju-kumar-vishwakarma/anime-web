// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./TopAnime.css";

// const TopAnime = () => {
//   const [animeList, setAnimeList] = useState([]);

//   useEffect(() => {
//     const fetchTopAnime = async () => {
//       try {
//         const response = await axios.get("https://api.jikan.moe/v4/top/anime");
//         setAnimeList(response.data.data.slice(0, 10)); // Top 10 only
//       } catch (error) {
//         console.error("Error fetching anime:", error);
//       }
//     };

//     fetchTopAnime();
//   }, []);

//   return (
//     <div className="top-anime-container">
//       <h1 className="top-anime-title">Welcome to Raju-Anime <br /> Top 10 Series Today</h1>
//       <div className="anime-grid">
//         {animeList.map((anime, index) => (
//           <div key={anime.mal_id} className="anime-card">
//             <span className="anime-rank">{index + 1}</span>
//             <img src={anime.images.jpg.image_url} alt={anime.title} className="anime-image" />
//             <h3>{anime.title}</h3>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TopAnime;