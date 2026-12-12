import { promisify } from 'util';
import jwt from 'jsonwebtoken';
import 'dotenv/config';
import User from '../models/userModel.js';
import catchAsync from '../utils/catchAsync.js';

const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
}


export const signup = catchAsync(async (req, res) => {
    
        const newUser = await User.create(
            {
                name: req.body.name,
                email: req.body.email,
                password: req.body.password,
                passwordConfirm: req.body.passwordConfirm,
                role: req.body.role 
            }
        );

        const token = signToken(newUser._id);

        res.status(201).json({
            status: 'success', 
            token, 
            data: {
                user: newUser
            }
        });
    
});


export const login = catchAsync(async (req, res) => {
    const { email, password } = req.body;

    // Validate input types
    if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            status: 'fail',
            message: 'Please provide valid email and password!'
        });
    }

    const user = await User.findOne({
        email: email.trim().toLowerCase()
    }).select('+password');

    if (!user || !(await user.correctPassword(password, user.password))) {
        return res.status(401).json({
            status: 'fail',
            message: 'Incorrect email or password'
        });
    }

    const token = signToken(user._id);

    res.status(200).json({
        status: 'success',
        token
    });
});


export const protect = catchAsync(async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({
            status: 'fail',
            message: 'You are not logged in. Please log in to get access.'
        });
    }

    const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

    const currentUser = await User.findById(decoded.id);

    if (!currentUser) {
        return res.status(401).json({
            status: 'fail',
            message: 'The user belonging to this token does no longer exist.'
        });
    }

    if (currentUser.changedPasswordAfter(decoded.iat)) {
        return res.status(401).json({
            status: 'fail',
            message: 'User recently changed password! Please log in again.'
        });
    }

    req.user = currentUser;

    next();
});


export const restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                status: 'fail',
                message: 'You do not have permission to perform this action'
            });
        }
        next();
    };
};

export const forgotPassword = catchAsync(async (req, res, next) => {
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
        return res.status(404).json({
            status: 'fail',
            message: 'There is no user with that email address.'
        });
    }

    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });
    
});

export const resetPassword = catchAsync(async (req, res, next) => {
    // Implement password reset logic here
});
