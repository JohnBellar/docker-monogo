const express = require("express");
const mongoose = require("mongoose");

const app = express();

mongoose.connect("mongodb://mongo:27017/demo");

const User = mongoose.model("User", { name: String });

app.get("/", async (req, res) => {
    await User.create({ name: "Hello Docker" });

    const users = await User.find();

    res.json(users);
});

app.listen(3000, () => {
    console.log("Node is running");
});
