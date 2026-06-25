const express = require("express");
const app = express();
const dotenv = require("dotenv");
const connectDB = require("./db");
const User = require("./userSchma");
const port = 3000;

dotenv.config();

connectDB();

async function CreateUser(params) {
  const payload = {
    name: "surya",
    username: "etssurya",
    email: "surya@gmail.com",
    password: "surya@123",
    date: Date.now(),
  };

  try {
    const response = await User.create(payload);
    console.log("create+", response);
  } catch (error) {
    console.error("create err", error);
  }
}

CreateUser();
// console.log(process.env.DB_LINK);

async function getUser() {
  try {
    const response = await User.deleteOne({ username: "etssurya" });
    console.log("getuser+", response);
  } catch (error) {
    console.error(error);
  }
}

app.get("/", (req, res) => {
  res.send(
    "<div style='text-align: center;display: flex;justify-content: center;align-items: center;height: 100vh;'><h1>hello world</h1></div>",
  );
});

app.get("/user/:id", (req, res) => {
  const params = req.params.id;
  console.log("res params", params);

  res.json({ message: "hello world" }, 200);
});

app.listen(port, () => {
  console.log("server is running in " + port);
});
