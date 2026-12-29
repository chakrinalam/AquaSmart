require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

const [role, rawName, rawEmail] = process.argv.slice(2);
const roles = ['Authority', 'NGO', 'Admin'];

async function main() {
    if (!roles.includes(role) || !rawName?.trim() || !rawEmail?.trim()) {
        console.error('Usage: npm run provision:user -- <Authority|NGO|Admin> "Full Name" email@example.com');
        process.exitCode = 1;
        return;
    }

    const password = process.env.AQUASMART_PROVISION_PASSWORD;
    if (!password || password.length < 8) {
        console.error('Set AQUASMART_PROVISION_PASSWORD to a password of at least 8 characters, then run this command again.');
        process.exitCode = 1;
        return;
    }

    try {
        await connectDB();
        const email = rawEmail.trim().toLowerCase();
        if (await User.exists({ email })) {
            throw new Error(`An account already exists for ${email}; no account was changed.`);
        }

        await User.create({
            name: rawName.trim(),
            email,
            password,
            role
        });
        console.log(`${role} account created for ${email}. Sign in through the deployed app.`);
    } catch (error) {
        console.error(`Account setup failed: ${error.message}`);
        process.exitCode = 1;
    } finally {
        if (mongoose.connection.readyState) await mongoose.disconnect();
        delete process.env.AQUASMART_PROVISION_PASSWORD;
    }
}

main();
