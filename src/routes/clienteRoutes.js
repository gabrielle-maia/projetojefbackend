import express from "express";
import { pool } from "../db/mysql.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", async(req,res)=>{
  const [rows]=await pool.query("SELECT * FROM alunos");
  res.json(rows);
});

router.post("/", async(req,res)=>{
  const {nome,email,telefone}=req.body;
  const [r]=await pool.query(
    "INSERT INTO alunos(nome,email,telefone) VALUES(?,?,?)",
    [nome,email,telefone]
  );
  res.json({id_cliente:r.insertId,nome,email,telefone});
});

export default router;
