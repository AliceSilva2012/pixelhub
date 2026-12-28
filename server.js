process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 2500;
const RAWG_API_KEY = process.env.RAWG_API_KEY;

app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

const cacheCapas = new Map();

app.get("/api/capa", async (req, res) => {
    const nome = (req.query.nome || "").trim();

    if (!nome) {
        return res.status(400).json({ erro: "Informe o nome do jogo." });
    }

    if (!RAWG_API_KEY) {
        return res.status(500).json({ erro: "RAWG_API_KEY não tá configurada no .env" });
    }

    const chaveCache = nome.toLowerCase();
    if (cacheCapas.has(chaveCache)) {
        return res.json({ imagem: cacheCapas.get(chaveCache) });
    }

    try {
        const url = `https://api.rawg.io/api/games?key=${RAWG_API_KEY}&search=${encodeURIComponent(nome)}&page_size=1`;
        const resposta = await fetch(url);

        if (!resposta.ok) {
            return res.status(resposta.status).json({ erro: "Erro ao consultar a RAWG API." });
        }

        const dados = await resposta.json();
        const imagem = dados.results?.[0]?.background_image || null;

        cacheCapas.set(chaveCache, imagem);
        return res.json({ imagem });
    } catch (erro) {
    console.error("Erro detalhado da RAWG:", erro);
    return res.status(500).json({ erro: "Falha ao buscar imagem na RAWG." });
    }
});

app.listen(PORT, () => {
    console.log(`PixelHub rodando em http://localhost:${PORT}`);
});