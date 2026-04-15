import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const Student = mongoose.model("Student", new mongoose.Schema({
 name:String,
 age:String,
 gender:String
}));

app.get("/api/students", async (req,res)=>{
 res.json(await Student.find());
});

app.post("/api/students", async (req,res)=>{
 const d=new Student(req.body);
 await d.save();
 res.json(d);
});

app.use(express.static(path.join(__dirname,"../client")));

app.get("*",(req,res)=>{
 res.sendFile(path.join(__dirname,"../client/index.html"));
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>app.listen(process.env.PORT||10000));
