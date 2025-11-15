//core modules
const path = require("path");

//external modules
const express = require("express");
const app = express();
const { default: mongoose } = require("mongoose");
const cors = require("cors");
const DB_Path =
  "mongodb+srv://root123:root123@airbnb-db.2vgdywt.mongodb.net/airbnb?appName=airbnb-DB";

//local modules
const errorControllers = require("./controllers/error");
const todoItemsRouter = require("./routes/todoItemsRouter");

app.use(express.urlencoded());
app.use(express.json());
app.use(cors());
app.use("/api/todo", todoItemsRouter);
app.use(errorControllers.pageNotFound);

mongoose
  .connect(DB_Path)
  .then(() => {
    console.log("Connected to Mongo DB");
    app.listen(3000, () => {
      console.log("server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.log("Error while conecting to mongoose", err);
  });
