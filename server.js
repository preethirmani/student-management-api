import express from 'express'

const app = express();
const PORT = 3000

const STUDENTS = [];

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Student Management API started...')
})

app.get('/students', (req,res) => {
    res.json(STUDENTS);
})

app.get('/student/:id', (req, res) => {
    const id = +(req.params.id);
    const student = STUDENTS.find(s => s.id === id);
    if(!student) {
        return res.status(404).send('Sorry! Student not found...')
    }
    res.status(200).json(student);
})

app.post('/students', (req, res) => {
    const newStudent = req.body;
    STUDENTS.push(newStudent);
    res.status(201).json(STUDENTS);
})

app.put('/students/:id', (req, res) => {
    const id = +(req.params.id);
    const student = STUDENTS.find(s => s.id === id);
    if (!student) {
        return res.status(404).send('Sorry!! Student not found...')
    }
    student.marks = req.body.marks;
    return res.status(200).json(student);
    
})

app.delete('/students/:id', (req, res) => {
    const id = +(req.params.id);
    const index_to_delete = STUDENTS.findIndex(s => s.id === id);
    if (index_to_delete === -1) {
        return res.status(404).send('Sorry! Student not found...')
    }
    STUDENTS.splice(index_to_delete, 1);
    return res.send(`Student with id : ${id} deleted successfully!`)
})
app.listen(PORT, () => {
    console.log(`Server listening in PORT ${PORT}`);
})