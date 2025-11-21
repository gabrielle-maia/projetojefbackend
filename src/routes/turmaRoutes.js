import express from "express";
import { pool } from "../db/mysql.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM turmas");
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { nome, serie, qtd_alunos } = req.body;

  if (!nome || !serie) {
    return res.status(400).json({ error: "Nome e série são obrigatórios!" });
  }

  const [r] = await pool.query(
    "INSERT INTO turmas (nome, serie, qtd_alunos) VALUES (?, ?, ?)",
    [nome, serie, qtd_alunos || null]
  );

  res.json({ id_turma: r.insertId, nome, serie, qtd_alunos });
});

export default router;
