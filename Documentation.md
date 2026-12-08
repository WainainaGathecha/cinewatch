# CineWatch Features

## Suggested Features

1. Top Rated section
2. Now Playing section
3. Upcoming section
4. Discovery section
5. Taste-based discovery engine
6. Back navigation 
7. View trailer
8. Explore actors and directors
9. You might also like "" based on ""

## 1. Movie Grid

### Features

1. Dynamic grid layout
2. Hover Animations
3. Explore movie card

### Bugs

#### a. Layout breaks on mobile:

- hero section poster overflows
- body width is inconsistent on varrying sections - potentially affected by overflowing hero poster
- movie grid has uneven x padding and/or movie posters are not centered

**Fix**
- Change container overflow property to clip with no success - next investigate skeleton overflow properties
- Skeleton properties are stable
- Inspect body width style - no success
- Inspct hero section margin properties - success - fix: remove margin properties from mobile

#### b. hero section poster clips the leftmost part of the poster

**Fix**
1. Center the poster

- inspect bg properties - fix: implement object center properties on mobile

#### c. moviegrid content layout keeps breaking on different screens

- change grid column to auto-fill - fail
- change movieCard dimensions - replace w-40 to w-full 
    - success - movie grid is responsive and cards fit
    - fail - breaks movie section card layout

#### d. horrizontal movie card layout breaks out of proportion

- replace movie card fixed width to inherit from the parent - success

#### e. broken explore card button

- wrap MovieCard in a link that points to movie description page

## 2. Movie Description page

### Bugs

#### a. inadequate space between director and person name

- add right padding to title - success - NB: not the best solution - trade off - manually move elements
- turn container into a flex item and add gap - success

## 3. Now Playing

- add API function to tmdb.js
- add NowPlaying.jsx
- add NowPlaying to homepage
- reorder sections
- shrink section movie cards

### Bugs

#### a. now playing failed to display on homepage

- inspect API - TMDB's response unwrapping is in the caller instead of the function itself

**Fix**

- move the unwrapping of TMDB's response from the caller into the function itself

## 4. Hero Section

Highlights the first movie returned by TMDB's daily trending list. It uses that movie's backdrop as a full-width background and overlays its trending label, rating, rating, title, overview and an Explore Movie Link to the details page. 

While the movie data loads, the section shows a placeholder; if loading fails or the list is empty, it displays an error message.

**Bugs** 

Because the featured movie changes with TMDB's trending results, the background image can vary therefore resulting in unreadable movie details.

**Fix**

A dark gradient behind the content will help keep the text readable across different posters.
