import { useParams } from "react-router-dom";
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
        <section className="px-4 py-8">
            <h1 className="font-display text-2xl text-primary mb-6">
                {categories[category]}
            </h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                {movies?.map(movie => (
                    <MovieCard key={movie.id} title={movie.title} rating={movie.vote_average.toFixed(1)} posterUrl={
                        movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : "/placeholder-poster.png"
                    } />
                ))}

            </div>

        </section>
    )
}