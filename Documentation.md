# Cinewatch Documentation

The primary objective for this product is an effective movie recommendation engine.

## Key Metrics

- Users find movies in 3 clicks
- zero decision fatigue
- taste based discovery engine

## Movie Grid

- see all button takes user to the full category movie grid
- one grid to display all categories
- scalable without duplicating components
- placeholder poster

## Bugs

### a. Layout breaks on mobile:

- hero section poster overflows
- body width is inconsistent on varrying sections - potentially affected by overflowing hero poster
- movie grid has uneven x padding and/or movie posters are not centered

**Fix**
- Change container overflow property to clip with no success - next investigate skeleton overflow properties
- Skeleton properties are stable
- Inspect body width style - no success
- Inspct hero section margin properties - success - fix: remove margin properties from mobile

### b. hero section poster clips the leftmost part of the poster

**Fix**
1. Center the poster

- inspect bg properties - fix: implement object center properties on mobile

### c. moviegrid content layout keeps breaking on different screens

- change grid column to auto-fill - fail
- change movieCard dimensions - replace w-40 to w-full 
    - success - movie grid is responsive and cards fit
    - fail - breaks movie section card layout

### d. horrizontal movie card layout breaks out of proportion

- replace movie card fixed width to inherit from the parent - success

### e. movie grid movies unclickable

## Planned Features

1. Top Rated section
2. Now Playing section
3. Upcoming section
4. Discovery section
