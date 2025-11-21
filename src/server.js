import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import clienteRoutes from "./routes/clienteRoutes.js";
import chamadoRoutes from "./routes/chamadoRoutes.js";
import { connectMongo } from "./db/mongo.js";
import livroRoutes from "./routes/livroRoutes.js";
import horarioRoutes from "./routes/horarioRoutes.js";
import professorRoutes from "./routes/professorRoutes.js";
import turmaRoutes from "./routes/turmaRoutes.js";

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "x-user-id"],
}));

app.use(express.json());

app.use("/api", authRoutes);
app.use("/api/clientes", clienteRoutes);
app.use("/api/chamados", chamadoRoutes);
app.use("/api/livros", livroRoutes);
app.use("/api/horarios", horarioRoutes);
app.use("/api/professores", professorRoutes);
app.use("/api/turmas", turmaRoutes);

connectMongo().then(() => {
  app.listen(3000, () => console.log("Backend rodando porta 3000"));
});
