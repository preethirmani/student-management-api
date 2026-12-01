import express from 'express'
import { getAllStudents, getStudent, createStudent, updateStudent, deleteStudent } from '../controllers/StudentController.js';

const studentRouter = express.Router();

studentRouter.get('/', getAllStudents);

studentRouter.get('/:id', getStudent)

studentRouter.post('/', createStudent)

studentRouter.patch('/:id', updateStudent)

studentRouter.delete('/:id', deleteStudent)

export default studentRouter;