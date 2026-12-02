
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const ranking = [];
const mensagens = [];

// Caminho correto da pasta do jogo
const gameFolder = path.join(__dirname, "..", "no-coin");

// Página principal do jogo
app.get("/", (req, res) => {
  res.sendFile(path.join(gameFolder, "index.html"));
});

// Arquivos CSS, JavaScript e outros arquivos do jogo
app.use(express.static(gameFolder));

// RANKING
app.get("/api/ranking", (req, res) => {
  res.json(ranking);
});

app.post("/api/ranking", (req, res) => {
  const { nome, pontos } = req.body;

  if (
    typeof nome !== "string" ||
    !nome.trim() ||
    typeof pontos !== "number" ||
    !Number.isFinite(pontos)
  ) {
    return res.status(400).json({
      erro: "Dados inválidos"
    });
  }

  ranking.push({
    nome: nome.trim(),
    pontos
  });

  ranking.sort((a, b) => b.pontos - a.pontos);
  ranking.splice(20);

  res.json({
    sucesso: true,
    ranking
  });
});

// CHAT
app.get("/api/chat", (req, res) => {
  res.json(mensagens);
});

app.post("/api/chat", (req, res) => {
  const { nome, mensagem } = req.body;

  if (
    typeof nome !== "string" ||
    typeof mensagem !== "string" ||
    !nome.trim() ||
    !mensagem.trim()
  ) {
    return res.status(400).json({
      erro: "Mensagem inválida"
    });
  }

  mensagens.push({
    nome: nome.trim(),
    mensagem: mensagem.trim(),
    horario: new Date().toISOString()
  });

  mensagens.splice(0, Math.max(0, mensagens.length - 100));

  res.json({
    sucesso: true
  });
});

// INICIAR SERVIDOR
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("FUGA 3D iniciado na porta " + PORT);
});
