// import { useEffect, useState } from "react";
// import axios from "axios";
// import Slider from "react-slick";
// import { Link } from "react-router-dom";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import "./TrendingAnime.css"; // Don't forget to create this file

// const TrendingAnime = () => {
//   const [trendingAnime, setTrendingAnime] = useState([]);

//   useEffect(() => {
//     const fetchTrendingAnime = async () => {
//       try {
//         const response = await axios.get("https://api.jikan.moe/v4/top/anime");
//         setTrendingAnime(response.data.data.slice(0, 10)); // Get top 10 trending anime
//       } catch (error) {
//         console.error("Error fetching trending anime:", error);
//       }
//     };

//     fetchTrendingAnime();
//   }, []);

//   const settings = {
//     dots: true ,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 5,
//     slidesToScroll: 1,
//     autoplay: false,
//     autoplaySpeed: 3000,
//   };

//   return (
//     <div className="trending-container ">
//       <h2>🔥 Trending Anime</h2>
//       <Slider {...settings}>
//         {trendingAnime.map((anime) => (
//           <div key={anime.mal_id} className="anime-slide">
//             <Link to={`/anime/${anime.mal_id}`} >
//               <img src={anime.images.jpg.image_url} alt={anime.title} />
//               <p className="trending-p">{anime.title}</p>
//             </Link>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// };

// export default TrendingAnime;