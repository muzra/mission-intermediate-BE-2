const express = require("express");
const cors = require("cors");
const config = require("./src/config");
const movieRoutes = require("./src/routers/movieRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/movies", movieRoutes);

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});
