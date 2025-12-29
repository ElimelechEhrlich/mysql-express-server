import dotenv from "dotenv";
import pool from "../db.js";
dotenv.config()

async function getAllStudents() {
    try {
        const [result] = await pool.execute("select * from students")
        return {
            count: result.length, 
            students: result
        };
    } catch (error) {
        console.error({ error });
    }
}

async function validateAge(req, res, next) {
    if (Number.isInteger(req.body.age)) {
        next()
    }
    else {
        console.error({ "massege": "age is not valid value" })
        res.sendStatus(400)
    }
}

async function insertOne(req, res) {
    try {
        const [result] = await pool.execute(`insert into students (name, age, class_name) values(?, ?, ?)`, [req.body.name, req.body.age, req.body.class_name])
        if (result.affectedRows === 1) {
            res.json({massege: `student added with id ${result.insertId}`})
        }
        else {
            console.log("error in insertOne try");
            res.status().json({error})
        }
    } catch (error) {
        console.log("error in insertOne catch");
        console.error({ error });
        res.status().json({error})
    }
}

async function findById(id) {
    try {
        const [result] = await pool.execute(`select * from students where id like ?`, [id])
        if (result.affectedRows === 1) {
            return result
        }
    } catch (error) {
        console.error({ error });
    }
}

async function findByIdParam(req, res) {
    try {
        const [result] = await pool.execute(`select * from students where id like ?`, [req.params.id])       
        if (result.lenght <= 0) {
            res.json({ "error": "STUDENT_NOT_FOUND" })
        }
        else res.json(result)
    } catch (error) {
        console.error(error);
        res.status().json({error})
    }
}

async function validatefields(req, res, next) {
    if ((req.body.name) && (req.body.age) && (req.body.class_name)) {
        next()
    }
    else {
        console.log("error in validatefield");
        res.sendStatus(400)
    }
}

async function updateStudentById(req, res) { 
    try {
        const [result] = await pool.execute(`
            update students
            set 
                name = ?,
                age = ?,
                class_name = ?
            where id like ?`,
            [req.body.name, req.body.age, req.body.class_name, req.params.id]
        )
        res.json({massege: "student updated"})
        if (result.affectedRows === 1) {
            res.json({ "Updated student": await findById(id) })
        }
    } catch (error) {
        console.error({ error });
        res.json({massege: "error in updateStudentById"})
    }
}


async function deleteById(req, res) {
    try {
        const [result] = await pool.execute(`delete from students where id = ?`, [req.params.id])
        res.json(result)
    } catch (error) {
        console.error({ error });
        res.status().json({error})
    }
}


export {
    getAllStudents,
    insertOne,
    validateAge,
    findById,
    findByIdParam,
    validatefields,
    deleteById,
    updateStudentById
}