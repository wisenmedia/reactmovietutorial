import MovieCard from "../components/MovieCard";
import React, {useState, useEffect} from "react";
import { getPopularMovies, searchMovies } from "../services/api"; 
import "../css/Home.css";

function Home() {

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
          try
          {
            const popularMovies = await getPopularMovies();
            setMovies(popularMovies);
          } catch (error) {
            console.error("Error fetching popular movies:", error);
            setError("Failed to load popular movies.");
          }
          finally {
            setLoading(false);
          }
        }
        loadPopularMovies();
    }, []);

    const  handleSearch= async (e) => {
        e.preventDefault();
        if (!searchQuery.trim())  return
              if (loading) return;
                setLoading(true);
                try {
                  const searchedMovies = await searchMovies(searchQuery);
                  setMovies(searchedMovies);
                  setError (null);
                                    
                } catch (error) {
                  setError ("Failed to searching movies...");
                  
                }
                finally {
                  setLoading(false);
                }
        //const query = e.target.elements[0].value;
        //console.log(`Searching for movie: ${query}`);
        setSearchQuery("");  
    }
  return (
    <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input 
                 type="text" 
                 placeholder="Search for movies..." 
                 className="search-input"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 />
            <button type="submit" className="search-button">Search</button>
        </form>
        {error && <div className="error-message">{error}</div>}
        {loading ? (<div className="loading">Loading movies...</div>)
         : (
      <div className="movies-grid">
        {movies.map(
            (movie) => (
                movie.title.toLowerCase().startsWith(searchQuery) &&  (
                      <MovieCard key={movie.id} movie={movie} />
                )
        ))}
      </div>
          )}
    </div>
  )
}
export default Home;