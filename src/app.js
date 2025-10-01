import express from "express"
import cors from "cors"
import { errorHandler } from "./middleware/errorHandler.js"

import { conn } from "./config/sequelize.js"

import { tarefaModel } from "./feature/tarefa/tarefaModel.js"

import tarefaRouter from "./feature/tarefa/tarefaRoutes.js"

const app = express()

conn.sync()

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}))
app.use(express.json())


app.use("/api/tarefas", tarefaRouter)

//Rota 404
app.use((req, res) => {
  res.status(404).json({mensagem: "Rota não existe"})
})

//Erro GLOBAL
app.use(errorHandler)

export default app
