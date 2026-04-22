const express = require('express');
const multer = require('multer');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

const {
  getAllBarbers,
  getBarberById,
  updateBarberById,
  uploadBarberProfileImage,
} = require('../controllers/barberController');

router.get('/', getAllBarbers);
router.get('/:barberId', getBarberById);
router.patch('/:barberId', updateBarberById);
router.post('/:barberId/upload-image', upload.single('image'), uploadBarberProfileImage);

module.exports = router;