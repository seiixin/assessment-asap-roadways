const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.get('/', bookingController.getAllBookings);
router.get('/:id', bookingController.getBookingById);
router.post('/messages', bookingController.sendMessage);
router.get('/:id/files', bookingController.getFiles);

module.exports = router;
