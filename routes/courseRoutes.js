const express = require("express");
const Course = require("../models/Course");
const router = express.Router();

// Get all courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// Get a single course by ID
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  } catch (err) {
    // Handle invalid IDs (e.g., malformed ID)
    res.status(500).json({ message: err.message });
  }
});

// Add new course
router.post("/", async (req, res) => {
  const { title, description, link } = req.body;
  const newCourse = new Course({ title, description, link });
  await newCourse.save();
  res.json(newCourse);
});

// PUT/update a course
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, link } = req.body;
    const updatedCourse = await Course.findByIdAndUpdate(
      id,
      { title, description, link },
      { new: true } // Returns the updated document
    );

    if (!updatedCourse) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(updatedCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;