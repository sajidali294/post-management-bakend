require("dotenv").config();

const express = require("express");
const cors = require("cors");

const postRoutes = require("./src/routes/post.routes");
const authRoutes = require("./src/routes/auth.routes");
const connectDB = require("./src/config/db");

const app = express();

connectDB();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["POST", "GET", "PUT", "DELETE", "PATCH"],
    credentials: true
  })
);

app.get("/", (req, res) => {
  res.send("my server...");
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/post", postRoutes);
app.use("/api/auth", authRoutes);



const port = 3000;
app.listen(port, () => {
  console.log("server working...", port);
});
