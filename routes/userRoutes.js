const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('Admin'));

// List account details for the admin user management screen.
router.get('/', async (req, res) => {
    try {
        const users = await User.find()
            .select('name email role createdAt')
            .sort({ createdAt: -1 })
            .lean();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Could not load users' });
    }
});

// Privileged accounts can only be created by an authenticated Admin.
router.post('/', async (req, res) => {
    const body = req.body || {};
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const { password, role } = body;

    if (!name || name.length > 80 || !email || !/^\S+@\S+\.\S+$/.test(email)) {
        return res.status(400).json({ message: 'Enter a name (up to 80 characters) and a valid email address' });
    }
    if (!['Authority', 'NGO', 'Admin'].includes(role)) {
        return res.status(400).json({ message: 'Choose Authority, NGO, or Admin' });
    }
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
        return res.status(400).json({ message: 'Password must be between 8 and 128 characters' });
    }

    try {
        const user = await User.create({ name, email, password, role });
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt
        });
    } catch (error) {
        if (error.code === 11000) return res.status(409).json({ message: 'An account with that email already exists' });
        if (error.name === 'ValidationError') return res.status(400).json({ message: error.message });
        res.status(500).json({ message: 'Could not create account' });
    }
});

module.exports = router;
