const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "movies.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function getMovies() {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveMovies(movies) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(movies, null, 2));
}

app.get("/api/movies", (req, res) => {
  res.json(getMovies());
});

app.post("/api/movies", (req, res) => {
  const { title, director, year } = req.body;

  if (!title || !director || !year)
    return res.status(400).json({ error: "Fill all fields" });

  const movies = getMovies();
  const newMovie = { id: Date.now(), title, director, year };

  movies.push(newMovie);
  saveMovies(movies);

  res.json(newMovie);
});
app.delete("/api/movies/:id", (req, res) => {
  const id = Number(req.params.id);
  let movies = getMovies();

  movies = movies.filter((m) => m.id !== id);
  saveMovies(movies);

  res.json({ success: true });
});

app.listen(PORT, () =>
  console.log(`🎬 Movie App running → http://localhost:${PORT}`)
);
