import { useQuery } from "@tanstack/react-query";
import MovieCard from "./MovieCard";
import { getNowPlayingMovies } from "@/lib/tmdb";
import { Link } from "react-router-dom";

export default function NowPlaying() {
    const {
        data: movies,
        isLoading,
        error,
    } = useQuery({
        queryKey: ["movies", "now-playing"],
        queryFn: getNowPlayingMovies,
    });

    if (isLoading) {
        return <p className="text-on-surface-variant px-4">Loading...</p>;
    }

    if (error) {
        return <p className="text-primary-container px-4">Error: {error.message}</p>;
    }

        return (
            <section className="mt-8">
                <div className="flex justify-between items-end px-4 mb-4">

                    <h3 className="font-display text-primary text-xl">
                        Now Playing
                    </h3>

                    <Link
                        to="/movies/now_playing"
                        className="text-xs text-primary uppercase tracking-wider"
                    >
                        See All
                    </Link>
                </div>

                <div className="flex gap-4 overflow-x-auto scroll-hide px-4">
                    {movies?.map((movie) => (
                        <Link key={movie.id} to={`/movie/${movie.id}`} className="w-40 shrink-0">
                            <MovieCard
                                title={movie.title}
                                rating={movie.vote_average.toFixed(1)}
                                posterUrl={
                                    movie.poster_path
                                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                        : "/placeholder-poster.png"
                                }
                            />
                        </Link>
                    ))}
                </div>
            </section>
        );
}