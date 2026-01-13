const express = require("express");
const routes = require("./routes");
const cors = require("cors");

const app = express();

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// FUNCTION-BASED ROUTES (NO /api, NO MOUNT)
routes(app);

// HEALTH CHECK
app.get("/", (req, res) => {
  return res.json({
    status: true,
    message: "Backend is running",
    data: null
  });
});

app.use((req, res) => {
  return res.json({
    status: false,
    message: "Invalid API endpoint",
    data: null
  });
});

module.exports = app;
