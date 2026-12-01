const STUDENTS = [];

const getStudents = () => {
    return STUDENTS;
}

const getStudent = (id) => {
    const student = STUDENTS.find(s => s.id === id);
    return student;
}

const createStudent = (newStudent) => {
    STUDENTS.push(newStudent);
    console.log(newStudent)
    return newStudent;
}

const updateStudent = (id, marks) => {
    const student = STUDENTS.find(s => s.id === id);
    if(!student) {
        return student
    }
    student.marks = marks;
    return student;
}

const deleteStudent = (id) => {
    const deleteIndex = STUDENTS.findIndex(s => s.id === id);
    if(deleteIndex === -1){
        return false
    }
    STUDENTS.splice(deleteIndex, 1)
    return true
}

export {getStudents, getStudent, createStudent, updateStudent, deleteStudent}