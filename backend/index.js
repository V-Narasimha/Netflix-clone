const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));

var uname = "admin";
var pass = "123";

app.get("/login", function (req, res) {
  console.log("login request");

  if (req.query.username === uname && req.query.pass === pass) {
    res.send(true);
  } else {
    res.send(false);
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("server started...");
});