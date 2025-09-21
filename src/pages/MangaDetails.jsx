import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/MangaDetails.css";

const MangaDetails = () => {
  const { id } = useParams();
  const [manga, setManga] = useState(null);

  useEffect(() => {
    fetch(`https://api.jikan.moe/v4/manga/${id}`)
      .then((res) => res.json())
      .then((data) => setManga(data.data))
      .catch((error) => console.error("Error fetching manga:", error));
  }, [id]);

  if (!manga) return <p>Loading...</p>;

  return (
    <div>
      <h1 className=" flex flex-col items-center justify-center">{manga.title}</h1>
      <img src={manga.images.jpg.image_url} alt={manga.title} width="200"  className=" mx-auto py-6"/>
     <div className=" flex justify-around">
     <p><strong>Chapters:</strong> {manga.chapters}</p>
     <p><strong>⭐ Score:</strong> {manga.score}</p>
     </div>
      <p className=" p-6">{manga.synopsis}</p>
     
    </div>
  );
};

export default MangaDetails;