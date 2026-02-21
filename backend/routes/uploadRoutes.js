const express = require('express');
const uploadController = require('../controllers/uploadController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/single', authMiddleware, uploadController.uploadSingleImage);
router.post('/multiple', authMiddleware, uploadController.uploadMultipleImages);

module.exports = router;
