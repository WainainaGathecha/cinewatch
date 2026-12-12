const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

async function tmdbFetch(path, params = {}) {
    if (!API_KEY) {
        throw new Error(
            "Missing VITE_TMDB_API_KEY. Add your TMDB API key, and restart the dev server."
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

// popular movies
export async function getPopularMovies() {
    const data = await tmdbFetch("/movie/popular", {
        language: "en-US",
        page: "1",
    });
    return data.results;
}

// trending movies
export async function getTrendingMovies() {
    const data = await tmdbFetch("/trending/movie/day");
    return data.results;
}

// now playing
export async function getNowPlayingMovies() {
    const data = await tmdbFetch("/movie/now_playing", {
        language: "en-US",
        page: 1,
        region: "KE",
    });

    return data.results;
}

//  search movies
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

// moviegrid
export async function getMoviesByCategory(category, page = 1) {
    const endpoints = {
        popular: "/movie/popular",
        top_rated: "/movie/top_rated",
        now_playing: "/movie/now_playing",
        upcoming: "/movie/upcoming",
        trending: "/trending/movie/week",
    };

    const endpoint = endpoints[category];

    if (!endpoint) {
        throw new Error("Invalid movie Category");
    }

    const data = await tmdbFetch(endpoint, { page });
    return data.results;
}

// trailer

export async function getMovieVideos(id) {
    const data = await tmdbFetch(`/movie/${id}/videos`);
    return data.results;
}
