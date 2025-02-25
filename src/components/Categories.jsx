// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./Categories.css";

// const categories = ["Action", "Adventure", "Comedy", "Romance", "Horror", "Isekai", "Sports"];

// const Categories = () => {
//   const [selectedCategory, setSelectedCategory] = useState("Action");
//   const [animeList, setAnimeList] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchAnimeByCategory = async () => {
//       setLoading(true);
//       try {
//         const response = await axios.get(`https://api.jikan.moe/v4/anime?q=${selectedCategory}&limit=10`);
//         setAnimeList(response.data.data);
//       } catch (error) {
//         console.error("Error fetching anime by category:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAnimeByCategory();
//   }, [selectedCategory]);

//   return (
//     <div className="categories-container">
//       <h2 className="categories-title">Anime Categories</h2>
//       <div className="categories-tabs">
//         {categories.map((category) => (
//           <button key={category} className={selectedCategory === category ? "active" : ""} onClick={() => setSelectedCategory(category)}>
//             {category}
//           </button>
//         ))}
//       </div>

//       {loading ? (
//         <h3>Loading {selectedCategory} Anime...</h3>
//       ) : (
//         <div className="anime-grid">
//           {animeList.map((anime) => (
//             <div key={anime.mal_id} className="anime-card">
//               <img src={anime.images.jpg.image_url} alt={anime.title} className="anime-image" />
//               <h3>{anime.title}</h3>
//               <p>⭐ {anime.score || "N/A"}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Categories;
