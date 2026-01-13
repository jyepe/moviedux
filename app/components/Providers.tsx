"use client";
import { ReactNode } from "react";
import { WatchlistProvider } from "../context/WatchlistContext";
import { MovieProvider } from "../context/MovieContext";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MovieProvider>
      <WatchlistProvider>{children}</WatchlistProvider>
    </MovieProvider>
  );
}
