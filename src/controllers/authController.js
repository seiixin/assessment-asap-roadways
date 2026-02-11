const User = require('../models/User');

exports.login = async (req, res) => {
    try {
        const { email, phone } = req.body;

        if (!email || !phone) {
            return res.status(400).json({ message: 'Email and phone are required' });
        }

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

exports.logout = async (req, res) => {
    res.status(200).json({ message: 'Logout successful' });
};

exports.me = async (req, res) => {
    try {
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
