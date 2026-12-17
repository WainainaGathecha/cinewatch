# CineWatch

## Product Requirements Document

**Project**: Cinewatch
**Document**: Product Direction and Feature Specification
**Version**: 1.0 - Proposed Redesign
**Status**: Draft
**Product Category**: Movie Discovery Application
**Primary Data Provider**: TMDB

### 1. Executive Summary

Cinewatch is a movie discovery application designed to simplify and accelerate the process of finding movies to watch.

The initial concept focused on displaying popular and trending movies, allowing users to browse available titles and access additional information through individual movie detail pages.

The proposed redesign shifts the product's primary focus from general movie browsing to preference-based movie discovery.

Rather than requiring users to browse through large collections of movies in search of something interesting, Cinewatch will allow them to specify their preferences through a set of discovery filters. The application will use these preferences to retrieve relevant movies from TMDB and present them in an accessible, interactive interface.

Users will be able to explore matching movies, select individual titles, review relevant information and watch availbale trailers without leaving the discovery experience.

The objective is to reduce the effort and time required to move from wanting to watch a movie to identifying a suitable option.

### 2. Product Vision

*Makwe finding a movie to watch faster, simpler, and more intentional.

Cinewatch aims to become a practical movie discovery tool that helps users identify movies based on what they currently feel like watching.

The product should prioritise relevance, usability and efficiency over displaying large quantities of movie information.

#### 2.1 Problem Statement

Finding a movie to watch can involve considerable browsing, comparing titles , reading descriptions and navigating between different pages.

Traditional movie catalogues primarily organize content around popularity, release dates, genres or trending status. Although these categories are useful, they do not always address the immediate preferences of someone looking for a particular type of movie.

Cinewatch intends to address this problem by making user preferences the starting point of the discovery process.

#### 2.2 Value Proposition

Cinewatch enables users to:

- Define the type of movie they want to watch

- Discover movies that match their preferences

- Compare relevant titles without unnecessary navigation

- Access essential movie information quickly

- Preview available trailers within the discovery experience

The product's value should be measured by how effectively it helps users find suitable movies, rather than by the number of titles displayed.

### 3. Proposed User Experience

The redesigned application will follow a 3-stage discovery journey.

#### 3.1 Stage 1: Define Discovery Preferences

The homepage will retain its existing navigation and branding structure.

However, the current trending hero section will no longer be the primary content immediately below the navigation bar.

It will be replaced by a discovery interface where users can specify their movie preferences.

Proposed filters include:

|  Filter  |  Description  |  TMDB Parameter  |
|  -----  |  ------  |  -------  |
|  Genre  |  Filter movies by one or more genres  |  with_genres  |
|  Release period  |  Define a release date range  |  primary_release_date.gte, primary_release_date.lte  |
|  Minimum rating  |  Set a minimum user rating  |  vote_average.gte  |
|  Maximum rating  |  Set an acceptable movie duration  |  with_runtime.lte  |
|  Sorting  |  Determine how results are ordered  |  sort_by  |
|  Language  |  Filter by original language  |  with_original_language  |

The initial implementation should prioritize the first five filters. Language can be introduced as an additional option.

The interface should remain simple and avoid overwhelming users with too many controls.

Primary interaction: The user selects their preferences and activates a discovery action, provisionally labelled "Find Movies"

#### 3.2 Stage 2: Displaying Matching movies

After the user submits their preferences, Cinewatch will request matching movies through the TMDB Discover API.

The returned movies will be displayed in a responsive collection.

Each movie card should communicate essential information, including:

- Movie poster

- Movie title

- TMDB rating

Additional information can be introduced where it improves the browsing experience.

**Layout Requirements**

*Mobile*

Horizontally scrollable movie cards or another touch-friendly presentation

*Desktop*

A responsive grid that allows to view multiple matching titles simultaneously.

The result section should also communicate:

- The number of matching movies, where available

- The active search criteria

- The current sorting method

Pagination should be supported so users can explore additional results without making unnecessary large requests.

#### 3.3 Stage 3: Selected Movie Preview

Selecting a movie should update a dedicated preview area beneath the results. 

This area will display information about the currently selected movie.

Proposed information includes:

|  Information  |  Source  |
|  -----  |  -----  |
|  Movie title  |  TMDB movie details  |
|  Poster or backdrop  |  TMDB images  |
|  Overview  |  TMDB movie details  |
|  Rating  |  TMDB movie details  |
|  Release Date  |  TMDB movie details  |
|  Runtime  |  TMDB movie details  |
|  Genres  |  TMDB movie details  |
|  Director  |  TMDB movie credits  |
|  Cast  |  TMDB movie credits  |
|  Trailer  |  TMDB movie videos  |

The preview should include a trailer playback or viewing option. 

The preferred initial implementation is to display the trailer within the selected movie's preview area, provided a suitable YouTube trailer is available.

A separate movie details page may remain available to users who want more information.

Important behaviour: Movie details and trailer information must correspond to the currently selected movie. Selecting another movie should update the preview accordingly.

### 4. Technical Approach and TMDB integration

TMDB  will remain the primary source of movie information.

The redesigned application will make greater use of the Discover endpoint, shich supprots filtering and sorting movie collections based on specified parameters.

#### 4.1 Relevant TMDB Endpoints

|  Endpoint  |  Purpose  |
|  -----  |  -----  |
|  /discover/movie  |  Retrieve movies matchin the selected criteria  |
|  /genre/movie/list  |  Retrieve available movie genres  |
|  /movie/{movie_id}  |  Retrieve movie details  |
|  /movie/{movie_id}/credits  |  Retrieve cast & crew information  |
|  /movie/{movie_id}/videos  |  Retrieve available trailers and other videos  |
|  /search/movie |  Search for movies using a title or text query  |
|  /movie/popular  |  Retrieve popular movies  |
|  /trending/movie/week  |  Retrieve weekly trending movies  |

The discover endpoint will form the foundation of the new discovery feature.

Search and Discover should remain separate capabilities:

- Search is intended for users who already have a particular movie in mind

- Discover is intended for users who know their preferences but do not necessarily know which movie they want.

#### 4.2 Discovery Request Flow

The expected process is:

1. The user selects discovery criteria

2. The application collects the selected values

3. The values are translated into TMDB query parameters

4. Cinewatch sends a request to /dicover/movie.

5. TMDB returns a paginated collection of matching movies

6. The application displays the results

7. The user selects a movie

8. Cinewatch retrieves the selected movie's details and videos.

9. The preview area updates

#### 4.3 API Request Sample

The following is an illustrative request for science-fiction movies released within a specific period, with a minimum rating and maximum runtime.

            /discover/movie
            ?with_genres=878
            &primary_release_date.gte=