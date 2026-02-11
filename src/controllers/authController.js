const User = require('../models/User');
const jwt = require('jsonwebtoken'); // Assuming we might add JWT later, but for now just mock token

const login = async (req, res) => {
    const { email, phone } = req.body;
    try {
        if (!email || !phone) {
            return res.status(400).json({ message: 'Email and phone are required' });
        }

        // Find or create user
        const [user, created] = await User.findOrCreate({
            where: { email },
            defaults: { phone, name: 'New User' }
        });

        res.status(200).json({ 
            message: 'Login successful', 
            token: 'mock-jwt-token',
            user: {
                id: user.id,
                email: user.email,
                phone: user.phone,
                name: user.name
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login' });
    }
};

const logout = (req, res) => {
    // Stateless JWT usually handled on client, but here we just return success
    res.status(200).json({ message: 'Logout successful' });
};

const me = async (req, res) => {
    // In a real app, extract ID from token. Here we mock it or fetch the first user for demo
    try {
        // Mocking "current user" as the first user in DB for demonstration
        const user = await User.findOne(); 
        if (!user) {
             return res.status(404).json({ message: 'No user found' });
        }
        res.status(200).json({ 
            id: user.id,
            email: user.email,
            phone: user.phone,
            name: user.name
        });
    } catch (error) {
         res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    login,
    logout,
    me
};
