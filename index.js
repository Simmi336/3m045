const express=require("express");
const mongoose=require("mongoose");
const Student=require("./models/Student")
require("dotenv").config();

const app=express();
app.use(express.json());

const PORT=process.env.PORT;
const MONGO_URI=process.env.MONGO_URI;
mongoose.connect(MONGO_URI)
    .then(()=>{
        console.log("MongoDB Connected")
    })
    .catch(err=>console.log(err));


//Route for creating 1 student record 
app.post("/students", async(req,res)=>{
    try{
        const student=await Student.create(req.body);
        res.status(201).json(student);
    }catch(err){
        res.status(400).json({message:err.message});
    }
})

//Route for fetching all student record 
app.get("/students", async(req,res)=>{
    try{
        const student=await Student.find();
        res.status(201).json(student);
    }catch(err){
        res.status(400).json({message:err.message});
    }
})
//route for finding record of a single student by his id
app.get("/students/:id",async(req,res)=>{
    try{
        const student = await Student.findById(req.params.id);
        res.json(student);
    }catch(err){
        res.status(404).json({message:err.message});

    }
})

app.delete("/students/:id", async(req,res)=>{
    try{
        const student = await Student.findByIdAndDelete(req.params.id);
        res.json(student);
    }catch(err){
        res.status(404).json({message:err.message});
    }
})

app.put("/students/:id", async(req,res)=>{
    try{
        const student = await Student.findByIdAndUpdate(req.params.id,
            req.body, {
                new:true,
                runValidators:true
            }
        );
        res.json(student);
    }catch(err){
        res.status(404).json({message:err.message});
    }
})

app.listen(PORT,()=>{
    console.log("Server running on port "+PORT);
})