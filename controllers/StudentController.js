import { getStudents, getStudent as getStudentById, 
    createStudent as createNewStudent, updateStudent as patchStudent, 
    deleteStudent as removeAStudent } from "../services/StudentService.js";

const getAllStudents = (req, res) => {
    res.json(getStudents());
}

const getStudent = (req, res) => {
    const id = +(req.params.id);
    const student = getStudentById(id);
    if (!student) {
        return res.status(404).send("Student not found...")
    }
    res.status(200).json(student)
}

const createStudent = (req, res) => {
    const newStudent = createNewStudent(req.body);
    res.status(201).json(newStudent);
}

const updateStudent = (req, res) => {
    const id = +(req.params.id);
    const student = patchStudent(id, req.body.marks);
    if(!student) {
        return res.status(404).send('Student not found...');
    }
    res.status(200).send('Student is updated..');
}

const deleteStudent = (req, res) => {
    const id = +(req.params.id);
    const del = removeAStudent(id)
    if(!del) {
        return res.status(404).send('Student not found...');
    }
    res.status(200).send('Student is deleted...')
}

export {getAllStudents, getStudent, createStudent, updateStudent, deleteStudent}