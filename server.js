const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.run(
  "CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, phone TEXT)"
);

app.post("/add-user", (req, res) => {
  const { name, phone } = req.body;

  db.run(
    "INSERT INTO students (name, phone) VALUES (?, ?)",
    [name, phone],
    function (err) {
      if (err) {
        res.send(err);
      } else {
        res.send({ id: this.lastID });
      }
    }
  );
});

app.get("/users", (req, res) => {
  db.all("SELECT * FROM students", (err, rows) => {
    if (err) {
      res.send(err);
    } else {
      res.send(rows);
    }
  });
});

app.delete("/delete-user/:id", (req, res) => {
  const id = req.params.id;

  db.run("DELETE FROM students WHERE id=?", id, function (err) {
    if (err) {
      res.send(err);
    } else {
      res.send("User deleted");
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});