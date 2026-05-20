const express = require('express');
const bcrypt = require('bcryptjs');

const router = express.Router();

const User = require('../models/User');


// =========================
// REGISTER
// =========================
router.post('/signup', async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // Validate
        if (!name || !email || !password) {

            return res.status(400).json({
                message: 'Please fill all fields'
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            success: true,
            message: 'Signup success'
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});


// =========================
// LOGIN
// =========================
router.post('/login', async (req, res) => {

    try {

        const { email, password } = req.body;

        // Validate
        if (!email || !password) {

            return res.status(400).json({
                message: 'Please fill all fields'
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {

            return res.status(400).json({
                message: 'User not found'
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {

            return res.status(400).json({
                message: 'Wrong password'
            });
        }

        // Success
        res.status(200).json({
            success: true,
            message: 'Login success',

            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

module.exports = router;