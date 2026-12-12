# Note App

A simple notes app built with React. Write a note on the left, press save, and it appears as a card on the right. The design is black and white.

## Features

- Create a note with a name and a body
- Saved notes appear as cards in a grid
- Delete any note
- Empty notes are ignored
- Responsive layout that stacks on small screens

## Built with

- [React](https://react.dev/) (`useState` hook)
- Plain CSS

## Layout

```
+------------------+----------------------------+
|  Create Note     |  Saved Notes               |
|  [ Name       ]  |  [card] [card] [card]      |
|  [ Body       ]  |  [card]                    |
|  [ Save       ]  |                            |
+------------------+----------------------------+
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git

# 2. Go into the project folder
cd <your-repo>

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Then open the local address shown in the terminal (usually `http://localhost:5173`).

## How it works

The app uses three pieces of state in `App.jsx`:

| State      | Holds                                  |
| ---------- | -------------------------------------- |
| `name`     | Text currently typed in the name input |
| `note`     | Text currently typed in the textarea   |
| `allNotes` | Array of all saved notes               |

1. Each input is a controlled input: `value` comes from state and `onChange` updates it.
2. On submit, the new note is added to the array with `setAllNotes([...allNotes, { name, note }])`.
3. `allNotes.map(...)` draws one card per saved note.
4. Delete uses `allNotes.filter(...)` to keep every note except the one clicked.

## Project structure

```
src/
├── App.jsx   # Component and state logic
└── App.css   # Black and white styling
```

## Known limitations

- Notes are stored in memory only, so they are lost when the page is refreshed.

## Ideas for the future

- Save notes with `localStorage`
- Edit an existing note
- Search and filter notes
- Dark and light theme toggle

## License

This project is open source and available under the [MIT License](LICENSE).
