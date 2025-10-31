import express from 'express';
const app = express();
const PORT = 5001;
app.use(express.json());

let students = [
    {
        id: 1,
        name: "Alice",
        age: 20,
        course: "Computer Science",
        grade: "A",
        email: "alice@gmail.com",
    },
    {
        id: 2,
        name: "blice",
        age: 20,
        course: "Science",
        grade: "B",
        email: "blice@gmail.com",
    }
];

// GET all students
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// GET student by ID
app.get("/students/:id", (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
});

// POST new student
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        ...req.body
    };
    students.push(newStudent);
    res.status(201).json({
        message: "Student successfully added!",
        student: newStudent
    });
});

// PUT update student by name
app.put("/students/:name", (req, res) => {
    const { name } = req.params; // Get the name from the URL
    const index = students.findIndex(s => s.name.toLowerCase() === name.toLowerCase()); // Find student by name

    if (index === -1) return res.status(404).json({ message: "Student not found" });

    const { age, course, grade, email } = req.body; // Get updated data from the request body

    // Update student details
    students[index] = {
        ...students[index],
        age,
        course,
        grade,
        email,
    };

    res.status(200).json({
        message: "Student successfully updated!",
        student: students[index]
    });
});

// DELETE student by name
app.delete("/students/:name", (req, res) => {
    const { name } = req.params; // Get the name from the URL
    const index = students.findIndex(s => s.name.toLowerCase() === name.toLowerCase()); // Find student by name

    // if (index === -1) return res.status(404).json({ message: "Student not found" });

    const deletedStudent = students.splice(index, 1); // Remove the student from the array
    res.status(200).json({
        message: "Student successfully deleted!",
        student: deletedStudent[0]
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

