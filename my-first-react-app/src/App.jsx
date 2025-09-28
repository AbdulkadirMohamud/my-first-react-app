import { useEffect, useState } from "react";
import Search from "./components/Search.jsx";
import MovieCard from './components/MovieCard.jsx'
import {useDebounce} from 'react-use'

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS = { method: "GET" };

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [MovieList, setMovieList] = useState(""); // I used a string, keeping as-is
  const [isLoading, setIsLoading] = useState(""); // I used a string, keeping as-is
  const [debouncedSearchTerm ,  setDebouncedSearchTerm] = useState()

  useDebounce( fn:() => setDebouncedSearchTerm(searchTerm), ms: 500, 
  deps: [searchTerm])

  const fetchMovies = async (query = "") => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/search/movie?query=${query}&api_key=${API_KEY}`,
        API_OPTIONS
      );
      const Data = await res.json();
      setMovieList(Data.results || []);
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage("Error fetching movies. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(searchTerm);
  }, []);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>
        </header>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>
    </main>
  );
};

export default App;
