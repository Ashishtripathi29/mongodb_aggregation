const Student = require("../models/Student");
const Marksheet = require("../models/Marksheet");

// ---------------------------------------------------
// COMPLEX AGGREGATIONS
// ---------------------------------------------------

// 1. Student Performance Report (Total, Percentage, Grade)
exports.getStudentPerformance = async (req, res) => {
    try {
        const pipelines = [
            
            {
                $lookup: {
                    from: "students",
                    localField: "studentId",
                    foreignField: "_id",
                    as: "student",
                },
            },
           
           { $unwind: "$student" },
           {
                $addFields: {
                    totalMarks: {
                        $add: [
                            "$marks.math",
                            "$marks.physics",
                            "$marks.cs",
                            "$marks.hindi",
                            "$marks.english",
                            "$marks.ss",
                        ],
                    },
                },
            },
             {
                $addFields: {
                    percentage: { $divide: ["$totalMarks", 6] },
                },
            },
               {
                $addFields: {
                    grade: {
                        $switch: {
                            branches: [
                                { case: { $gte: ["$percentage", 90] }, then: "A+" },
                                { case: { $gte: ["$percentage", 80] }, then: "A" },
                                { case: { $gte: ["$percentage", 70] }, then: "B" },
                                { case: { $gte: ["$percentage", 60] }, then: "C" },
                                { case: { $gte: ["$percentage", 50] }, then: "D" },
                            ],
                            default: "F",
                        },
                    },
                },
            },
              {
                $project: {
                    _id: 0,
                    studentName: "$student.name",
                    className: "$student.className",
                    section: "$student.section",
                    totalMarks: 1,
                    percentage: { $round: ["$percentage", 2] },
                    grade: 1,
                    marks: 1,
                },
            },
            { $sort: { percentage: -1 } },
        ];
        const results = await Marksheet.aggregate(pipelines);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. Section-wise Analysis (Average Scores per Section)
exports.getSectionAnalysis = async (req, res) => {
    try {
        const pipelines = [
            {
                $lookup: {
                    from: "students",
                    localField: "studentId",
                    foreignField: "_id",
                    as: "student",
                },
            },
            { $unwind: "$student" },
            {
                $group: {
                    _id: "$student.section",
                    avgMath: { $avg: "$marks.math" },
                    avgPhysics: { $avg: "$marks.physics" },
                    avgEnglish: { $avg: "$marks.english" },
                    totalStudents: { $sum: 1 },
                },
            },
            {
                $project: {
                    _id: 0,
                    section: "$_id",
                    avgMath: { $round: ["$avgMath", 2] },
                    avgPhysics: { $round: ["$avgPhysics", 2] },
                    avgEnglish: { $round: ["$avgEnglish", 2] },
                    totalStudents: 1,
                },
            },
            { $sort: { section: 1 } },
        ];
        const results = await Marksheet.aggregate(pipelines);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Subject Toppers
exports.getSubjectToppers = async (req, res) => {
    try {
      student_class10_sectionA()
        const pipelines = [
            {
                $lookup: {
                    from: "students",
                    localField: "studentId",
                    foreignField: "_id",
                    as: "student",
                },
            },
            { $unwind: "$student" },
            {
                $facet: {
                    mathTopper: [
                        { $sort: { "marks.math": -1 } },
                        { $limit: 1 },
                        { $project: { name: "$student.name", score: "$marks.math" } },
                    ],
                    physicsTopper: [
                        { $sort: { "marks.physics": -1 } },
                        { $limit: 1 },
                        { $project: { name: "$student.name", score: "$marks.physics" } },
                    ],
                    csTopper: [
                        { $sort: { "marks.cs": -1 } },
                        { $limit: 1 },
                        { $project: { name: "$student.name", score: "$marks.cs" } },
                    ],
                },
            },
        ];
        const results = await Marksheet.aggregate(pipelines);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

async function student_class10_sectionA(){
    try {
        let pipelines=[
            {
               $match:{
                className:"10",
                section:"A"
               }
            },
            {
                $project:{
                    _id:0,
                    name:1,
                    rollNumber:1,
                    className:1,
                    section:1
                }
            }
        ]
        let data=await Student.aggregate([pipelines])
        console.log("data:",data)
    } catch (error) {
        console.log(error)
    }
}

