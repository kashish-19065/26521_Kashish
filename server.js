const express = require("express");
const app = express();

app.use(express.json());

let students = [];
app.post("/students", (req, res) => {
  if (!req.body) {
    return res.send("No data received");
  }

  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    marks: req.body.marks
  };

  students.push(newStudent);
  res.send("Student added");
});

app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  let student = students.find(s => s.id === id);

  if (!student) {
    return res.send("Student not found");
  }

  student.name = req.body.name;
  student.marks = req.body.marks;

  res.send("Student updated");
});

app.delete("/students/:id", (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.send("Student deleted");
});


// TEST ROUTE
app.get("/", (req, res) => {
  res.send("API working");
});

// GET ALL STUDENTS
app.get("/students", (req, res) => {
  res.json(students);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});