const express=require("express");

const app=express();

app.use("/hello",(req, res) => {
    res.send("hello hello server");
});

app.use("/hey",(req, res) => {
    res.send("hey hello server");
});

app.listen(4000, () => {
    console.log("Server Started");
});