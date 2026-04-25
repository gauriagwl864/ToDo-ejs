const express = require("express");
const mongoose =require("mongoose");
const cookieParser =require("cookie-parser");
require("dotenv").config();
//app.use(express.static("public"));
//middleware
const app =express();
app.use(express.urlencoded({extended:true})); //form se data ane wle ko parse krta h
app.use(express.json()); //bodyparsermiddlesware
app.use(cookieParser()); //cookiwparsermiddleware
app.use(express.static("public"));

//view engine
app.set("view engine","ejs");

//routes
const authRoutes= require("./routes/authRoutes");
const todoRoutes=require("./routes/todoRoutes");

app.use("/",authRoutes);
app.use("/todos",todoRoutes);

//DB connection
mongoose.connect(process.env.MONGO_URI).then(()=>
    console.log("MongoDB Connected")).catch(err => console.log(err));

// app.get("/", (req, res) => {
//   res.send("Server is running 🚀");
// });

// const PORT = 5000;

//server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
