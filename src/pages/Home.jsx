import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import UpcomingAnime from "../components/UpcomingAnime";
import PopularAnime from "../pages/PopularAnime";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

function Home() {
  const [animeList, setAnimeList] = useState([]);
  const [featuredAnime, setFeaturedAnime] = useState([]);
  const [activeTab, setActiveTab] = useState("recent");

  useEffect(() => {
    axios.get("https://api.jikan.moe/v4/top/anime?limit=10")
      .then(response => {
        setAnimeList(response.data.data);
        setFeaturedAnime(response.data.data.slice(0, 5));
      })
      .catch(error => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="bg-gray-900 text-white py-10">
      <Carousel 
        showThumbs={false} 
        infiniteLoop 
        autoPlay 
        interval={4000} 
        className="w-full"
      >
        {featuredAnime.map(anime => (
          <div key={anime.mal_id} className="relative w-full h-[500px] flex flex-col justify-center items-start px-10">
            <img src={anime.images.jpg.image_url} alt={anime.title} className="w-full h-full object-cover opacity-80"/>
            <div className="absolute left-10 bottom-20 z-10">
              <div className=" text-base font-bold mb-2">{anime.title}</div>
              <p className="text-lg">⭐ {anime.score} | {anime.year} | {anime.duration}</p>
              <div className="mt-4 flex space-x-3">
                {anime.genres.map(genre => (
                  <span key={genre.mal_id} className="bg-yellow-500 text-black px-3 py-1 rounded-lg text-sm">{genre.name}</span>
                ))}
              </div>
              <Link to={`/anime/${anime.mal_id}`} className="mt-5 inline-block bg-yellow-500 text-black px-6 py-2 rounded-lg font-bold text-lg">▶ Watch Series</Link>
            </div>
          </div>
        ))}
      </Carousel>

      <div className="container mx-auto py-10 px-5">
        
        <div className="flex items-center space-x-6 mb-4">
        <span className="text-3xl font-bold text-center">Series</span>
          <span className={`cursor-pointer ${activeTab === "recent" ? "text-yellow-500 font-bold" : "text-gray-400"}`} onClick={() => setActiveTab("recent")}>Recent</span>
          <span className={`cursor-pointer ${activeTab === "popular" ? "text-yellow-500 font-bold" : "text-gray-400"}`} onClick={() => setActiveTab("popular")}>Upcoming</span>
        </div>
        <hr className="border-gray-600 mb-6" />

        {activeTab === "recent" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {animeList.map((anime) => (
              <Link to={`/anime/${anime.mal_id}`} key={anime.mal_id} className="relative bg-gray-800 rounded-lg overflow-hidden transition transform hover:scale-105">
                <img src={anime.images.jpg.image_url} alt={anime.title} className="w-full h-auto object-cover border-2 border-yellow-500" />
                <h3 className="text-center text-yellow-400 font-bold p-2">{anime.title}</h3>
              </Link>
            ))}
          </div>
        ) : (
          <UpcomingAnime />
          
        )}
      </div>

     
    </div>
  );
}

export default Home;