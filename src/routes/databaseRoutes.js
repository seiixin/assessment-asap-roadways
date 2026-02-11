const express = require('express');
const router = express.Router();
const databaseController = require('../controllers/databaseController');

/**
 * @swagger
 * tags:
 *   name: Database
 *   description: Database operations
 */

/**
 * @swagger
 * /database/saveMessage:
 *   post:
 *     summary: Persist message related to booking
 *     tags: [Database]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               booking_id:
 *                 type: integer
 *                 example: 1
 *               message:
 *                 type: string
 *                 example: Request for more details.
 *     responses:
 *       201:
 *         description: Message saved successfully
 */
router.post('/saveMessage', databaseController.saveMessage);

module.exports = router;
