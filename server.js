const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const db = require("./db"); // your SQLite setup

const app = express(); // ✅ declare app once at the top

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Serve uploaded audio files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// Routes

// Add a new song
app.post("/songs", upload.single("audio"), (req, res) => {
  const { title, artist, album } = req.body;
  const filePath = req.file.filename;

  db.run(
    "INSERT INTO songs (title, artist, album, file_path) VALUES (?, ?, ?, ?)",
    [title, artist, album, filePath],
    function (err) {
      if (err) return res.status(500).send(err.message);
      res.json({ id: this.lastID, title, artist, album, filePath });
    }
  );
});

// Get all songs
app.get("/songs", (req, res) => {
  db.all("SELECT * FROM songs", [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// Delete a song
app.delete("/songs/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM songs WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).send(err.message);
    res.json({ deleted: this.changes });
  });
});

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
