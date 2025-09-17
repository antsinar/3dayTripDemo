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
docker build .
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
