const { db } = require('../config/db');

// @desc    Register a new user
// @route   POST /api/auth/register
const register = (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email) {
        return res.status(400).json({ success: false, message: 'Please provide name and email' });
    }

    const existingUser = db.users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const newUser = {
        id: db.users.length + 1,
        name,
        email,
        role: 'user',
        createdAt: new Date()
    };

    db.users.push(newUser);

    res.status(201).json({
        success: true,
        message: 'Registration successful',
        user: { id: newUser.id, name: newUser.name, email: newUser.email },
        token: `mock-jwt-token-for-${newUser.id}`
    });
};

// @desc    User Login
// @route   POST /api/auth/login
const login = (req, res) => {
    const { email, password } = req.body;

    if (!email) {
        return res.status(400).json({ success: false, message: 'Please provide email' });
    }

    let user = db.users.find(u => u.email === email);
    if (!user) {
        // Auto-create for demo convenience
        user = {
            id: db.users.length + 1,
            name: email.split('@')[0],
            email,
            role: 'user'
        };
        db.users.push(user);
    }

    res.status(200).json({
        success: true,
        message: 'Login successful',
        user: { id: user.id, name: user.name, email: user.email },
        token: `mock-jwt-token-for-${user.id}`
    });
};

// @desc    Get current user profile
// @route   GET /api/auth/profile
const getProfile = (req, res) => {
    res.status(200).json({
        success: true,
        user: req.user
    });
};

module.exports = { register, login, getProfile };
