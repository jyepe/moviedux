import Image from "next/image";
import type { Movie } from "../types/movies";
import { useWatchlist } from "../context/WatchlistContext";

export default function MovieCard({ movie }: { movie: Movie }) {
    const { watchlist, toggleWatchlist } = useWatchlist();
    const isWatchlisted = watchlist.includes(movie.id);

    const handleImageError = (e: unknown) => {
        if (e instanceof Event && "target" in e && e.target instanceof HTMLImageElement) {
            e.target.src = "/images/default.jpg";
        }
    }

    const getRatingColor = (rating: string) => {
        const ratingNumber = parseFloat(rating);
        if (ratingNumber >= 8) return "text-green-500";
        if (ratingNumber >= 5) return "text-yellow-500";
        return "text-red-500";
    };

    return (
      <div
        key={movie.id}
        className="bg-movie-slate text-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 flex flex-col"
      >
        <div className="relative aspect-2/3 w-full bg-gray-800">
          <Image
            src={`/images/${movie.image}`}
            alt={movie.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={handleImageError}
          />
        </div>
        <div className="p-4 flex flex-col grow items-center text-center">
          <h2
            className="text-lg font-bold mb-1 truncate w-full"
            title={movie.title}
          >
            {movie.title}
          </h2>
          <div className="flex items-center gap-2">
            <p className="text-sm text-gray-400 capitalize">{movie.genre}</p>
            <div className="flex items-center gap-1">
                <span className="text-movie-gold text-lg">★</span>
                <span className={`font-medium ${getRatingColor(movie.rating)}`}>{movie.rating}</span>
            </div>
          </div>
          <label className="switch">
            <input type="checkbox" checked={isWatchlisted} onChange={() => toggleWatchlist(movie.id)} />
            <span className="slider">
              <span className="slider-label">{isWatchlisted ? "Remove from Watchlist" : "Add to Watchlist"}</span>
            </span>
          </label>
        </div>
      </div>
    );
}