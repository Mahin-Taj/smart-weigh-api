const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",
  database: "smart_weigh"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

app.get("/machine/:id", (req, res) => {
  const machine_id = req.params.id;

  db.query(
    "SELECT status FROM machines WHERE machine_id=?",
    [machine_id],
    (err, result) => {
      if (err) throw err;
      res.send(result);
    }
  );
});

app.post("/machine/update", (req, res) => {
  const { machine_id, status } = req.body;

  db.query(
    "UPDATE machines SET status=? WHERE machine_id=?",
    [status, machine_id],
    (err, result) => {
      if (err) throw err;
      res.send("Machine status updated");
    }
  );
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});