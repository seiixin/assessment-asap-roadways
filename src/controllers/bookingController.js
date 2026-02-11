const Booking = require('../models/Booking');
const Message = require('../models/Message');

const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.findAll();
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching bookings' });
    }
};

const getBookingById = async (req, res) => {
    const { id } = req.params;
    try {
        const booking = await Booking.findByPk(id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching booking details' });
    }
};

const sendMessage = async (req, res) => {
    const { booking_id, message } = req.body;
    try {
        if (!booking_id || !message) {
            return res.status(400).json({ message: 'Booking ID and message are required' });
        }
        
        const newMessage = await Message.create({
            booking_id,
            message
        });

        res.status(201).json({ 
            message: 'Message sent successfully',
            data: newMessage
        });
    } catch (error) {
        res.status(500).json({ message: 'Error sending message' });
    }
};

const getBookingFiles = (req, res) => {
    const { id } = req.params;
    // Files might still be mock or stored in a separate table. 
    // Keeping mock for file URLs as we don't have file upload logic yet.
    res.status(200).json([
        { id: 101, name: 'invoice.pdf', url: `http://example.com/bookings/${id}/invoice.pdf` },
        { id: 102, name: 'photo.jpg', url: `http://example.com/bookings/${id}/photo.jpg` }
    ]);
};

module.exports = {
    getBookings,
    getBookingById,
    sendMessage,
    getBookingFiles
};
