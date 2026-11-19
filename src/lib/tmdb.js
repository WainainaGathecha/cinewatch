const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

async function tmdbFetch(path, params = {}) {
    if (!API_KEY) {
        throw new Error(
            "Missing VITE_TMDB_API_KEY. Copy .env.example to .env, add your TMDB API key, and restart the dev server."
        );
    }

    const url = new URL(`${BASE_URL}${path}`);
    url.searchParams.set("api_key", API_KEY);
    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, value);
    });

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`TMDB request failed (${response.status} ${response.statusText})`);
    }

    return response.json();
}

export async function getPopularMovies() {
    const data = await tmdbFetch("/movie/popular", {
        language: "en-US",
        page: "1",
    });
    return data.results;
}

export async function getTrendingMovies() {
    const data = await tmdbFetch("/trending/movie/day");
    return data.results;
}

export async function searchMovies(query) {
    const data = await tmdbFetch("/search/movie", {
        query,
        language: "en-US",
        page: "1",
    });
    return data.results;
}

// fetch movie details
export async function getMovieDetails(id) {
    return tmdbFetch(`/movie/${id}`, {
        language: "en-US",
        append_to_response: "credits",
    });
}