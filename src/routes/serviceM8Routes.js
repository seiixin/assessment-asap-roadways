const express = require('express');
const router = express.Router();
const serviceM8Controller = require('../controllers/serviceM8Controller');

/**
 * @swagger
 * tags:
 *   name: ServiceM8
 *   description: ServiceM8 Integration
 */

/**
 * @swagger
 * /serviceM8/bookings/{id}:
 *   get:
 *     summary: Get booking details from ServiceM8
 *     tags: [ServiceM8]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: ServiceM8 booking details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 serviceM8_id:
 *                   type: string
 *                 status:
 *                   type: string
 *                 technician:
 *                   type: string
 */
router.get('/bookings/:id', serviceM8Controller.getServiceM8Booking);

module.exports = router;
