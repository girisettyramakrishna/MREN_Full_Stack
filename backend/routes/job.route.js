import express from 'express';
import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
} from '../controllers/job.controllers.js';
import { validateJobPosting } from '../middleware/validater/postjobvalidater.js';

const jobrouter = express.Router();

/**
 * @swagger
 * tags:
 *   name: Jobs
 *   description: Job management routes
 */

/**
 * @swagger
 * /jobs/createjob:
 *   post:
 *     summary: Create a new job
 *     tags: [Jobs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - company
 *               - location
 *             properties:
 *               title:
 *                 type: string
 *               company:
 *                 type: string
 *               location:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Job created
 */
jobrouter.post('/createjob', validateJobPosting, createJob);

/**
 * @swagger
 * /jobs/alljobs:
 *   get:
 *     summary: Retrieve all jobs
 *     tags: [Jobs]
 *     responses:
 *       200:
 *         description: A list of jobs
 */
jobrouter.get('/alljobs', getAllJobs);

/**
 * @swagger
 * /jobs/job/{id}:
 *   get:
 *     summary: Get a job by ID
 *     tags: [Jobs]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Job details
 *       404:
 *         description: Job not found
 */
jobrouter.get('/job/:id', getJobById);

/**
 * @swagger
 * /jobs/updatejob/{id}:
 *   put:
 *     summary: Update a job
 *     tags: [Jobs]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               company:
 *                 type: string
 *               location:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Job updated
 */
jobrouter.put('/updatejob/:id', updateJob);

/**
 * @swagger
 * /jobs/deletejob/{id}:
 *   delete:
 *     summary: Delete a job
 *     tags: [Jobs]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Job deleted
 */
jobrouter.delete('/deletejob/:id', deleteJob);

export default jobrouter;
