const mongoose = require("mongoose");

const marksheetSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true,
    },
    examType: {
        type: String, // e.g., "Midterm", "Final"
        default: "Final",
    },
    academicYear: {
        type: String, // e.g., "2024-2025"
        required: true,
    },
    marks: {
        math: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
        },
        physics: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
        },
        cs: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
        },
        hindi: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
        },
        english: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
        },
        ss: {
            type: Number, // Social Studies
            required: true,
            min: 0,
            max: 100,
        },
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Marksheet", marksheetSchema);
