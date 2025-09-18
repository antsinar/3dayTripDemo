# 3daytrip

## Usage

```bash
############# Option 1: Build and run locally #############
# Install project dependencies
npm i
# Build bundle w/o type checking
npm run build-only
# Preview locally
npm run preview
############# Option 2: Run as a container locally #############
# build project container image (from project root)
docker build . -t 3daytrip:latest
# run locally on http://localhost:8585 behind an nginx proxy
docker run --rm --name 3dt -p 8585:80 3daytrip:latest -d
```

## Dependencies

- vue
- vue-router for spa routing behaviour
- pinia stores for state management
- vueuse for useful composables
- shadcn-vue components based on reka-ui & tailwindcss

## Project Description

The goal was to build a SPA frontend to let users plan their 3 day trips based on their preferences, using frontend libraries and frameworks of the programmers choice, as part of an interview assignment.  
This is a barebones implementation to meet the project requirements, without much attention on the ui side of it.  
The project requirements were the following:

- Have a `possibleActivities.json` file with all the possible activities of the trip
  - Allow for filtering based on the activity's title and cost
  - Allow for sorting based on the activity's title and cost
- Choose an activity and assign it to one of the days of the trip, specifying start and finish datetimes
  - An activity should only appear once in the trip
  - The maximum duration of an activity is 7 hours
  - Apply all the necessary validation checks
- Display the total cost of all the activities in a day
- Save trip data to localStorage for data persistency
- Include light / dark theme variants (optional)

## Project Structure

The project follows the basic Vue 3 and Vite structure

### `src/main.ts`

In this file we include the creation of a Pinia Store to use within the application as well as a router to allow for SPA style naivgation

### `src/App.vue`

This is the entry point of the Vue application, which includes the creation of a global toast component for notifications, a navigation bar and a container to display the contents of a router View.

### To be continued...
