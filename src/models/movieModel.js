const db = require("../db/connection");

const Movie = {
  getAll: () => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM moviechill", (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  },

  getById: (id) => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM moviechill WHERE id = ?", [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  },

  create: (data) => {
    return new Promise((resolve, reject) => {
      db.query(
        "INSERT INTO moviechill (judulfilm, deskripsi) VALUES (?, ?)",
        [data.judulfilm, data.deskripsi],
        (err, results) => {
          if (err) reject(err);
          else resolve(results);
        }
      );
    });
  },

  update: (id, data) => {
    return new Promise((resolve, reject) => {
      db.query(
        "UPDATE moviechill SET judulfilm = ?, deskripsi = ? WHERE id = ?",
        [data.judulfilm, data.deskripsi, id],
        (err, results) => {
          if (err) reject(err);
          else resolve(results);
        }
      );
    });
  },

  delete: (id) => {
    return new Promise((resolve, reject) => {
      db.query(
        "DELETE FROM moviechill WHERE id = ?",
        [id],
        (err, results) => {
          if (err) reject(err);
          else resolve(results);
        }
      );
    });
  }
};

module.exports = Movie;
