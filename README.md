# Tic-Tac-Toe

A simple two-player Tic-Tac-Toe game that runs in a web browser. Players take
turns marking a 3×3 board as **X** and **O**. The game announces a win or draw
and includes a button to reset the board.

## Run

No build step, server, or package installation is required. Open `index.html`
in a modern browser.

Alternatively, serve the files locally from the repository folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Files

- `index.html` — board, status, and reset button.
- `style.css` — layout and visual styling.
- `script.js` — turn handling, win/draw detection, and game reset.

The game runs entirely in the browser; it has no computer opponent, account
system, or server-side score storage.
