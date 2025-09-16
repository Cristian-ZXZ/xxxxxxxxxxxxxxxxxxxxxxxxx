import express from "express";
import cors from "cors";

const app = express();
const PORT = 4000;

// Configuración de CORS
app.use(
  cors({
    origin: "*", // 🔒 luego puedes limitar a tu frontend
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.get("/", (req, res) => {
  res.json({ message: "CORS funcionando 🚀" });
});

app.listen(PORT, () => {
  console.log(`Servidor CORS test en http://localhost:${PORT}`);
});
