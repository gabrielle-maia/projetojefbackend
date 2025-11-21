import express from "express";
import { pool } from "../db/mysql.js";
import { LogAuditoria } from "../db/mongo.js";

const router = express.Router();

router.post("/login", async (req,res)=>{
  const {email,senha}=req.body;

  const [rows]=await pool.query("SELECT * FROM usuarios WHERE email=?",[email]);
  if(rows.length===0 || rows[0].senha_hash!==senha){
    await LogAuditoria.create({usuarioEmail:email,acao:"LOGIN_FALHA"});
    return res.status(401).json({message:"Credenciais inválidas"});
  }

  await LogAuditoria.create({usuarioEmail:email,acao:"LOGIN_SUCESSO"});

  const u=rows[0];
  delete u.senha_hash;
  res.json(u);
});

export default router;
