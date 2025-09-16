import express from 'express'
import cors from 'cors'
import { router, initRoutes } from './routes/index.ts'

const PORT = 3000
const app = express()

app.use(cors())
app.use(express.json())

// inicializar rutas dinámicas
initRoutes().then(() => {
  app.use(router)
})

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
