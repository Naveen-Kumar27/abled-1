const express = require('express');
const router = express.Router();
const { getCourses, getCourseById, getChaptersByCourseId } = require('../controllers/courseController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getCourses);
router.get('/:id', getCourseById);
router.get('/:courseId/chapters', getChaptersByCourseId);

module.exports = router;
