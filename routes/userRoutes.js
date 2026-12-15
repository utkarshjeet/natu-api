import express from 'express';
import * as userController from './../controllers/userController.js';
import * as authController from './../controllers/authController.js';
import { loginLimiter } from '../utils/rateLimiter.js';

const router = express.Router();

router.post('/signup', authController.signup);
router.post('/login', loginLimiter, authController.login);

router.patch('/reset-password/:token',  authController.resetPassword);
router.post('/forgot-password',  authController.forgotPassword);

router.patch('/update-password', authController.protect, authController.updatePassword);

router.patch('/updateme', authController.protect, userController.updateMe);



router
  .route('/')
  .get(userController.getAllUsers)
  .post(userController.createUser);

router
  .route('/:id')
  .get(userController.getUser)
  .patch(userController.updateUser)
  .delete(userController.deleteUser);

export default router;
