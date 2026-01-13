"use client";
import { useState, useEffect } from "react";

export default function MoviesGrid() {

    const [movies, setMovies] = useState([]);

    useEffect(() => {
        fetch("movies.json")
        .then(response => response.json())
        .then(data => setMovies(data))
        .catch(error => console.error("Error fetching movies:", error));
    }, []);
        

    return (
        <div className="w-full">
            <h1 className="text-3xl font-bold text-center mb-6">{movies.length} movies found</h1>
        </div>
    )
}