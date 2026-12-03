import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMoviesByCategory } from "@/lib/tmdb";
import MovieCard from "@/components/ui/movies/MovieCard";

const categories = {
    popular: "Popular Movies",
    top_rated: "Top Rated Movies",
    now_playing: "Now Playing",
    upcoming: "Upcoming Movies",
    trending: "Trending Movies",
};

export default function MovieGridPage() {
    const  { category } = useParams();
    const {data: movies, isLoading, error } = useQuery({
        queryKey: ["movies", category],
        queryFn: () => getMoviesByCategory(category),
        enabled: Boolean(categories[category]),
    });
    if (!categories[category]) {
        return <p>Category not found</p>;

    }
    if (isLoading) return <p>Loading movies...</p>;

    return (
        <section className="mx-auto max-w-7xl py-6 px-4">
            <h1 className="flex items-center justify-center font-display text-2xl text-primary mb-4 ">
                {categories[category]}
            </h1>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-4">
                {movies?.map(movie => (
                    <Link
                        key={movie.id}
                        to={`/movie/${movie.id}`}
                        className="block"
                    >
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
    )
}