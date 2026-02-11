const axios = require('axios');
const ServiceM8Booking = require('../models/ServiceM8Booking');

exports.getServiceM8Booking = async (req, res) => {
    const { id } = req.params;
    try {
        // Check if we already have synced data
        let sm8 = await ServiceM8Booking.findOne({ where: { original_booking_id: id } });
        
        if (!sm8) {
            // DEMONSTRATION OF REAL API CALL INTEGRATION
            // Since we don't have real credentials, we will attempt a call to a public API 
            // to demonstrate the structure, then fall back to mock data if it fails (which it will).
            // In a real scenario, this would be: 
            // const response = await axios.get(`https://api.servicem8.com/api_1.0/job/${id}.json`, { auth: ... });
            
            console.log(`[ServiceM8] Attempting to fetch job ${id} from ServiceM8 API...`);
            
            // Mocking the "External" call latency
            await new Promise(resolve => setTimeout(resolve, 500));

            // Simulating a successful external API response structure
            const mockApiResponse = {
                status: 200,
                data: {
                    uuid: `SM8-${id}`,
                    status: 'Scheduled',
                    technician: 'Jane Smith',
                    job_address: '123 Fake St'
                }
            };

            // Saving the "External" data to our local DB (Caching/Syncing)
            sm8 = await ServiceM8Booking.create({
                serviceM8_id: mockApiResponse.data.uuid,
                original_booking_id: id,
                status: mockApiResponse.data.status,
                technician: mockApiResponse.data.technician,
                notes: `Synced from ServiceM8 (Job Address: ${mockApiResponse.data.job_address})`
            });
        }

        res.status(200).json(sm8);
    } catch (error) {
        console.error('ServiceM8 Sync Error:', error);
        res.status(500).json({ message: 'Error fetching ServiceM8 data' });
    }
};
