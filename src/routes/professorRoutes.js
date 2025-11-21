import express from "express";
import { pool } from "../db/mysql.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM professores");
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { nome, disciplina, telefone } = req.body;

  const [r] = await pool.query(
    "INSERT INTO professores(nome,disciplina,telefone) VALUES(?,?,?)",
    [nome, disciplina, telefone]
  );

  res.json({ id_professor: r.insertId, nome, disciplina, telefone });
});

export default router;
