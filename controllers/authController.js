const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

exports.register = async (req, res) => {

    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    User.createUser(
        name,
        email,
        hashedPassword,
        'patient',
        (err) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: 'Patient Registered'
            });
        }
    );
};

exports.login = (req, res) => {

    const { email, password } = req.body;

    User.findUserByEmail(email, async (err, user) => {

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const valid = await bcrypt.compare(password, user.password);

        if (!valid) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        res.json({
            token,
            role: user.role
        });
    });
};