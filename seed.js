const { sequelize } = require('./src/config/database');
const User = require('./src/models/User');
const Booking = require('./src/models/Booking');
const Message = require('./src/models/Message');
const ServiceM8Booking = require('./src/models/ServiceM8Booking');

const seedDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connected to database.');

        // Sync database (this will create tables if they don't exist)
        // force: true will drop tables if they exist
        await sequelize.sync({ force: true }); 
        console.log('Database synced (tables dropped and recreated).');

        // Create Users
        const users = await User.bulkCreate([
            {
                name: 'John Doe',
                email: 'user@example.com',
                phone: '1234567890'
            },
            {
                name: 'Jane Smith',
                email: 'jane@example.com',
                phone: '0987654321'
            }
        ]);
        console.log('Users seeded.');

        // Create Bookings
        const bookings = await Booking.bulkCreate([
            {
                service: 'Plumbing Repair',
                date: '2023-11-15',
                status: 'Confirmed',
                description: 'Leaking kitchen sink faucet.'
            },
            {
                service: 'Electrical Inspection',
                date: '2023-11-20',
                status: 'Pending',
                description: 'Annual safety check for wiring.'
            },
            {
                service: 'HVAC Maintenance',
                date: '2023-12-05',
                status: 'Scheduled',
                description: 'Winter heating system tune-up.'
            }
        ]);
        console.log('Bookings seeded.');

        // Create Messages
        await Message.bulkCreate([
            {
                booking_id: 1,
                message: 'Is the plumber available in the morning?'
            },
            {
                booking_id: 1,
                message: 'Yes, between 9 AM and 11 AM.'
            },
            {
                booking_id: 2,
                message: 'Please call before arriving.'
            }
        ]);
        console.log('Messages seeded.');

        // Create ServiceM8 Sync Records
        await ServiceM8Booking.bulkCreate([
            {
                serviceM8_id: 'SM8-1001',
                original_booking_id: 1,
                status: 'In Progress',
                technician: 'Mike The Plumber',
                notes: 'Parts ordered.'
            }
        ]);
        console.log('ServiceM8 records seeded.');

        console.log('Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
