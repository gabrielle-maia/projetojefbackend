import { pool } from "../db/mysql.js";

export async function authMiddleware(req, res, next) {
  const userId = req.header("x-user-id");
  if (!userId) return res.status(401).json({ message: "Não autenticado" });

  const [rows] = await pool.query(
    "SELECT u.id_usuario, u.nome, u.email FROM usuarios u WHERE u.id_usuario = ? AND u.ativo = 1",
    [userId]
  );
  if (rows.length === 0) return res.status(401).json({ message: "Usuário inválido" });

  req.user = rows[0];
  next();
}
