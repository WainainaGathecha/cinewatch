# Movie-app

A simple movie recommendation application using React.

## Primary objective

The goal of this project is to develop an application that fetches data from a database and renders a user-friendly interface allowing users to find and review movies of choice.

### Core Feature set

- User-friendly interface
- Data fetching
- Search functionality
- Authentication

## Development guidelines

- Use conventional commit messages
- Every change that affects functions in whole has to be done in it's own branch
- New concepts should be understood first before proceeding with baseless implementation

## Running locally

Use Node.js 20.19+ (or 22.12+), as required by the current Vite version.
Movie data is loaded from TMDB. Copy `.env.example` to `.env`, replace
`your_key_here` with your TMDB API key, then start or restart the Vite dev server:

```sh
cp .env.example .env
npm run dev
```

The `.env` file is git-ignored and should not be committed.

### Conventional Commit structure

- feat - a new feature
- fix - a bug fix
- docs - changes to the documentation
- style - formatting missing semicolons etc, no production code change
- refactor - Refactoring production code eg renaming a variable
- test - adding missing tests, refactoring tests, no production code change
- chore - Updating grunt tasks etc
- perf - a code change that improves performance
- ci - changes to ci configuration files and scripts

## Tech stack

### Languages

- JavaScript
- TypeScript

### Build tool

- Vite

### Frameworks

- React
- TailwindCSS v4

### Libraries

- React-Router
- Shadcn/ui
- Lucide

### Auth

- Clerk

## Project Objectives

1. Data fetching - fetch movie data from a public api and implement a service to handle api requests and data caching.
2. Authentication - Implement simple authentication with an auth provider
3. UI - a user-friendly interface with these components:

    - movie lists
    - movie description - basic informtion like title, poster, overview, cast, crew, ratings
    - search feature - allow users to search for movies by title or keyword
    - skeleton background like youtuube
    - loaders to show progress while data is being fetched
    - pagination to help optimize app performance
    - a ui library for consistent styling
4. State mangement - use a lightweight state management library to manage a list of movies, search queries and selected movie details
5. Testing - write unit tests for key components and services
6. Code quality - follow best prctices for code readability, maintainability and testability. The code should have development and production branches.
7. CI/CD - use a pipeline job to run linting and unit tests automatically, a pipeline job to automatically deploy the software once certin checks have been met and deploy using a free service

### Would be cool to add

- a notification badge
- a hover effect when the movie cards are hovered over
- user movie recommendation system
- intelligent search feature

## MVP

### Keep

- HomePage
- SearchPage
- Movie Details
- BottomNavbar (Change code from BottomBar to BottomNavBar)

### Cut

- Profile Page
- My List
- Navbar

## ToDos

- Implement testing
- Implement a CI/CD pipeline

## Bugs

- Homepage is blank in offline state - soution -add skeleton
- See all buttons does not work - solution - implement movieGrid page
- inconsistent movie card shapes
- Plus/Add button on hero does not work - solution - implement watchlist
- Watch Now button does not work - solution - route to movieDescription page
- Navigation Hamburger does not work - solution - implment navigation

### Bug Fixes

#### 1. Homepage offline state

This fix implementsa skeleton loading state

1. Install react-loading-skeleton
2. Implement it in the components

#### 2. See all button

1.Create one generic route for the affected sections (trending, popular, watchlists, favorites) that loads a single MovieGrid component. This page will:

- Detect the section type from the URL parameters
- Fetch the correct data from TMDB API
- Pass that data into the MovieGrid component

2.Set up a dynamic route to capture which section the user wants to see
3.Update the see all buttons to link to the proper dynamic url path
4.Create the reusable movieGrid component
5.Create the dynamic CollectionPage controller to read the url and determine what data to load and inject straight into the MovieGrid component.

#### 3. Inconsistent movie card shapes

- Wrap image container with a fixed aspect ratio and use object-cover
