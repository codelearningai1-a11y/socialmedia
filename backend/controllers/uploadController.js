const { uploadSingle, uploadMultiple } = require('../config/cloudinary');

exports.uploadSingleImage = (req, res) => {
  uploadSingle(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: 'Image upload failed', error: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No image provided' });
    }

    res.json({
      message: 'Image uploaded successfully',
      url: req.file.path,
      publicId: req.file.filename,
    });
  });
};

exports.uploadMultipleImages = (req, res) => {
  uploadMultiple(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: 'Image upload failed', error: err.message });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No images provided' });
    }

    const images = req.files.map((file) => ({
      url: file.path,
      publicId: file.filename,
    }));

    res.json({
      message: 'Images uploaded successfully',
      images,
    });
  });
};
