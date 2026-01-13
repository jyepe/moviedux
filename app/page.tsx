"use client";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MoviesGrid from "./components/MoviesGrid";
import Link from "next/link";
import { useMovies } from "./context/MovieContext";

export default function Home() {
  const { movies } = useMovies();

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
