const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(
  path.join(__dirname, "events.db"),
  (err) => {
    if (err) {
      console.error(err.message);
    } else {
      console.log("Database Connected");
    }
  }
);

module.exports = db;