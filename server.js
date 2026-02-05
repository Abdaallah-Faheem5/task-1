const express = require('express');
require('dotenv').config();
const port = process.env.port;
const cors = require('cors');
const mongo = require('mongoose');
const DBConnection = process.env.DBConnection;

const app = express();


app.use(cors());
app.use(express.json());
mongo.connect(DBConnection);

const StudentSchema = new mongo.Schema({
    name: String,
    email: String
});

const Student = mongo.model("Student", StudentSchema);

app.post("/student", async (req, res)=>{
    const student = new Student(req.body);
    await student.save();
    res.json(student);
});
app.get("/student", async (req, res) =>{
    const students = await Student.find();
    res.json(students);
});
app.get("/student/:id", async (req, res)=>{
    const st = await Student.findById(req.params.id);
    res.json(st)
});
app.delete("/student/:id", async (req, res)=>{
    await Student.findByIdAndDelete(req.params.id);
    res.json({message: "Student deleted"})
});
app.put("/student/:id", async (req, res)=>{
    const std = await Student.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(std);
});


app.listen(port, ()=>{
    console.log(`Server is run`);
});
