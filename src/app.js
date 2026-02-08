require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const eKartRoutes = require("./routes/eKartRoutes");
const studentRoutes = require("./routes/studentRoutes");
const marksheetRoutes = require("./routes/marksheetRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Middleware to parse JSON bodies

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
    res.send("MongoDB Aggregation Practice API");
});

app.use("/ekart", eKartRoutes);
app.use("/students", studentRoutes);
app.use("/marksheets", marksheetRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
