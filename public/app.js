const form = document.getElementById("uploadForm");
const songsDiv = document.getElementById("songs");

// Upload song
form.addEventListener("submit", async (e) => {
e.preventDefault();
const formData = new FormData(form);

await fetch("http://localhost:3000/songs", {
method: "POST",
body: formData
});

form.reset();
loadSongs();
});

// Load all songs
async function loadSongs() {
const res = await fetch("http://localhost:3000/songs");
const songs = await res.json();

songsDiv.innerHTML = songs.map(song => `
<div style="margin-bottom: 20px;">
    <h3>${song.title}</h3>
    <p>${song.artist} - ${song.album || "Unknown Album"}</p>
    <audio controls src="http://localhost:3000/uploads/${song.file_path}"></audio>
    <button onclick="deleteSong(${song.id})">Delete</button>
</div>
`).join("");
}

// Delete song
async function deleteSong(id) {
await fetch(`http://localhost:3000/songs/${id}`, { method: "DELETE" });
loadSongs();
}

// Initial load
loadSongs();
