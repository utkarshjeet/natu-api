import express from 'express';
import * as userController from './../controllers/userController.js';
import * as authController from './../controllers/authController.js';
import { loginLimiter } from '../utils/rateLimiter.js';

const router = express.Router();

router.post('/signup', authController.signup);
router.post('/login', loginLimiter, authController.login);

router.post('/reset-password',  authController.resetPassword);
router.post('/forgot-password',  authController.forgotPassword);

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
