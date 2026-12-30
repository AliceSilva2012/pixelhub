# PixelHub 🎮🕹️

<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/49c19096-6049-4a00-bdd2-a939f1af8955" />

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![RAWG API](https://img.shields.io/badge/RAWG%20API-111111?style=for-the-badge&logo=igdb&logoColor=white)
![YouTube Embed](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini%20Pro-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

> Um catálogo interativo de jogos com visual em estilo **cartucho**, desenvolvido com **Node.js** e **Express.js**, integrando a **RAWG API** para busca dinâmica de capas com proteção de chave via `.env`, carregamento em lotes com efeito skeleton, modais de trailer do YouTube e persistência de status (`Quero jogar`, `Jogando`, `Zerado`) no navegador via `localStorage`.

---

## 💻 Sobre o Projeto

O **PixelHub** (`pixelhub`) nasceu como um catálogo estático de jogos e foi refatorado para uma arquitetura **full-stack** com **Node.js** e **Express.js**. O objetivo foi eliminar links de imagem quebrados e modernizar a interface para um visual inspirado em **cartuchos**, com capas no topo e cores temáticas para cada jogo.

A aplicação consome a **RAWG API** através de um servidor proxy em Express com cache em memória (`Map`), além de oferecer busca em tempo real, filtros por status de progresso, ordenação por nota ou ordem alfabética, roleta aleatória (**Me surpreenda**) e modais de trailer integrados ao YouTube.

---

## 🌎 Teste meu projeto no seu navegador!

- **🔗 PixelHub:** [VEJA ESTE PROJETO NO SEU NAVEGADOR!](https://pixelhub-rosy.vercel.app)

> [!TIP]
> Quer rodar na sua máquina? Veja o passo a passo na seção [Como Executar o Projeto Localmente](#-como-executar-o-projeto-localmente) abaixo. 

---

## ⚙️ Funcionalidades

- **Busca Automática de Capas (RAWG API Proxy):** O back-end em Express consulta a **RAWG API** usando a chave protegida no `.env` (`RAWG_API_KEY`) e devolve apenas a URL da capa para o front-end.
- **Cache em Memória (`Map`) & Carregamento em Lotes:** As capas buscadas ficam salvas em cache no servidor (`cacheCapas`) e são carregadas em lotes paralelos de 4 em 4 no navegador, evitando lentidão e respeitando o limite de requisições da API.
- **Efeito Skeleton Shimmer:** Enquanto cada capa é buscada na API, o card exibe uma animação suave de carregamento em CSS, em vez de exibir o card simplesmente vazio.
- **Visual em Estilo Cartucho:** Cards com a imagem colada no topo, título logo abaixo e borda/destaque na cor temática de cada jogo (`--cor-jogo`).
- **Mapeamento Inteligente (`buscaApi`):** Permite definir termos de busca específicos para jogos com nomes em português, acentos ou títulos parecidos com filmes/outras versões (ex.: *Mario Kart 8 Deluxe*, *Marvel's Spider-Man 2*).
- **Modal de Trailer do YouTube:** Botão **🎬 Ver trailer** que abre um player responsivo em `16:9` via `iframe` do YouTube. Para jogos sem vídeo configurado, exibe uma mensagem de **"Trailer indisponível"**.
- **Controle de Status (Persistência Local):** Permite alternar cada jogo entre `Quero jogar`, `Jogando` e `Zerado`, salvando automaticamente no `localStorage` do navegador (`pixelhub_status`).
- **Busca, Filtros, Ordenação e Roleta:** Pesquisa instantânea por nome ou gênero, chips de filtro por status, ordenação por nota geral, nota dos jogadores ou A–Z, e botão **Me surpreenda** para sortear um jogo aleatório na tela.

---

## 🏗️ Arquitetura

O projeto utiliza uma arquitetura dividida em duas camadas principais:

- **Front-end (`public/`):** responsável pela renderização dos cartuchos, skeleton loading, busca/filtros/ordenação, modal de trailer, roleta aleatória, gerenciamento de status no `localStorage` e comunicação assíncrona com o back-end via Fetch API.
- **Back-end (`server.js`):** responsável por servir os arquivos estáticos, proteger a `RAWG_API_KEY` via `.env`, intermediar as requisições para a RAWG API e manter o cache em memória das capas.

---

## 🧠 Fluxo da Arquitetura

```mermaid
flowchart LR
    A[🎮 Usuário / Navegador] -->|Fetch API em Lotes| B[💻 Front-End]
    B <-->|Status dos Jogos| E[(🗂️ localStorage)]
    B -->|GET /api/capa?nome=...| C[⚙️ Servidor Express]
    C -->|Hit| D[(⚡ Cache em Memória - Map)]
    C -->|Miss| F[🌐 RAWG API]
    F -->|URL da Capa| D
    B -->|Clique em Ver trailer| G[📺 Modal YouTube Embed]
```

---

## 🔌 Endpoints da API REST

O servidor Express expõe a rota dedicada para busca protegida de capas:

| Método | Rota | Descrição | Parâmetro / Retorno |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/capa` | Consulta a RAWG API (com cache em memória) e retorna a URL da capa do jogo solicitado. | Query: `?nome=Minecraft` → `{ "imagem": "https://..." }` |

---

## 📸 Demonstração das Funcionalidades

### 1. Visual de Cartucho & Catálogo Dinâmico
Cada card traz a capa colada no topo, borda e título na cor temática do jogo, sinopse, avaliações gerais e dos jogadores, além das ações rápidas de status, trailer e site oficial.

<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/3c647bfa-652e-4eb4-b1b5-811423106673" />

### 2. Modal de Trailer & Fallback Elegante
Ao clicar em **🎬 Ver trailer**, o modal abre o vídeo oficial embutido do YouTube. Quando o jogo não possui trailer configurado, o próprio modal informa **"Trailer indisponível"**.

<img width="1439" height="522" alt="image" src="https://github.com/user-attachments/assets/583a043a-34e6-46e2-be60-13b43b2e673d" />

### 3. Busca em Tempo Real
A barra de pesquisa no topo filtra os cartuchos instantaneamente enquanto o usuário digita, aceitando tanto o **nome do jogo** quanto o **gênero**.

<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/c5912ad3-4ec5-4f15-96a6-6a739f573e7d" />

### 4. Filtros por Status & Persistência Local (`localStorage`)
Os chips de status (`Todos`, `Quero jogar`, `Jogando`, `Zerado`) permitem acompanhar o progresso na coleção, mantendo tudo salvo automaticamente no navegador mesmo após recarregar a página.

<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/107140aa-abaf-49fa-852b-8cdfa89f0453" />

### 5. Ordenação Dinâmica
O seletor de ordenação reorganiza o catálogo na hora por **Avaliação Geral**, **Avaliação dos Jogadores** ou **Ordem Alfabética (A–Z)**.

<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/0ab992c3-57a7-406f-b58c-92f0fa0ad10d" />

### 6. Botão "Me Surpreenda" (Roleta Aleatória)
Para quem está em dúvida do que jogar, o botão **Me surpreenda** sorteia um jogo visível na tela, rola a página até ele e aplica um destaque visual no cartucho sorteado.

<img width="1436" height="260" alt="image" src="https://github.com/user-attachments/assets/ec4b86af-01b1-4799-a39f-c382304518ea" />
<img width="1438" height="863" alt="image" src="https://github.com/user-attachments/assets/5597a6ec-244d-4d2b-8adf-761b6cec5bca" />

---

## 🚀 Como Executar o Projeto Localmente

Caso queira clonar o projeto e rodar o código diretamente na sua máquina, siga os passos abaixo:

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 18.x ou superior recomendada).
- [Git](https://git-scm.com) instalado na máquina.
- Uma chave gratuita da [RAWG API](https://rawg.io/apidocs).
- Um editor de código como o [VS Code](https://code.visualstudio.com/).

### ☕ Passo a Passo

1. **Clone este repositório:**
   ```bash
   git clone https://github.com/AliceSilva2012/pixelhub.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd pixelhub
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto com a sua chave da RAWG API:
   ```env
   RAWG_API_KEY=cole_sua_chave_aqui
   PORT=2500
   ```

5. **Execute o servidor (Back-end):**
   ```bash
   npm start
   ```
   *(Caso encontre erro de certificado TLS local no seu ambiente de desenvolvimento, use `npm run dev`.)*

6. **Acesse no navegador:**
   ```text
   http://localhost:2500
   ```

---

### 🧪 Como Testar o Endpoint (`curl`)

Com o servidor rodando localmente na porta `2500`, você pode testar a rota de capas diretamente pelo terminal:

<details>
<summary><b>⚡️ Ver comando <code>curl</code> para testar a API</b></summary>

```bash
# Buscar a capa de um jogo na RAWG API via proxy Express
curl "http://localhost:2500/api/capa?nome=Minecraft"
```

</details>

---

## 🛠️ Tecnologias Utilizadas

- **Node.js & Express.js:** Servidor HTTP, rota proxy REST (`GET /api/capa`), CORS, middlewares (`express.static`), `dotenv` para proteção de chaves e módulo nativo `path`.
- **JavaScript (ES6+):**
  - Requisições assíncronas com `fetch`, `async/await` e `Promise.all` em lotes.
  - Cache em memória no servidor com estrutura `Map`.
  - Manipulação dinâmica do DOM, filtros combinados, ordenação e modal responsivo.
  - Persistência de status no cliente via **Web Storage API** (`localStorage`).
- **HTML5 & CSS3:** Cards em estilo cartucho com Flexbox, variáveis CSS (`--cor-jogo`), animação skeleton shimmer (`@keyframes`), modal em 16:9 e tema escuro.
- **APIs Externas:** RAWG API e YouTube Embed.
- **Git & GitHub:** Versionamento de código e organização do repositório.

---

## 🤝 Desenvolvimento & Mentoria com IA

Este projeto foi desenvolvido com o auxílio do **Google Gemini Pro**, atuando como tutor técnico e *pair programmer* durante a refatoração para Node.js/Express, integração com a RAWG API, ajuste do layout de cartuchos, skeleton loading e implementação do modal de trailers.

---

## 📁 Estrutura de Arquivos

```text
pixelhub/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .env              # Não vai para o GitHub (vai pro gitignore)
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

---

<div align="center">
  <p>Gostou? Deixa uma estrela no repositório! ⭐️</p>
</div>
