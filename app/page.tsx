import Footer from "./components/Footer";
import Header from "./components/Header";
import MoviesGrid from "./components/MoviesGrid";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="grow container mx-auto p-4">
        <MoviesGrid />
      </main>
      <Footer />
    </div>
  );
}
