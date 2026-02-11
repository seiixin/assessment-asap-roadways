const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');
const { connectDB, sequelize } = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const serviceM8Routes = require('./routes/serviceM8Routes');
const databaseRoutes = require('./routes/databaseRoutes');

// Initialize App
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Routes
app.use('/auth', authRoutes);
app.use('/bookings', bookingRoutes);
app.use('/serviceM8', serviceM8Routes);
app.use('/database', databaseRoutes);

app.get('/', (req, res) => {
  res.send('Backend API is running with MySQL. Documentation available at <a href="/api-docs">/api-docs</a>');
});

// Connect to Database and Start Server
const startServer = async () => {
    await connectDB();
    
    // Sync Models after connection is established
    try {
        await sequelize.sync({ force: false });
        console.log('Database synced');
    } catch (err) {
        console.error('Failed to sync database:', err);
    }

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
    });
};

startServer();

module.exports = app;
