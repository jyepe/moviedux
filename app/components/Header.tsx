import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-movie-dark text-white p-6 shadow-lg border-b-4 border-movie-red">
      <div className="flex flex-col items-center justify-center gap-3">
        <Image
          src="/logo.png"
          alt="MovieDux Logo"
          width={300}
          height={100}
          className="h-auto w-auto object-contain"
          priority
        />
        <h2 className="text-2xl font-bold">Its time to watch a movie.</h2>
      </div>
    </header>
  );
}
