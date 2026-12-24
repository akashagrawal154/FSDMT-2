require('dotenv').config();

const mongoose = require('mongoose');
const readline = require('readline/promises');
const connectDB = require('./config/db');
const User = require('./models/User');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const createAdmin = async () => {
    try {
        await connectDB();

        const existingAdmin = await User.findOne({
            role: 'Admin'
        });

        if (existingAdmin) {
            console.log('An Admin account already exists.');
            return;
        }

        const name = await rl.question('Enter Admin name: ');
        const email = await rl.question('Enter Admin email: ');
        const password = await rl.question('Enter Admin password: ');

        if (!name.trim() || !email.trim() || password.length < 8) {
            console.log('Invalid details. Password must be at least 8 characters.');
            return;
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            console.log('This email already has an account.');
            return;
        }

        await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
            role: 'Admin'
        });

        console.log('Admin account created successfully!');

    } catch (error) {
        console.error('Error:', error.message);

    } finally {
        rl.close();
        await mongoose.disconnect();
    }
};

createAdmin();
