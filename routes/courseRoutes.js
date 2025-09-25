const express = require("express");
const Course = require("../models/Course");
const router = express.Router();

// Get all courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// Add new course
router.post("/", async (req, res) => {
  const { title, description, link } = req.body;
  const newCourse = new Course({ title, description, link });
  await newCourse.save();
  res.json(newCourse);
});

module.exports = router;
