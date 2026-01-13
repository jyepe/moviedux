"use client";
import { useState, useEffect } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "../types/movies";

export default function MoviesGrid() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [genre, setGenre] = useState("All");
  const [rating, setRating] = useState("All");

  useEffect(() => {
    fetch("movies.json")
      .then((response) => response.json())
      .then((data) => setMovies(data))
      .catch((error) => console.error("Error fetching movies:", error));
  }, []);

  const matchesGenre = (movie: Movie, genre: string) => {
    if (genre === "All") return true;
    return movie.genre === genre;
  }

  const matchesRating = (movie: Movie, rating: string) => {
    switch (rating) {
      case "All":
        return true;
      case "Good":
        return parseFloat(movie.rating) >= 8;
      case "Ok":
        return parseFloat(movie.rating) >= 5 && parseFloat(movie.rating) < 8;
      case "Bad":
        return parseFloat(movie.rating) < 5;
      default:
        return true;
    }
  }

  const matchesSearch = (movie: Movie, searchTerm: string) => {
    return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
  }

  const filteredMovies = movies.filter((movie) => matchesGenre(movie, genre)  && matchesRating(movie, rating) &&  matchesSearch(movie, searchTerm));

  return (
    <div>
      <input
        type="text"
        placeholder="Search for a movie..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <div className="filter-bar">
        <div className="filter-slot">
          <label>Genre</label>
          <select className="filter-dropdown" value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="All">All</option>
            <option value="drama">Drama</option>
            <option value="fantasy">Fantasy</option>
            <option value="horror">Horror</option>
            <option value="action">Action</option>
          </select>
        </div>

        <div className="filter-slot">
          <label>Rating</label>
          <select className="filter-dropdown" value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value="All">All</option>
            <option value="Good">Good</option>
            <option value="Ok">Ok</option>
            <option value="Bad">Bad</option>
          </select>
        </div>
      </div>
      
      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
