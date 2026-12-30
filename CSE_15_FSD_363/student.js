const fs = require("fs");

// Create
fs.writeFileSync("student.txt", "Name: Ayush\nRoll No: 101");
console.log("File created");

// Read
let data = fs.readFileSync("student.txt", "utf8");
console.log(data);

// Update
fs.appendFileSync("student.txt", "\nMarks: 85");
console.log("File updated");

// Delete
fs.unlinkSync("student.txt");
console.log("File deleted");