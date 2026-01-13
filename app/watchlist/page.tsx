import Footer from "../components/Footer";
import Header from "../components/Header";
import Watchlist from "../components/Watchlist";
import Link from "next/link";

export default function WatchlistPage({ watchlist }: { watchlist: number[] }) {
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

        <Watchlist watchlist={watchlist} />
      </div>

      <Footer />
    </div>
  );
}
