import express from "express";
import { pool } from "../db/mysql.js";

const router = express.Router();

router.get("/", async (req,res)=>{
  const [rows] = await pool.query("SELECT * FROM livros");
  res.json(rows);
});

router.post("/", async (req,res)=>{
  const { titulo, autor, categoria, ano } = req.body;

  const [r] = await pool.query(
    "INSERT INTO livros(titulo, autor, categoria, ano) VALUES(?,?,?,?)",
    [titulo, autor, categoria, ano]
  );

  res.json({ id_livro: r.insertId, titulo, autor, categoria, ano });
});

export default router;
