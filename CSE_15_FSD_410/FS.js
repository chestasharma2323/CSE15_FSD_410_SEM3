const fs= require("fs");
// Create
fs.writeFileSync("data.txt","Hello Students");

// Read
console.log(fs.readFileSync("data.txt","utf8"));

// Update
fs.appendFileSync("data.txt", "\nWelcome to the club");

// Delete
fs.unlinkSync("data.txt");

// console.log("File Deleted");