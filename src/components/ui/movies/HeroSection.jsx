import { useQuery } from "@tanstack/react-query"
import { Play, Plus, Star} from "lucide-react";
import { getTrendingMovies } from "@/lib/tmdb";
import { Link } from "react-router-dom";

export default function HeroSection() {
    const { data: movies, isLoading, error } = useQuery({
        queryKey: ["movies", "trending", "day"],
        queryFn: getTrendingMovies,
    });

    const movie = movies?.[0];

    if (isLoading) {
        return (
            <section className="relative h-[77vh] flex items-center justify-center bg-surface animate-pulse" />
        );
    }

    if (error || !movie) {
        return (
            <section className="relative h-[77vh] w-full flex items-center justify-center">
                <p className="text-on-surface-variant">
                    Couldn't load featured movie
                </p>
            </section>
        )
    }

    return (
        <section className="relative h-[77vh] w-full overflow-hidden ml-5 mr-5">
            {/* Background image + gradient */}
            <div className="absolute inset-0 z-0 flex items-center justify-center">
                <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})` }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-surface via-surface/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-4 z-10 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-primary-container text-on-primary-container text-[10px] font-bold rounded uppercase tracking-widest">
                        Trending
                    </span>
                    <div className="flex items-center text-white">
                        <Star size={14} fill='currentColor'/>
                        <span className="text-xs ml-1">{movie.vote_average.toFixed(1)}</span>
                    </div>
                </div>

                <h2 className="font-display text-primary text-4xl leading-none max-w-xs">
                    {movie.title}
                </h2>

                <p className="text-on-surface-variant max-w-md line-clamp-2">
                    {movie.overview}
                </p>

                <div className="flex gap-3 mt-2">
                    <Link to={`/movie/${movie.id}`} className="flex-1 bg-primary-container text-on-primary-container h-12 rounded-lg font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
                        <Play size={20} fill="currentColor" />
                        Explore Movie
                    </Link>
                    <button className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-lg flex items-center justify-center active:scale-[0.98] transition-transform">
                    <Plus size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
}