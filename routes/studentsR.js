import express from "express"
import { deleteById, findByIdParam, insertOne, updateStudentById, validateAge, validatefields } from "../DAL/students.js"
import { getAll, isStudentExsist, isStudentNotExsist } from "../controllers/studentsC.js"



const router = express.Router()

router.get("/", getAll)
router.post("/", isStudentNotExsist, validatefields, validateAge, insertOne)
router.get("/:id", findByIdParam)
router.put("/:id", isStudentExsist, isStudentNotExsist, validatefields, validateAge, updateStudentById)
router.delete("/:id", isStudentExsist, deleteById)

export default router