async function loadMovies() {
const res = await fetch('/api/movies');
const movies = await res.json();


const box = document.getElementById('movies');
box.innerHTML = '';


movies.forEach(m => {
const div = document.createElement('div');
div.className = 'movie';


div.innerHTML = `
<h2>${m.title}</h2>
<p>Director: ${m.director}</p>
<p>Year: ${m.year}</p>
<button class="delete" onclick="deleteMovie(${m.id})">Delete</button>
`;


box.appendChild(div);
});
}


async function addMovie() {
const title = document.getElementById('title').value;
const director = document.getElementById('director').value;
const year = document.getElementById('year').value;


await fetch('/api/movies', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ title, director, year })
});


loadMovies();
}


async function deleteMovie(id) {
await fetch(`/api/movies/${id}`, { method: 'DELETE' });
loadMovies();
}


window.onload = loadMovies;