import express from 'express';
import * as userController from './../controllers/userController.js';
import * as authController from './../controllers/authController.js';


const router = express.Router();

router.post('/signup', authController.signup);
router.post('/login', authController.login);

router.patch('/reset-password/:token',  authController.resetPassword);
router.post('/forgot-password',  authController.forgotPassword);

router.patch('/update-password', authController.protect, authController.updatePassword);



router.patch('/updateme', authController.protect, userController.updateMe);
router.delete('/deleteme', authController.protect, userController.deleteMe);



router
  .route('/')
  .get(authController.protect, authController.restrictTo('admin'), userController.getAllUsers)
  .post(authController.protect, authController.restrictTo('admin'), userController.createUser);

router
  .route('/:id')
  .get(authController.protect, authController.restrictTo('admin'), userController.getUser)
  .patch(authController.protect, authController.restrictTo('admin'), userController.updateUser)
  .delete(authController.protect, authController.restrictTo('admin'), userController.deleteUser);

export default router;
