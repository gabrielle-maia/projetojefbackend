import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "escola_user", 
  password: "escolasaber@1",
  database: "sistemaescola_db",
  waitForConnections: true,
  connectionLimit: 10
});

