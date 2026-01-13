"use client";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MoviesGrid from "./components/MoviesGrid";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Movie } from "./types/movies";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [watchlist, setWatchlist] = useState<number[]>([]);

  useEffect(() => {
    fetch("movies.json")
      .then((response) => response.json())
      .then((data) => setMovies(data))
      .catch((error) => console.error("Error fetching movies:", error));
  }, []);

  const toggleWatchlist = (movieId: number) => {
    if (watchlist.includes(movieId)) {
      setWatchlist(watchlist.filter((id) => id !== movieId));
    } else {
      setWatchlist([...watchlist, movieId]);
    }
  }

  return (
    <div className="App">
      <div className="container">
        <Header />
        <nav>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/watchlist">Watchlist</Link>
            </li>
          </ul>
        </nav>

        <MoviesGrid movies={movies} watchlist={watchlist} />
      </div>

      <Footer />
    </div>
  );
}
