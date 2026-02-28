require("dotenv").config();
const express = require("express");
const session = require("express-session");
const connectDB = require("./config/db");
const Manager = require("./models/Manager");

const app = express();

connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: true,
  })
);

app.use("/admin", require("./routes/adminRoutes"));
app.use("/manager", require("./routes/managerRoutes"));

// Home
app.get("/", (req, res) => {
  res.render("index");
});

// Login Page
app.get("/login", (req, res) => {
  res.render("login");
});

// Dashboard
app.get("/dashboard", async (req, res) => {
  const managers = await Manager.find();
  res.render("dashboard", { managers });
});

// Add Manager Page
app.get("/add", (req, res) => {
  res.render("addManager");
});

app.listen(5000, () => console.log("Server Running on 5000"));