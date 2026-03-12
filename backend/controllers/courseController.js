const Course = require('../models/Course');
const Chapter = require('../models/Chapter');

// Get all courses (optionally filtered by disabilityType)
const getCourses = async (req, res) => {
  try {
    const { disabilityType } = req.query;
    let query = {};
    if (disabilityType) {
      query.disabilityType = disabilityType;
    }
    const courses = await Course.find(query);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get a single course by ID
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all chapters for a specific course
const getChaptersByCourseId = async (req, res) => {
  try {
    const chapters = await Chapter.find({ courseId: req.params.courseId });
    res.json(chapters);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  getChaptersByCourseId
};
