const express = require('express');
const router = express.Router();
const serviceM8Controller = require('../controllers/serviceM8Controller');

router.get('/bookings/:id', serviceM8Controller.getServiceM8Booking);

module.exports = router;
