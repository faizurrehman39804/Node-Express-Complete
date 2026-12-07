const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send("server is ready");
});

app.get("/student", (req, res) => {
  const students = [
    {
      name: "John Doe",
      age: 20,
      major: "Computer Science",
    },
    {
      name: "Faizan",
      age: 2,
      major: "Computer Science",
    },
    {
      name: "Faizan",
      age: 2,
      major: "Computer Science",
    },
  ];

  res.json(students);
});
// Server ko port 4000 par run karein
app.listen(4000, () => {
  console.log(`Server running at http://localhost:4000/`);
});
