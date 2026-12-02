
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const ranking = [];
const mensagens = [];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "no coin", "index.html"));
});

app.use(express.static(path.join(__dirname, "..", "no coin")));

app.get("/api/ranking", (req, res) => {
  res.json(ranking);
});

app.post("/api/ranking", (req, res) => {
  const { nome, pontos } = req.body;

  if (!nome || typeof pontos !== "number") {
    return res.status(400).json({ erro: "Dados inválidos" });
  }

  ranking.push({ nome, pontos });

  ranking.sort((a, b) => b.pontos - a.pontos);

  ranking.splice(20);

  res.json({ sucesso: true, ranking });
});

app.get("/api/chat", (req, res) => {
  res.json(mensagens);
});

app.post("/api/chat", (req, res) => {
  const { nome, mensagem } = req.body;

  if (!nome || !mensagem) {
    return res.status(400).json({ erro: "Mensagem inválida" });
  }

  mensagens.push({
    nome,
    mensagem,
    horario: new Date().toISOString()
  });

  mensagens.splice(100);

  res.json({ sucesso: true });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("FUGA 3D iniciado na porta " + PORT);
});
