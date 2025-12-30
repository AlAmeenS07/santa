import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import connectDB from './config/db.js';
import { ROLES } from './utils/constants.js';

dotenv.config();

const seedAdmin = async () => {
    try {
        await connectDB();

        const adminExists = await User.findOne({ email: 'santa@northpole.com' });

        if (adminExists) {
            console.log('Santa already exists!');
            process.exit();
        }

        const user = await User.create({
            name: 'Santa Claus',
            email: 'santa@northpole.com',
            password: 'hohoho', // Will be hashed by the pre-save hook in User model
            role: ROLES.ADMIN,
        });

        console.log('Santa Admin User Created!');
        console.log('Email: santa@northpole.com');
        console.log('Password: hohoho');

        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedAdmin();
