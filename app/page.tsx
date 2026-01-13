"use client";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MoviesGrid from "./components/MoviesGrid";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Movie } from "./types/movies";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    fetch("movies.json")
      .then((response) => response.json())
      .then((data) => setMovies(data))
      .catch((error) => console.error("Error fetching movies:", error));
  }, []);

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

        <MoviesGrid movies={movies} />
      </div>

      <Footer />
    </div>
  );
}
