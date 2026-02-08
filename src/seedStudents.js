const mongoose = require("mongoose");
require("dotenv").config();
const { fakerEN_IN: faker } = require("@faker-js/faker");
const Student = require("./models/Student");
const Marksheet = require("./models/Marksheet");

const upCities = [
    "Lucknow", "Kanpur", "Varanasi", "Agra", "Meerut",
    "Ghaziabad", "Prayagraj", "Bareilly", "Aligarh", "Moradabad",
    "Saharanpur", "Gorakhpur", "Noida", "Firozabad", "Jhansi",
    "Muzaffarnagar", "Mathura", "Ayodhya", "Rampur", "Shahjahanpur"
];

const upFirstNames = [
    "Amit", "Rahul", "Priya", "Anjali", "Ravi", "Sneha", "Mohd", "Fatima", "Vivek", "Pooja",
    "Sanjay", "Deepak", "Neha", "Kabir", "Arjun", "Riya", "Aditya", "Ishaan", "Kavita", "Rohan"
];

const upLastNames = [
    "Sharma", "Verma", "Singh", "Yadav", "Gupta", "Tripathi", "Shukla", "Mishra", "Pandey", "Tiwari",
    "Khan", "Ali", "Chaudhary", "Dubey", "Saxena", "Srivastava", "Maurya", "Kaushik", "Agrawal", "Joshi"
];

const generateStudent = (index) => {
    const firstName = faker.helpers.arrayElement(upFirstNames);
    const lastName = faker.helpers.arrayElement(upLastNames);
    const fullName = `${firstName} ${lastName}`;
    // Ensure unique roll number based on index
    const rollNumber = `UP${new Date().getFullYear()}${String(index + 1).padStart(4, '0')}`;

    // Create a unique email by appending the roll number suffix
    const emailLocalPart = `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${rollNumber}`;
    const email = `${emailLocalPart}@example.in`;

    return {
        name: fullName,
        rollNumber: rollNumber,
        email: email,
        className: faker.helpers.arrayElement(["9", "10", "11", "12"]),
        section: faker.helpers.arrayElement(["A", "B", "C", "D"]),
        // Add a location field if the schema supported it, but it doesn't seem to.
        // However, we are using UP names/context. 
        // If you want to store city, we'd need to update the model. 
        // For now, names are localized.
    };
};

const seedStudents = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB for Student seeding (UP Data)...");

        // Clear existing Students and Marksheets
        await Student.deleteMany({});
        await Marksheet.deleteMany({});
        console.log("Cleared existing Student and Marksheet data.");

        const studentsData = [];
        for (let i = 0; i < 50; i++) {
            studentsData.push(generateStudent(i));
        }

        const insertedStudents = await Student.insertMany(studentsData);
        console.log(`Inserted ${insertedStudents.length} students from Uttar Pradesh region.`);

        console.log("Student seeding completed successfully!");
        process.exit();
    } catch (error) {
        console.error("Error seeding students:", error);
        process.exit(1);
    }
};

seedStudents();
