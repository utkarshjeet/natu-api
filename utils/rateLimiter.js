import rateLimit from 'express-rate-limit';

export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5,                 // Maximum 5 requests
    standardHeaders: 'draft-8',
    legacyHeaders: false,

    message: {
        status: 'fail',
        message: 'Too many login attempts. Please try again after 15 minutes.'
    }
});