const mongoose = require("mongoose");
require("dotenv").config();
const Student = require("./models/Student");
const Marksheet = require("./models/Marksheet");

const generateRandomMarks = () => ({
    math: Math.floor(Math.random() * 60) + 40, // Random marks between 40 and 99
    physics: Math.floor(Math.random() * 60) + 40,
    cs: Math.floor(Math.random() * 60) + 40,
    hindi: Math.floor(Math.random() * 60) + 40,
    english: Math.floor(Math.random() * 60) + 40,
    ss: Math.floor(Math.random() * 60) + 40,
});

const seedMarksheets = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB for Marksheet seeding...");

        // Find all existing students
        const students = await Student.find();
        if (students.length === 0) {
            console.log("No students found. Please run seedStudents.js first.");
            process.exit(1);
        }

        // Clear existing Marksheets
        await Marksheet.deleteMany({});
        console.log("Cleared existing Marksheet data.");

        // Generate Marksheets for each student
        const marksheetsData = students.map((student) => ({
            studentId: student._id,
            examType: "Final",
            academicYear: "2024-2025",
            marks: generateRandomMarks(),
        }));

        const insertedMarksheets = await Marksheet.insertMany(marksheetsData);
        console.log(`Inserted ${insertedMarksheets.length} marksheets.`);

        console.log("Marksheet seeding completed successfully!");
        process.exit();
    } catch (error) {
        console.error("Error seeding marksheets:", error);
        process.exit(1);
    }
};

seedMarksheets();
