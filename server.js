import express from "express"
import studentsRouter from "./routes/studentsR.js"

const app = express()
const port = 3000

app.use(express.json())

app.use("/students", studentsRouter)

app.listen(port, () => {
    console.log(`server runing on http://localhost:${port}`);
})