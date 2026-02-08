# MongoDB Aggregation Practice Questions

Use the `Student` and `Marksheet` collections to solve the following problems.

## Basic Levels

1.  **Find specific students**: Find all students who are in Class "10" and Section "A".
2.  **Pass/Fail List**: Find all students who have scored less than 33 marks in *Process* (Math).
3.  **Simple Projection**: Return a list of students with only their Name, Email, and Roll Number (exclude `_id`).

## Intermediate Levels

4.  **Total Marks**: Calculate the total marks for each student across all 6 subjects and sort them by highest total.
5.  **Class Average**: Calculate the average marks for "Math" across the entire Class 10.
6.  **Section Performance**: Find which section (A, B, C, or D) has the highest average score in "Physics".

## Advanced Levels

7.  **Subject Wise Failure Count**: Count how many students failed (scored < 33) in each subject separately (Math, Physics, CS, etc.).
8.  **Grace Marks**: If a student has scored between 30 and 32 in any subject, add grace marks to make it 33, and return the updated marksheet (use `$map` or `$cond`).
9.  **Toppers List**: Find the topper (highest total marks) for *each* section.
10. **Grade Distribution**: Count how many students got "A" grade (>90%), "B" grade (80-90%), etc., for the entire batch.

## Expert Levels

11. **Rank Generation**: Assign a "Rank" to every student based on their total marks (e.g., Rank 1, Rank 2...). (Hint: Use `$setWindowFields` if available, or sort and index).
12. **Complex Filtering**: Find students who scored > 80 in Math AND > 80 in Physics BUT < 50 in Hindi.
13. **Pivot View**: Transform the data so that for a specific student, you get an array of subjects like: `[{ subject: "Math", marks: 90 }, { subject: "Physics", marks: 85 }...]` (Hint: `$objectToArray`).

---

## Master Levels (Guru Mode)

14. **Standard Deviation**: Calculate the *Standard Deviation* of "Math" scores for Class 10. This helps understand the spread of marks (are they consistent or widely varied?). (Hint: `$stdDevPop`).
15. **Subject Array Transformation**: The `marks` field is an object. Convert it into an array of objects `[{ k: "math", v: 95 }, ...]`, filter only subjects where marks > 80, and then project just the names of those subjects as a single string "Math, Physics". (Hint: `$objectToArray`, `$filter`, `$map`, `$reduce` or `$concatArrays`).
16. **Comparative Analysis**: Create a side-by-side comparison of **Section A vs Section B** averages for ALL subjects. The output should look like: `{ subject: "Math", sectionA_Avg: 75, sectionB_Avg: 80 }` for all subjects. (Hint: `$facet` or complex `$group` with `$cond`).
17. **Second Highest Scorer**: Find the student with the *second* highest total marks in the entire batch (without using skip/limit logic if possible, or use window functions).
18. **Pass Consistency**: Find students who have scored above 60% in **ALL** subjects (not average, but strictly every single subject > 60).
19. **Relative Performance**: For each student, calculate how much their total score deviates from the *Average Total Score* of their section. (e.g., Student Total: 450, Section Avg: 400, Deviation: +50). (Hint: `$lookup` properly or `$setWindowFields`).

---
**Happy Coding!**
