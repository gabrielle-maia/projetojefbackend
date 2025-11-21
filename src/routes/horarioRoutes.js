import express from "express";
import { pool } from "../db/mysql.js";

const router = express.Router();

router.get("/", async (req,res)=>{
  const [rows] = await pool.query("SELECT * FROM horarios");
  res.json(rows);
});

router.post("/", async (req,res)=>{
  const {turma, disciplina, professor, horario} = req.body;

  const [r] = await pool.query(
    "INSERT INTO horarios(turma,disciplina,professor,horario) VALUES(?,?,?,?)",
    [turma, disciplina, professor, horario]
  );

  res.json({ id_horario: r.insertId, turma, disciplina, professor, horario });
});

export default router;
