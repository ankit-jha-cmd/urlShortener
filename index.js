require("dotenv").config({ path: "key.env" });
const express = require("express");
const PORT = 8001;
const app = express();
const urlRoute= require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const connectMongoDb = require("./connection");
connectMongoDb("mongodb://127.0.0.1:27017/short-url");
const Url = require("./models/url");
const path = require("path");
const cookieParser = require("cookie-parser");

// Middleware:
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Set view engine
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));


// Routes
app.use("/url", urlRoute);
app.use("/", staticRoute);
app.use("/user", userRoute);

app.listen(PORT, ()=>console.log(`server started at port : ${PORT}`));
