# Chess Engine Duel

Five chess engines with five bad personalities. Watch them fight, or sit down yourself.

**Play it: https://shineyrbl-byte.github.io/chess-engine-duel/**

![Chess Engine Duel](screenshot.png)

## How to play

Choose who plays white and who plays black, and any side can be you. Bandar grabs shiny things, Lala ji counts money, Babu hides his king, Senapati attacks, and Pandit ji has read the books. The bar on the left shows who is winning.

## How it works

The engine is written from scratch: complete rules, alpha-beta search that looks one move deeper each time until its time is up, and a quiet search for captures at the end. The personalities are the same engine with different values. The move generator is checked against the known counts for five test positions. Thinking happens in a worker, so the board never freezes.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
