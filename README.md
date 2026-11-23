# Movie-app

A movie recommendation application.

## Primary objective

The goal of this project is to develop an application that eliminates decision fatigue for users trying to find a movie to watch.

The product must do 3 things:

    - fetch a user's criteria for recommendation
    - provide a limited list of options for review
    - allow user to see an overview of the movie


## Development guidelines

- Use conventional commit messages
- Every change that affects functions in whole has to be done in it's own branch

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

- React
- TailwindCSS
- HTML
- CSS
- JavaScript

## Bugs

- Homepage is blank in offline state - solution - add skeleton
- See all buttons does not work - solution - implement movieGrid page
- inconsistent movie card shapes
- Plus/Add button on hero does not work - solution - implement watchlist
- Watch Now button does not work - solution - route to movieDescription page
- Navigation Hamburger does not work - solution - implment navigation
