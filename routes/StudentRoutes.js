import express from 'express'

const studentRouter = express.Router();
const STUDENTS = [];




studentRouter.get('/', (req, res) => {
    res.json(STUDENTS);
});

studentRouter.get('/:id', (req, res) => {
    const id = +(req.params.id);
    const student = STUDENTS.find(s => s.id === id);
    if(!student) {
        return res.status(404).send('Student not found...')
    }
    return res.status(200).json(student);
})

studentRouter.post('/', (req, res) => {
    const newStudent = req.body;
    console.log(newStudent)
    STUDENTS.push(newStudent);
    res.status(201).json(newStudent);
})

studentRouter.patch('/:id', (req, res) => {
    const id = + (req.params.id);
    const student = STUDENTS.find(s => s.id === id);
    if (!student){
        return res.status(404).send('Student not found..');
    }
    student.marks = req.body.marks;
    res.status(200).json(student);
})

studentRouter.delete('/:id', (req, res) => {
    const id = +(req.params.id);
    const deleteIndex = STUDENTS.findIndex(s => s.id === id);
    if(deleteIndex == -1) {
        return res.status(404).send('Student not found..');
    }
    STUDENTS.splice(deleteIndex, 1);
    return res.status(200).send('Student deleted');

})

export default studentRouter;