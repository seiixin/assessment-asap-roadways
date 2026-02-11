const Message = require('../models/Message');

const saveMessage = async (req, res) => {
    const { booking_id, message } = req.body;
    try {
        if (booking_id && message) {
            const savedMessage = await Message.create({
                booking_id,
                message
            });
            console.log(`Saved message to DB: ${savedMessage.id}`);
            res.status(201).json({ 
                message: 'Message saved to database successfully',
                record_id: savedMessage.id
            });
        } else {
            res.status(400).json({ message: 'Booking ID and message are required' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Database error' });
    }
};

module.exports = {
    saveMessage
};
