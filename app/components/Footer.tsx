export default function Footer() {

    const currentYear = new Date().getFullYear();

    return (
        <div>
            <footer className="bg-movie-slate text-gray-300 p-6 text-center">
                <p className="text-sm">
                    &copy; {currentYear} MovieDux &bull; <span className="text-movie-gold">Premium Cinema Experience</span>
                </p>
            </footer>
        </div>
    )
}