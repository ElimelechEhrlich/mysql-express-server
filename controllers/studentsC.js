import { findById, getAllStudents } from "../DAL/students.js"

async function getAll(req, res) {
    try {
        const result = await getAllStudents()
        console.log(result);
        res.json(result);
    } catch (error) {
        console.error({ error: "error in getAll" });
        res.status().json({error})
    }
}

const isStudentNotExsist = async (req, res, next) => {
    const students = await getAllStudents()
    const student = students.students.find(student => (student.name === req.body.name) && (student.age === req.body.age) && (student.class_name === req.body.class_name))
    if (!student) {
        try {            
            next()
        } catch (error) {
            console.error(error);
            res.status().json({error})
        }
    }
    else res.sendStatus(409);
}

const isStudentExsist = async (req, res, next) => {
    const student = findById(req.params.id)
    if (student) {
        try {
            next()
        } catch (error) {
            console.error(error);
            res.status().json({error})
        }
    }
    else res.sendStatus(404);
}

export {
    isStudentNotExsist,
    isStudentExsist,
    getAll
}