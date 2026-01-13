"use client";
import { useState, useEffect } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "../types/movies";

export default function MoviesGrid() {

    const [movies, setMovies] = useState<Movie[]>([]);

    useEffect(() => {
        fetch("movies.json")
        .then(response => response.json())
        .then(data => setMovies(data))
        .catch(error => console.error("Error fetching movies:", error));
    }, []);
        

    return (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {
                movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))
            }
        </div>
    )
}
