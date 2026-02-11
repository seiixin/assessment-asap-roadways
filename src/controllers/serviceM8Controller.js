const ServiceM8Booking = require('../models/ServiceM8Booking');

const getServiceM8Booking = async (req, res) => {
    const { id } = req.params;
    try {
        // Try to find existing sync record
        let sm8 = await ServiceM8Booking.findOne({ where: { original_booking_id: id } });
        
        // If not found, mock a sync from "external API" and save it
        if (!sm8) {
             sm8 = await ServiceM8Booking.create({
                serviceM8_id: `SM8-${id}`,
                original_booking_id: id,
                status: 'Scheduled',
                technician: 'Jane Smith',
                notes: 'Synced from ServiceM8'
            });
        }

        res.status(200).json(sm8);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching ServiceM8 data' });
    }
};

module.exports = {
    getServiceM8Booking
};
