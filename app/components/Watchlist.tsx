import { useWatchlist } from "../context/WatchlistContext";

export default function Watchlist() {
    const { watchlist } = useWatchlist();
    
    return (
        <div>
            <h1>Watchlist</h1>
        </div>
    )
}