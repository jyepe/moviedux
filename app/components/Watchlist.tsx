import { useWatchlist } from "../context/WatchlistContext";
import { useMovies } from "../context/MovieContext"; 
import MovieCard from "./MovieCard";

export default function Watchlist() {
    const { watchlist } = useWatchlist();
    const { movies } = useMovies();
    
    return (
        <div>
            <h1>Watchlist</h1>
            <div className="watchlist">
                {watchlist.map(id => {
                    const movie = movies.find(movie => movie.id === id);
                    if (movie) {
                        return <MovieCard key={movie.id} movie={movie} />
                    }
                    return null;
                })}

            </div>
        </div>
    )
}