const Booking = require('../models/Booking');
const Message = require('../models/Message');

exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.findAll();
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching bookings' });
    }
};

exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching booking details' });
    }
};

exports.sendMessage = async (req, res) => {
    try {
        const { booking_id, message } = req.body;
        if (!booking_id || !message) {
            return res.status(400).json({ message: 'Booking ID and message are required' });
        }
        const newMessage = await Message.create({ booking_id, message });
        res.status(201).json({ message: 'Message sent', data: newMessage });
    } catch (error) {
        res.status(500).json({ message: 'Error sending message' });
    }
};

exports.getFiles = async (req, res) => {
    const { id } = req.params;
    res.status(200).json([
        { id: 101, name: 'invoice.pdf', url: `http://localhost:5000/files/${id}/invoice.pdf` },
        { id: 102, name: 'photo.jpg', url: `http://localhost:5000/files/${id}/photo.jpg` }
    ]);
};
