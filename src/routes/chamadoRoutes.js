import express from "express";
import { pool } from "../db/mysql.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { LogAuditoria } from "../db/mongo.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", async(req,res)=>{
  const [rows]=await pool.query(
    `SELECT c.*,cli.nome AS cliente_nome 
     FROM chamados c JOIN clientes cli ON cli.id_cliente=c.id_cliente`
  );
  res.json(rows);
});

router.post("/", async(req,res)=>{
  const {id_cliente,assunto,descricao,prioridade}=req.body;

  const [r]=await pool.query(
    "INSERT INTO chamados(id_cliente,id_usuario_abertura,assunto,descricao,prioridade) VALUES(?,?,?,?,?)",
    [id_cliente,req.user.id_usuario,assunto,descricao,prioridade]
  );

  await LogAuditoria.create({usuarioEmail:req.user.email,acao:"CRIAR_CHAMADO",detalhes:{id:r.insertId}});

  res.json({id_chamado:r.insertId});
});

router.put("/:id/status", async(req,res)=>{
  const {status}=req.body;
  const id=req.params.id;

  await pool.query("UPDATE chamados SET status=?, data_atualizacao=NOW() WHERE id_chamado=?",[status,id]);
  await LogAuditoria.create({usuarioEmail:req.user.email,acao:"ATUALIZAR_STATUS",detalhes:{id,status}});

  res.json({message:"Status atualizado"});
});

export default router;
