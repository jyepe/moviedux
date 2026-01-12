import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="bg-movie-dark text-white p-6 shadow-lg border-b-4 border-movie-red">
        <div className="flex items-center justify-center gap-3">
          <Image src="/icon.png" alt="MovieDux Icon" width={40} height={40} className="rounded-lg" />
          <h1 className="text-3xl font-bold tracking-wide">
            MovieDux
          </h1>
        </div>
      </header>
      <main className="grow container mx-auto p-4">
        {/* Main content will go here */}
      </main>
      <footer className="bg-movie-slate text-gray-300 p-6 text-center">
        <p className="text-sm">
          &copy; 2026 MovieDux &bull; <span className="text-movie-gold">Premium Cinema Experience</span>
        </p>
      </footer>
    </div>
  );
}
