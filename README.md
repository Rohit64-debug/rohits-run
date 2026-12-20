# Rohit's Run - Escape the Labyrinth

[**Play Rohit's Run**](https://classy-druid-4d314a.netlify.app/)

Guide a mint-green ghost through a maze to the golden portal in the bottom-right corner. Each new maze has a single path from start to finish. Try to escape in fewer moves, then beat your time on the next level.

## How to play

1. Move with the **arrow keys** or **WASD**. On a touchscreen, swipe across the maze.
2. Follow the dots to retrace your steps. The clock starts on your first valid move.
3. Select **Show hint** to reveal up to three steps toward the portal. The hint disappears when you move.
4. Select **Restart** to retry the same layout or **New maze** to generate a different one at the current level.
5. Reach the portal and select **Next level**. The maze grows from 13 × 9 cells to 25 × 17 by level five. Later levels keep that size and change the layout.

## Run locally

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The game runs in the browser without an account, database or API keys.

Run `npm test` to check maze connectivity and hints at every board size. Run `npm run build` followed by `npm start` to preview the production build.

## Project structure

| File | Purpose |
| --- | --- |
| app/page.tsx | Next.js home page |
| app/layout.tsx | Page title and favicon |
| app/globals.css | Background and page layout |
| components/Labyrinth.tsx | Mounts the game and handles cleanup in React |
| components/game.js | Controls, timer, move counter and level progression |
| components/maze.mjs | Randomized depth-first maze generation and breadth-first hint search |
| components/draw.js | Canvas rendering for walls, trail, ghost and portal |
| public/ghost.svg | Ghost icon |
| tests/maze.mjs | Maze and hint tests |

## Author

[Rohit Kumar Mukherjee](https://github.com/Rohit64-debug)
