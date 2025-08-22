import express from 'express';
import upload from '../middleware/multer.js';
import { registerValidationRules, loginValidationRules } from '../middleware/validater/userValidater.js';
import { registerUser, loginUser, example, logoutUser } from '../controllers/user.controllers.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User authentication and management
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Register a new user with avatar upload
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - avatar
 *               - username
 *               - email
 *               - password
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 */
router.post('/register', registerValidationRules, upload.single('avatar'), registerUser);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Login a user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User logged in successfully
 *       401:
 *         description: Unauthorized
 */
router.post('/login', loginValidationRules, loginUser);

/**
 * @swagger
 * /users/example:
 *   get:
 *     summary: Example route for testing
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Example response
 */
router.get('/example', example);

/**
 * @swagger
 * /users/logout:
 *   get:
 *     summary: Logout user
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: User logged out successfully
 */
router.get('/logout', logoutUser);

export default router;
