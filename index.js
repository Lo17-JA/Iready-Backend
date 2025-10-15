const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const users = [
  { id: 1, username: "teacher1", password: "pass", role: "teacher" },
  { id: 2, username: "student1", password: "pass", role: "student" }
];

const lessons = [
  { id: 1, grade: 3, subject: "math", title: "Addition Basics", content: "Learn to add numbers.", quiz: [{q:"2+2=?", a:"4"}] },
  { id: 2, grade: 3, subject: "reading", title: "Main Idea", content: "Find the main idea in text.", quiz: [{q:"Main idea means...?", a:"What text is about"}] }
];

const assignments = {};

app.post("/login", (req,res)=>{
  const {username,password} = req.body;
  const user = users.find(u=>u.username===username && u.password===password);
  if(user) res.json({success:true,user});
  else res.json({success:false});
});

app.get("/lessons/:grade/:subject",(req,res)=>{
  const {grade,subject}=req.params;
  res.json(lessons.filter(l=>l.grade==grade && l.subject===subject));
});

app.post("/assign",(req,res)=>{
  const {studentId,lessonId}=req.body;
  if(!assignments[studentId]) assignments[studentId]=[];
  assignments[studentId].push(lessonId);
  res.json({success:true});
});

app.get("/assignments/:studentId",(req,res)=>{
  const {studentId}=req.params;
  res.json(assignments[studentId]||[]);
});

app.post("/submit",(req,res)=>{
  console.log(req.body);
  res.json({success:true});
});

app.listen(PORT,()=>console.log("Server running on port "+PORT));
