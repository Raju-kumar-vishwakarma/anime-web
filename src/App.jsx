import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AnimeDetails from "./pages/AnimeDetails";
import Navbar from "./components/Navbar";
import Search from "./pages/Search";
import PopularAnime from "./pages/PopularAnime";
import Genres from "./pages/Genres";
import GenreAnime from "./pages/GenreAnime";
import AnimeList from "./pages/AnimeList";
import SearchResults from "./pages/SearchResults";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MangaList from "./pages/MangaList";
import MangaDetails from "./pages/MangaDetails";
import HindiAnime from "./components/HindiAnime";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hindi-anime" element={<HindiAnime />} />
        <Route path="/anime/:id" element={<AnimeDetails />} />
        <Route path="/search" element={<Search />} />
        <Route path="/popular" element={<PopularAnime />} />
        <Route path="/manga" element={<MangaList />} />
        <Route path="/manga/:id" element={<MangaDetails />} />
        <Route path="/genres" element={<Genres />} />
        <Route path="/genre/:id" element={<GenreAnime />} />
        <Route path="/anime-list" element={<AnimeList />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
