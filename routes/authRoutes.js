const express =require("express");
const router=express.Router();
const User=require("../models/userSchema");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

//Register Page
router.get("/register",(req,res)=>{
    res.render("register");
});

//Register User
router.post("/register", async (req, res) => {
    console.log(req.body);
    const { username, email, password } = req.body;  

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
        username,                  
        email,
        password: hashedPassword
    });

    res.redirect("/login");
});

// Login Page 
router.get("/login", (req,res) => {
	res.render("login");
});


//Login user
router.post("/login",async(req,res) => {
    const {email,password}=req.body;

    const user = await User.findOne({ email });
    if(!user) return res.send("User not found");
    
    const isMatch = await bcrypt.compare(password,user.password);
if (!isMatch) return res.send("Invalid credentials");

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
    res.cookie("token",token);
    res.redirect("/todos");
});

module.exports=router;