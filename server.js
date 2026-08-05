import express from "express"
import { PrismaClient } from './generated/prisma/client.js';

const app = express()
app.use(express.json())
const users = []
const prisma = new PrismaClient()

app.get("/membros", async (req, res) => {
    const users = await prisma.user.findMany()
    res.status(200).json(users)
})

app.post("/membros", async (req, res) => {
    const user = await prisma.user.create({
        data: {
            nome: req.body.nome,
            qtd_membros_familiar: req.body.qtd_membros_familiar,
            renda_familiar: req.body.renda_familiar,
            idade: req.body.idade,
            categoria: req.body.categoria
        }
    })

    res.status(201).json({ user })
})

app.put("/membros/:id", async (req, res) => {
    const user = await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            nome: req.body.nome,
            qtd_membros_familiar: req.body.qtd_membros_familiar,
            renda_familiar: req.body.renda_familiar,
            idade: req.body.idade,
            categoria: req.body.categoria
        }
    })

    res.status(201).json({ user })
})

app.delete("/membros/:id", async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id
        },
    })

    res.status(201).json({ message: "User deleted successfully" })
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
})

