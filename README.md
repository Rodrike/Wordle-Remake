# Wordle Clone

A browser-based recreation of the popular word-guessing game Wordle, built with vanilla HTML, CSS, and JavaScript.

## How It Works

- A random 5-letter secret word is selected from a word list (`words.json`) on page load.
- Players have 6 attempts to guess the word.
- After each guess, tiles are color-coded to give feedback:
  - 🟩 **Green** — correct letter, correct position
  - 🟨 **Yellow** — correct letter, wrong position
  - ⬜ **Gray** — letter not in the word
- Guesses are validated against the word list — only real words from the list can be submitted.
- The game ends when the player guesses correctly ("Nice Job!") or runs out of attempts (the correct word is revealed).

## Controls

- Type letters (A–Z) to fill in the current row
- **Backspace** to delete the last letter
- **Enter** to submit a guess (only works once 5 letters are entered)

## Project Structure

├── index.html       # Game markup (grid, popups, buttons)
├── style.css         # Styling and animations
├── script.js         # Game logic
└── words.json        # Word list used for both the secret word and guess validation

## Setup

1. Clone or download this repository.
2. Make sure `words.json` is in the same directory as your other files.
3. Open `index.html` in a browser (or serve it locally) to play.

> **Note:** Because the word list is loaded via `fetch()`, you may need to run this through a local server (e.g. VS Code's Live Server extension, or `python3 -m http.server`) rather than opening the HTML file directly, depending on your browser's CORS settings.

## Features

- Letter-by-letter input with live tile updates
- Flip animation on guess submission
- Color feedback using a two-pass comparison algorithm (handles duplicate letters correctly)
- Invalid word detection with a popup message
- "Play Again" button to reset and start a new round

## Possible Future Improvements

- On-screen keyboard with color-coded key states
- Win/loss statistics tracking (streaks, guess distribution)
- Hard mode (must reuse revealed hints)
- Mobile-friendly input handling

## License

MIT License — feel free to use, modify, and share.