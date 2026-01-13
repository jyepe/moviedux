"use client";
import { ReactNode } from "react";
import { WatchlistProvider } from "../context/WatchlistContext";

export default function Providers({ children }: { children: ReactNode }) {
  return <WatchlistProvider>{children}</WatchlistProvider>;
}
