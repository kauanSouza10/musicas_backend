import express from "express";
import cors from "cors";
import mysql2 from "mysql2";
import "dotenv/config";

const app = express();
app.use(express.json());
app.use(cors());

const sql = mysql2.createPool({
  host: process.env.HOST_BANCO,
  user: process.env.USUARIO_BANCO,
  password: process.env.SENHA_BANCO,
  database: process.env.NOME_BANCO,
});

// 1. Listar músicas (GET /)
app.get("/", (request, response) => {
  const comandoSelect = "SELECT * FROM musicas_kauanferreira";
  sql.query(comandoSelect, (error, data) => {
    if (error) {
      console.log(error);
      return response.status(500).json({ erro: "Erro ao buscar músicas" });
    }
    response.json(data);
  });
});

// 2. Cadastrar música (POST /musicas)
app.post("/musicas", (request, response) => {
  const { titulo, artista, genero, ano, duracao } = request.body;
  const comandoInsert = `
    INSERT INTO musicas_kauanferreira (titulo, artista, genero, ano, duracao)
    VALUES (?, ?, ?, ?, ?)
  `;
  sql.query(comandoInsert, [titulo, artista, genero, ano, duracao], (error, data) => {
    if (error) {
      console.log(error);
      return response.status(500).json({ erro: "Erro ao cadastrar música" });
    }
    response.status(201).json({ mensagem: "Música cadastrada com sucesso!" });
  });
});

// 3. Editar música (PUT /musicas/:id)
app.put("/musicas/:id", (request, response) => {
  const { id } = request.params;
  const { titulo, artista, genero, ano, duracao } = request.body;
  const comandoUpdate = `
    UPDATE musicas_kauanferreira
    SET titulo = ?, artista = ?, genero = ?, ano = ?, duracao = ?
    WHERE id = ?
  `;
  sql.query(comandoUpdate, [titulo, artista, genero, ano, duracao, id], (error, data) => {
    if (error) {
      console.log(error);
      return response.status(500).json({ erro: "Erro ao atualizar música" });
    }
    response.json({ mensagem: "Música atualizada com sucesso!" });
  });
});

// 4. Apagar música (DELETE /musicas/:id)
app.delete("/musicas/:id", (request, response) => {
  const { id } = request.params;
  const comandoDelete = "DELETE FROM musicas_kauanferreira WHERE id = ?";
  sql.query(comandoDelete, [id], (error, data) => {
    if (error) {
      console.log(error);
      return response.status(500).json({ erro: "Erro ao apagar música" });
    }
    response.json({ mensagem: "Música apagada com sucesso!" });
  });
});

app.listen(3000, () => {
  console.log("Servidor online");
});

export default app;