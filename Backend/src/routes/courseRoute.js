import express from 'express';
import { getCourses } from '../Controllers/Course/CourseController.js';

const courseRouter = express.Router();

courseRouter.get("/", getCourses);

export default courseRouter;
