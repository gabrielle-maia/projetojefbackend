import mongoose from "mongoose";

export async function connectMongo() {
  await mongoose.connect("mongodb://localhost:27017/sistemaescola_nosql");
  console.log("MongoDB conectado");
}

const logSchema = new mongoose.Schema({
  usuarioEmail: String,
  acao: String,
  dataHora: { type: Date, default: Date.now },
  detalhes: Object
});

export const LogAuditoria = mongoose.model("LogAuditoria", logSchema);
