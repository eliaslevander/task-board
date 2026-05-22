import express, { Request, Response, NextFunction } from "express";
import { z } from "zod"
import cors from "cors"
import { prisma } from "../lib/prisma";
const app = express();
const PORT = process.env.PORT || "3000";
app.use(express.json())
app.use(cors({ origin: "http://localhost:5173" }))

const createTaskSchema = z.object({
    title: z.string(),
    content: z.string(),
})

const updateTaskSchema = createTaskSchema.extend({
    taskCompleted: z.boolean()
}).partial()

const taskParamsSchema = z.object({
    id: z.coerce.number()
})

const changeOrderTaskSchema = z.object({
    order: z.number()
})

type CreateTaskSchema = z.infer<typeof createTaskSchema>

interface TaskParams {
    id: number;
}

function validateBody<T extends z.ZodTypeAny>(schema: T) {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            req.body = schema.parse(req.body);
            next();
        } catch (error) {
            if (error instanceof z.ZodError) {
                return res.status(400).json({
                    error: "Validation failed",
                    details: error.issues
                })
            }
            next(error)
        }
    }
}

app.get("/", (req: Request, res: Response) => {
    res.send("API works");
    console.log("Response sent")
})

app.get("/tasks", async (req: Request, res: Response) => {
    try {
        const allTasks = await prisma.task.findMany()
        res.json(allTasks)
        res.status(200)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: String(error) })
    }
})

app.get("/tasks/:id", async (req: Request, res: Response) => {
    try {
        const { id } = taskParamsSchema.parse(req.params)
        const task = await prisma.task.findUnique({
            where: { id }
        })

        if (!task) return res.status(404).json({ error: "Task not found" })

        res.json(task)
        res.status(200)
    } catch (error) {
        console.error(error)
        if (error instanceof z.ZodError) return res.status(400).json({ error: "Invalid id" })
        res.status(500).json({ error: String(error) })
    }
})

app.post("/tasks", async (req: Request, res: Response) => {

    // const { title, content } = req.body
    try {
        //const createdTask = await prisma.task.create({ data: { title, content } })
        const createdTask = await prisma.task.create({})
        res.json(createdTask)
        res.status(201)
    } catch (error) {
        console.error(error)
        if (error instanceof z.ZodError) return res.status(400).json({ error: "Could not create task" })
        res.status(500).json({ error: String(error) })
    }
})

app.patch("/tasks/:id", async (req: Request, res: Response) => {
    const body = updateTaskSchema.parse(req.body)
    try {
        const { id } = taskParamsSchema.parse(req.params)
        const task = await prisma.task.update({
            where: { id: id },
            data: body
        })

        if (!task) return res.status(404).json({ error: "Task not found" })

        res.json(task)
        res.status(201)
    } catch (error) {
        console.error(error)
        if (error instanceof z.ZodError) return res.status(400).json({ error: "Could not update task" })
        res.status(500).json({ error: String(error) })
    }
})

app.delete("/tasks", async (req: Request, res: Response) => {
    try {
        const { id } = req.body
        const task = await prisma.task.delete({
            where: { id: id },
        })

        if (!task) return res.status(404).json({ error: "Task not found" })

        res.json(task)
        res.status(200)
    } catch (error) {
        console.error(error)
        if (error instanceof z.ZodError) return res.status(400).json({ error: "Could not delete task" })
        res.status(500).json({ error: String(error) })
    }
})


app.listen(PORT, () => {
    console.log("App is listening to port 3000")
})