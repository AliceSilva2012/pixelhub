const games = [
    {
        nome: "Minecraft",
        genero: "Sandbox | Aventura | RPG | Criativo",
        sinopse: "Minecraft é um jogo eletrônico sandbox de sobrevivência de 2011 desenvolvido e publicado pela desenvolvedora sueca Mojang Studios!",
        avaliacao1: "10",
        avaliacao2: "5",
        site: "https://www.minecraft.net",
        cor: "green",
        trailer: "MmB9b5njVbA"
    },
    {
        nome: "Super Bear Adventure",
        genero: "Sandbox | Aventura | Ação | Exploração",
        sinopse: "Super Bear Adventure é um jogo de plataforma 3D inspirado em clássicos dos anos 90, onde você controla o urso Baaren para salvar um reino mágico de uma ameaça desconhecida.",
        avaliacao1: "8.5",
        avaliacao2: "4.6",
        site: "https://www.nintendo.com/pt-br/store/products/super-bear-adventure-switch/?srsltid=AfmBOoqCBMY7gM82VDzhHKXxKt1CsIVPs-5LYzpMKGJpLE0QMIHL_JAM",
        cor: "#964B00",
        trailer: "b_bWRKNTVlQ"
    },
    {
        nome: "Pokémon TCG Pocket",
        buscaApi: "Pokemon TCG Pocket",
        genero: "Competitivo | Criativo | Card game | Social",
        sinopse: "Pokémon TCG Pocket é um jogo mobile focado na coleta simplificada e batalhas rápidas de cartas Pokémon.",
        avaliacao1: "8",
        avaliacao2: "4",
        site: "https://tcgpocket.pokemon.com/en-us/",
        cor: "yellow",
        trailer: "W_s8I736G2k"
    },
    {
        nome: "Brawl Stars",
        genero: "Competitivo | MOBA | Multiplayer | Casual",
        sinopse: "Brawl Stars é um jogo de tiro multiplayer rápido (3x3 e Battle Royale) desenvolvido pela Supercell, lançado globalmente em 2018 para iOS e Android. Com estilo cartoon e visão superior, os jogadores escolhem Brawlers com habilidades únicas para disputar modos competitivos, focado em trabalho de equipe, estratégia e reflexos rápidos.",
        avaliacao1: "8",
        avaliacao2: "4.8",
        site: "https://store.supercell.com/pt/brawlstars",
        cor: "#FF0000",
        trailer: "CaryjOdYFa0"
    },
    {
        nome: "Pokémon UNITE",
        buscaApi: "Pokemon UNITE",
        genero: "Ação | MOBA | Casual | Competitivo",
        sinopse: "Pokémon UNITE é um jogo gratuito de arena de batalha multijogador online (MOBA) estilo 5v5, desenvolvido pela TiMi Studios e The Pokémon Company.",
        avaliacao1: "7.5",
        avaliacao2: "3.2",
        site: "https://unite.pokemon.com/en-us/",
        cor: "#A020F0",
        trailer: "wVFnPHyAyPg"
    },
    {
        nome: "PEAK",
        genero: "Sandbox | Ação | Aventura | Simulador",
        sinopse: "PEAK é um jogo cooperativo de escalada e sobrevivência que se tornou um sucesso viral no PC (Steam) em 2025, conhecido por testar a amizade e exigir coordenação precisa entre os jogadores.",
        avaliacao1: "8.6",
        avaliacao2: "4.2",
        site: "https://store.steampowered.com/app/3527290/PEAK/",
        cor: "#60a5fa",
        trailer: "D6io5XZWBHk"
    },
    {
        nome: "A webbing journey",
        genero: "Aventura | Sandbox | Puzzle | Casual",
        sinopse: "A Webbing Journey é um charmoso jogo de aventura e sandbox 3D desenvolvido pela Fire Totem Games, onde você controla uma aranha fofa com a missão de ajudar seus humanos favoritos com tarefas domésticas.",
        avaliacao1: "9.5",
        avaliacao2: "4.5",
        site: "https://store.steampowered.com/app/2073910/A_Webbing_Journey/",
        cor: "#FFA500",
        trailer: "Z1WCd0zh3FY"
    },
    {
        nome: "Human: Fall flat",
        genero: "Puzzle | Coperativo | Plataforma | Indie",
        sinopse: "Human: Fall Flat é um hilariante jogo de plataformas com física num mundo de paisagens de sonho flutuantes. Cada nível de sonho fornece um novo ambiente para navegar, desde mansões, castelos e aventuras astecas até montanhas cobertas de neve, paisagens noturnas sinistras e instalações industriais.",
        avaliacao1: "8.5",
        avaliacao2: "4",
        site: "https://store.steampowered.com/app/477160/Human_Fall_Flat/",
        cor: "green",
        trailer: "-Edk59BqSEU"
    },
    {
        nome: "Pac-Man",
        genero: "Ação | Arcade | Retrô | Casual",
        sinopse: "Pac-Man é um clássico jogo de labirinto de 1980 onde o jogador controla uma criatura amarela circular que deve comer todos os pontos (Pac-Dots) em um labirinto.",
        avaliacao1: "8.5",
        avaliacao2: "4.5",
        site: "https://www.pacman.com/en/",
        cor: "#ffff00",
        trailer: "-_QXL50nwnI4"
    },
    {
        nome: "Astro Bot",
        genero: "Plataforma 3D | Aventura | Ação | Casual",
        sinopse: "Astro Bot é um jogo eletrônico de plataforma de 2024 desenvolvido pela Team Asobi e publicado pela Sony Entertainment para o PlayStation 5.",
        avaliacao1: "9.5",
        avaliacao2: "5",
        site: "https://www.playstation.com/pt-br/games/astro-bot/",
        cor: "#0000FF",
        trailer: "wHMNQzLG_Jg"
    },
    {
        nome: "Pokémon GO",
        buscaApi: "Pokemon GO",
        genero: "Free to Play | Competitivo | Casual",
        sinopse: "Pokémon GO é um jogo de realidade aumentada (RA) para dispositivos móveis (iOS e Android), lançado em 2016 pela Niantic, Nintendo e The Pokémon Company.",
        avaliacao1: "7.8",
        avaliacao2: "3",
        site: "https://pokemongo.com/pt_br",
        cor: "#FFA500",
        trailer: "2sj2iQyBTQs"
    },
    {
        nome: "Nyan Cat: Lost In Space",
        genero: "Pixel Art | Plataforma 2D | Casual",
        sinopse: "Nyan Cat: Lost In Space é um jogo de plataforma arcade e corredor infindável (endless runner) onde você guia o famoso gato com corpo de Pop-Tart, deixando um rastro de arco-íris, pelo espaço sideral.",
        avaliacao1: "8.5",
        avaliacao2: "3.8",
        site: "https://store.steampowered.com/app/415420/Nyan_Cat_Lost_In_Space/",
        cor: "magenta",
        trailer: "5Uz0Jzxhwkw"
    },
    {
        nome: "Plants vs. Zombies",
        genero: "Estratégico | Casual | Shooter",
        sinopse: "Plants vs. Zombies (PvZ) é uma franquia de jogos de estratégia criada por George Fan, onde plantas geneticamente modificadas defendem um quintal contra zumbis liderados pelo Dr. Edgar Zumbão (Zomboss).",
        avaliacao1: "8.5",
        avaliacao2: "4",
        site: "https://www.ea.com/pt-br/games/plants-vs-zombies",
        cor: "green",
        trailer: "CHAbHz8iYHc"
    },
    {
        nome: "Hello Neighbor",
        genero: "Sandbox | Puzzle | Aventura",
        sinopse: "Hello Neighbor é um jogo de stealth horror (terror furtivo) e quebra-cabeça, onde o objetivo é invadir a casa do vizinho para descobrir segredos sombrios escondidos no porão.",
        avaliacao1: "9",
        avaliacao2: "3.5",
        site: "https://www.helloneighborgame.com/",
        cor: "brown",
        trailer: "uXq6_0wUxi0"
    },
    {
        nome: "Hello Neighbor 2",
        genero: "Terror furtivo | Aventura | Estratégico",
        sinopse: "Hello Neighbor 2 é um jogo de terror furtivo onde você controla Quentin, um jornalista investigativo na cidade de Raven Brooks.",
        avaliacao1: "7.2",
        avaliacao2: "3",
        site: "https://www.helloneighbor2.com/",
        cor: "#ff0000",
        trailer: "RvUEaHljElg"
    },
    {
        nome: "Zenless Zone Zero",
        genero: "RPG | Simulador | Ação | Gacha",
        sinopse: "Zenless Zone Zero (ZZZ) é um RPG de ação e fantasia urbana da HoYoverse, ambientado em um mundo pós-apocalíptico destruído por desastres sobrenaturais chamados Esferas Negras (Hollows)",
        avaliacao1: "8.5",
        avaliacao2: "4",
        site: "https://zenless.hoyoverse.com/m/en-us/main",
        cor: "#FFA500",
        trailer: "KGOynaQoofc"
    },
    {
        nome: "Fall Guys",
        genero: "Ação | Plataforma | Party Royale | Causal",
        sinopse: "Fall Guys é um jogo party royale gratuito, multiplataforma e multijogador, onde até 60 competidores enfrentam pistas de obstáculos caóticas inspiradas em gincanas.",
        avaliacao1: "8",
        avaliacao2: "4.5",
        site: "https://www.fallguys.com/?lang=pt-BR",
        cor: "#1F51FF",
        trailer: "Wj3dUvGLjNQ"
    },
    {
        nome: "Overcooked! 2",
        genero: "Simulação | Coperativo | Ação | Puzzle",
        sinopse: "Em Overcooked! 2, os jogadores retornam ao Reino da Cebola para salvar o mundo mais uma vez, agora enfrentando a ameaça dos Pães Zumbis (The Unbread).",
        avaliacao1: "9",
        avaliacao2: "4.6",
        site: "https://store.steampowered.com/app/728880/Overcooked_2/",
        cor: "#CCFF00",
        trailer: "lcVISRmANIo"
    },
    {
        nome: "Overcooked",
        genero: "Ação | Simulação | Indie | Coperativo",
        sinopse: "Overcooked é um jogo caótico de simulação de culinária cooperativa, onde o objetivo principal é preparar, cozinhar e servir pratos específicos antes que os clientes fiquem impacientes.",
        avaliacao1: "9",
        avaliacao2: "4",
        site: "https://www.nintendo.com/pt-br/store/products/overcooked-special-edition-switch/?srsltid=AfmBOopMX2L7hFhiio0nOKbn0kLkoRE1ReFeXYW04o-WkkYt7PdfJDuY",
        cor: "#7FFF00",
        trailer: "aMwwpIT6czo"
    },
    {
        nome: "Stardew Valley",
        genero: "Simulador | Sandbox | RPG | Exploração",
        sinopse: "Stardew Valley é um RPG de simulação de vida no campo onde você herda a fazenda decadente do seu avô. Armado com ferramentas velhas e poucas moedas, seu objetivo é transformar o terreno abandonado em um lar próspero, cultivando, criando animais, pescando e interagindo com os moradores da Vila Pelicanos.",
        avaliacao1: "10",
        avaliacao2: "4.8",
        site: "https://www.stardewvalley.net/",
        cor: "#0000ff",
        trailer: "8ac2-LRIAeU"
    },
    {
        nome: "Tomb of the Mask: Old Maze",
        genero: "Arcade | Puzzle | Casual | Estratégico",
        sinopse: "Tomb of the Mask é um jogo de arcade com labirintos verticais e uma variedade de inimigos e power-ups. No início do jogo, encontre uma máscara estranha que permitirá que você escale as paredes de forma fácil e rápida e embarque em uma aventura dinâmica de pixel!",
        avaliacao1: "8",
        avaliacao2: "3.5",
        site: "https://tombofthemask.org/",
        cor: "#9d00ff",
        trailer: "71w2vOWLuT4"
    },
    {
        nome: "PAC-MAN 256 Endless Maze",
        genero: "Arcade | Ação | Endless Runner | Casual",
        sinopse: "PAC-MAN 256 é um jogo de labirinto infinito onde você deve fugir da Falha (um enorme erro de código pixelado que consome a tela) enquanto come pastilhas e desvia de fantasmas.",
        avaliacao1: "8.5",
        avaliacao2: "4.2",
        site: "https://www.bandainamcoent.com/games/pacman-256",
        cor: "#FFFF00",
        trailer: "2iRiILPdVHk"
    },
    {
        nome: "Plants vs Zombies 2",
        buscaApi: "Plants vs. Zombies 2: It's About Time",
        genero: "Casual | MOBA | Puzzle | Sandbox",
        sinopse: "Plants vs. Zombies 2 é um jogo de estratégia em que você utiliza um exército de plantas com habilidades únicas para defender o seu cérebro de hordas de zumbis.",
        avaliacao1: "8",
        avaliacao2: "4.5",
        site: "https://pvzge.com/en/",
        cor: "green",
        trailer: "Vx5ESIHAfR4"
    },
    {
        nome: "Fluffy Fall",
        genero: "Casual | Arcade | Endless Runner 3D",
        sinopse: "Fluffy Fall é um jogo de corrida e desvio (runner infinito) onde você guia uma criatura adorável, macia e colorida por túneis e labirintos tridimensionais cheios de armadilhas mortais.",
        avaliacao1: "9.4",
        avaliacao2: "4.5",
        site: "https://fluffyfall.com/",
        cor: "#FF033E",
        trailer: "FjTGyEIorL0"
    },
    {
        nome: "Animal Crossing",
        buscaApi: "Animal Crossing: New Horizons",
        genero: "Simulador de vida | Casual | Sandbox",
        sinopse: "Animal Crossing é uma famosa franquia de jogos de simulação de vida da Nintendo. Você assume o papel de um humano que se muda para uma comunidade habitada por animais antropomórficos.",
        avaliacao1: "9",
        avaliacao2: "3.8",
        site: "https://animalcrossing.nintendo.com/",
        cor: "#FFD700",
        trailer: "LMhOTPe3Aqk"
    },
    {
        nome: "Super Mário Odyssey",
        buscaApi: "Super Mario Odyssey",
        genero: "Plataforma 3D | Aventura | Mundo aberto",
        sinopse: "Super Mario Odyssey é um jogo de plataforma 3D para Nintendo Switch onde Mario e seu novo aliado, Cappy, viajam pelo mundo a bordo da nave Odyssey. A missão da dupla é resgatar a Princesa Peach e Tiara, que foram sequestradas pelo vilão Bowser para realizar um casamento à força.",
        avaliacao1: "10",
        avaliacao2: "5",
        site: "https://supermario.nintendo.com/",
        cor: "#ff0000",
        trailer: "5kcdRBHM7kM"
    },
    {
        nome: "Super Mário Kart 8 Deluxe",
        buscaApi: "Mario Kart 8 Deluxe",
        genero: "Arcade | Competitivo | Casual | Sandbox",
        sinopse: "Mario Kart 8 Deluxe é a edição definitiva do clássico jogo de corrida da Nintendo, lançada para o Nintendo Switch. O título reúne o jogo base do Wii U, todos os conteúdos adicionais (DLCs) originais e novidades exclusivas, oferecendo mais de 96 pistas e dezenas de personagens jogáveis.",
        avaliacao1: "9",
        avaliacao2: "4",
        site: "https://mariokart8.nintendo.com/",
        cor: "#FF2C2C",
        trailer: "tKlRN2YpxRE"
    },
    {
        nome: "Horizon Zero Dawn",
        genero: "Exploração | Mundo aberto | Aventura",
        sinopse: "Horizon Zero Dawn é um jogo de ação e RPG em mundo aberto ambientado num futuro pós-apocalíptico onde a Terra é dominada por criaturas robóticas gigantes. A história segue Aloy, uma caçadora exilada que busca descobrir a verdade sobre seu passado, suas origens e o mistério que causou a destruição da antiga civilização humana.",
        avaliacao1: "9.5",
        avaliacao2: "4.5",
        site: "https://www.playstation.com/pt-br/horizon/",
        cor: "#a9a9a9",
        trailer: "rgDYyxOKBgg"
    },
    {
        nome: "MouseBot: Escape from CatLab",
        genero: "Ação | Plataforma 3D | Arcade | Casual",
        sinopse: "MouseBot: Escape from CatLab é um jogo de plataforma e corrida estilo arcade desenvolvido pela Vector Unit. Você controla um simpático ratinho robótico que tenta escapar de um laboratório cheio de armadilhas criadas por gatos cientistas, testando seus reflexos enquanto coleta queijos.",
        avaliacao1: "7.5",
        avaliacao2: "3.6",
        site: "https://store.steampowered.com/app/1652710/MouseBot_Escape_from_CatLab/",
        cor: "#FC4C02",
        trailer: "xtS6VWSdaLc"
    },
    {
        nome: "Minecraft: Story Mode",
        genero: "Aventura | Point-and-click | Interativo",
        sinopse: "Minecraft: Story Mode é um jogo de aventura interativa onde você controla Jesse, um personagem personalizável. Junto com seus amigos, Jesse embarca em uma jornada épica para encontrar a lendária Ordem da Pedra e impedir que uma monstruosidade conhecida como Witherstorm destrua o mundo.",
        avaliacao1: "7.5",
        avaliacao2: "4.5",
        site: "https://store.steampowered.com/dlc/376870/Minecraft_Story_Mode__A_Telltale_Games_Series/?l=portuguese",
        cor: "green",
        trailer: "HAnRtMEDrvU"
    },
    {
        nome: "Aventura no Hotel Transilvânia",
        buscaApi: "Hotel Transylvania Adventures",
        genero: "Comédia | Aventura | Fantasia | Sandbox",
        sinopse: "Hotel Transylvania Adventures é um jogo de plataformas que te transforma em Mavis, a protagonista do filme Hotel Transilvânia. Você poderá interagir com os personagens desta maravilhosa franquia de desenho animado. Assim como em qualquer jogo de plataformas que se preze, Hotel Transylvania Adventures permite que você se movimente horizontalmente pela tela, saltando por diversos tipos de obstáculos. Avance o mais rápido que puder e no menor tempo possível para coletar o máximo de recompensas.",
        avaliacao1: "6",
        avaliacao2: "2.5",
        site: "https://hotel-transylvania-adventures.br.uptodown.com/android",
        cor: "#0033FF",
        trailer: "X38I0j54Y8Y"
    },
    {
        nome: "Super Mário Maker",
        buscaApi: "Super Mario Maker",
        genero: "Puzzle-Solving | Speedrun | Sandbox",
        sinopse: "Lançado originalmente para Wii U e com versão para Nintendo 3DS, Super Mario Maker não possui uma história tradicional de resgate, mas sim um formato criativo sandbox. O jogo é uma ferramenta de criação e plataforma que permite aos jogadores desenharem, editarem e compartilharem suas próprias fases.",
        avaliacao1: "9",
        avaliacao2: "4.5",
        site: "https://www.nintendo.com/pt-pt/Jogos/Jogos-para-a-Wii-U/Super-Mario-Maker-892704.html?srsltid=AfmBOoo4RLV7PU-4VTBzlV7Mb-POma2a9kvwEPIdbRbu8sRnsJ_FqL1U",
        cor: "#FFD700",
        trailer: "NLS458ekSEI"
    },
    {
        nome: "Super Mário Maker 2",
        buscaApi: "Super Mario Maker 2",
        genero: "Sandbox | Exploração | Puzzle | Speedrun",
        sinopse: "Lançado originalmente para Wii U e com versão para Nintendo 3DS, Super Mario Maker não possui uma história tradicional de resgate, mas sim um formato criativo sandbox. O jogo é uma ferramenta de criação e plataforma que permite aos jogadores desenharem, editarem e compartilharem suas próprias fases.",
        avaliacao1: "8.5",
        avaliacao2: "4.5",
        site: "https://www.nintendo.com/pt-pt/Jogos/Jogos-para-a-Wii-U/Super-Mario-Maker-892704.html?srsltid=AfmBOoo4RLV7PU-4VTBzlV7Mb-POma2a9kvwEPIdbRbu8sRnsJ_FqL1U",
        cor: "#FFAA1D",
        trailer: "AjJWzJC8Kfk"
    },
    {
        nome: "Dragon Ball advanced adventure",
        genero: "Plataforma 2D | Battle mode | Aventura",
        sinopse: "A trama adapta fielmente o início da jornada do jovem Goku, desde quando ele conhece a Bulma até a sua épica batalha contra o Rei Piccolo, englobando toda a busca pelas Esferas do Dragão e os torneios de artes marciais.",
        avaliacao1: "9",
        avaliacao2: "4.2",
        site: "https://www.romsgames.net/gameboy-advance-rom-dragon-ball-advanced-adventure/",
        cor: "#FF0000"
    },
    {
        nome: "Marvel's Spider-Man 2",
        buscaApi: "Marvel's Spider-Man 2",
        genero: "Aventura | Ação | Sandbox | Mundo aberto",
        sinopse: "Marvel's Spider-Man 2 acompanha Peter Parker e Miles Morales enquanto tentam conciliar suas vidas pessoais com o dever de proteger Nova York. A situação foge do controle com a chegada de Kraven, o Caçador, e do monstruoso simbionte Venom, forçando os heróis a enfrentarem o teste definitivo de força.",
        avaliacao1: "9",
        avaliacao2: "4.8",
        site: "https://www.playstation.com/pt-br/games/marvels-spider-man-2/",
        cor: "#950606",
        trailer: "qIQ3xNqkVC4"
    },
    {
        nome: "Astro's Playroom",
        genero: "Plataforma 3D | Sandbox | Exploração",
        sinopse: "Astro's Playroom é um jogo de plataforma 3D que já vem pré-instalado no PlayStation 5. A história leva o jogador a uma jornada mágica pelo interior do console, onde o simpático robô Astro explora os componentes do sistema, descobre relíquias icônicas de gerações passadas e experimenta os recursos inovadores do controle DualSense.",
        avaliacao1: "8.3",
        avaliacao2: "5",
        site: "https://www.playstation.com/pt-br/games/astros-playroom/",
        cor: "#0511c2",
        trailer: "lu5VXrEqgco"
    },
    {
        nome: "Pokémon Emerald version",
        buscaApi: "Pokemon Emerald",
        genero: "Sandbox | RPG | Estratégico | Competitivo",
        sinopse: "Em Pokémon Emerald Version (GBA), você controla um jovem treinador que viaja pela região de Hoenn. O objetivo principal é completar sua Pokédex, conquistar 8 Insígnias de Ginásio e derrotar a Elite Quatro para se tornar o Campeão da Liga Pokémon.",
        avaliacao1: "9",
        avaliacao2: "4",
        site: "https://www.nintendo.com/pt-pt/Jogos/Game-Boy-Advance/Pokemon-Emerald-Version-267112.html?srsltid=AfmBOoo3DQIdBMg7GTEpbKUp4vz7wOYlkbL1W-EN1aX_m55-unbBR3fz",
        cor: "#008000"
    },
    {
        nome: "Minions Rush: Jogo de corrida",
        buscaApi: "Despicable Me: Minion Rush",
        genero: "Endless runner | Aventura | Plataforma 3D",
        sinopse: "Minion Rush é um jogo de corrida sem fim em que você corre por locais interessantes, desvia de armadilhas, luta contra vilões e coleta muitas bananas.",
        avaliacao1: "6.4",
        avaliacao2: "3.6",
        site: "https://minionrush.com/",
        cor: "#0000ff",
        trailer: "E4HclOqb4D4"
    },
    {
        nome: "Temple Run",
        genero: "Endless runner | Arcade | Aventura",
        sinopse: "Em Temple Run, você assume o papel de um explorador que rouba um ídolo amaldiçoado de um templo antigo. O objetivo é correr infinitamente por caminhos perigosos, desviando de precipícios e obstáculos, enquanto foge desesperadamente de macacos demoníacos (ou criaturas monstruosas) que estão em seu encalço.",
        avaliacao1: "8",
        avaliacao2: "3.5",
        site: "https://temple-run.com/",
        cor: "#ffff00",
        trailer: "pKojTHH-xwM&t=54s"
    },
    {
        nome: "Mário Kart 64",
        buscaApi: "Mario Kart 64",
        genero: "Corrida arcade | Sandbox | Party",
        sinopse: "Mario Kart 64 é um jogo de corrida lançado em 1996 para o Nintendo 64. Oito personagens clássicos do universo Mario competem em 16 pistas tridimensionais, utilizando habilidades de direção e caixas de itens com armas e vantagens para vencer os torneios.",
        avaliacao1: "8.6",
        avaliacao2: "4.2",
        site: "https://www.nintendo.com/pt-pt/Jogos/Nintendo-64/Mario-Kart-64-269741.html",
        cor: "#ff0000",
        trailer: "YMXtvliz7sg"
    },
    {
        nome: "Super Mário 64",
        buscaApi: "Super Mario 64",
        genero: "Plataforma 3D | Sandbox | Exploração",
        sinopse: "Em Super Mario 64, o encanador vai ao castelo após receber um convite da Princesa Peach. Ao chegar, ele descobre que Bowser invadiu o local, a sequestrou e roubou as Estrelas de Poder. Mario deve explorar mundos através de quadros mágicos para recuperar as estrelas.",
        avaliacao1: "9.5",
        avaliacao2: "4.5",
        site: "https://www.nintendo.com/pt-pt/Jogos/Nintendo-64/Super-Mario-64-269745.html?srsltid=AfmBOor5TORQ8vtBLwvG7q8WFWABi8MLvMUVvKOR8aTcTX6RfcdHdtEz",
        cor: "#cc0000",
        trailer: "JzxuLEdc4Qk"
    }
];

const containerJogos = document.getElementById("cardGames");
const ordemStatus = ["", "quero", "jogando", "zerado"];
const rotulosStatus = {
    "": "➕ Adicionar status",
    quero: "📌 Quero jogar",
    jogando: "🎮 Jogando",
    zerado: "✅ Zerado"
};

let statusFiltroAtual = "todos";
let statusJogos = JSON.parse(localStorage.getItem("pixelhub_status")) || {};

function salvarStatus() {
    localStorage.setItem("pixelhub_status", JSON.stringify(statusJogos));
}

function alternarStatus(nomeJogo) {
    const atual = statusJogos[nomeJogo] || "";
    const proximoIndice = (ordemStatus.indexOf(atual) + 1) % ordemStatus.length;
    const proximo = ordemStatus[proximoIndice];

    if (proximo === "") {
        delete statusJogos[nomeJogo];
    } else {
        statusJogos[nomeJogo] = proximo;
    }

    salvarStatus();
    aplicarFiltros();
}

function mudarFiltroStatus(status, botao) {
    statusFiltroAtual = status;
    document.querySelectorAll(".chip").forEach(chip => chip.classList.remove("ativo"));
    botao.classList.add("ativo");
    aplicarFiltros();
}

function renderizarJogos(lista) {
    if (lista.length === 0) {
        containerJogos.innerHTML = `<p class="sem-resultados">Nenhum jogo encontrado com esses filtros.</p>`;
        return;
    }

    containerJogos.innerHTML = lista.map(game => {
        const statusAtual = statusJogos[game.nome] || "";
        const nomeEscapado = game.nome.replace(/'/g, "\\'");

        return `
            <div class="block" data-nome="${game.nome}" style="--cor-jogo:${game.cor}">
                <div class="capa-wrapper ${game.imagem ? '' : 'carregando'}">
                    <img
                        src="${game.imagem || ''}"
                        data-capa="${game.buscaApi || game.nome}"
                        data-nome-jogo="${game.nome}"
                        alt="Capa de ${game.nome}"
                        onload="this.parentElement.classList.remove('carregando')"
                    >
                </div>
                <div class="card-corpo">
                    <h2>${game.nome}</h2>
                    <h3>${game.genero}</h3>
                    <p>${game.sinopse}</p>
                    <div class="notas">
                        <h4>🏆 Avaliações gerais: ${game.avaliacao1}/10</h4>
                        <h4>⭐ Avaliações de jogadores: ${game.avaliacao2}/5</h4>
                    </div>
                    <div class="acoes-card">
                        <button type="button" class="btn-trailer" onclick="abrirModalTrailer('${nomeEscapado}')">
                            🎬 Ver trailer
                        </button>
                        <button type="button" class="btn-status ${statusAtual}" onclick="alternarStatus('${nomeEscapado}')">
                            ${rotulosStatus[statusAtual]}
                        </button>
                        <a href="${game.site}" target="_blank" rel="noopener noreferrer">
                            <button type="button" class="btn-site">Ver site oficial</button>
                        </a>
                    </div>
                </div>
            </div>
        `;

    }).join("");
}

function aplicarFiltros() {
    const busca = document.getElementById("pesquisa").value.toLowerCase().trim();
    const ordenacao = document.getElementById("ordenacao").value;

    let filtrados = games.filter(game => {
        const bateBusca =
            game.nome.toLowerCase().includes(busca) ||
            game.genero.toLowerCase().includes(busca);

        const statusDoJogo = statusJogos[game.nome] || "";
        const bateStatus = statusFiltroAtual === "todos" || statusDoJogo === statusFiltroAtual;

        return bateBusca && bateStatus;
    });

    if (ordenacao === "geral") {
        filtrados.sort((a, b) => Number(b.avaliacao1) - Number(a.avaliacao1));
    } else if (ordenacao === "jogadores") {
        filtrados.sort((a, b) => Number(b.avaliacao2) - Number(a.avaliacao2));
    } else if (ordenacao === "az") {
        filtrados.sort((a, b) => a.nome.localeCompare(b.nome));
    }

    renderizarJogos(filtrados);
    carregarCapas();
}

async function carregarCapas() {
    const imgs = [...document.querySelectorAll("img[data-capa]")];
    const tamanhoLote = 4;

    for (let i = 0; i < imgs.length; i += tamanhoLote) {
        const lote = imgs.slice(i, i + tamanhoLote);

        await Promise.all(lote.map(async (img) => {
            const nomeJogo = img.getAttribute("data-nome-jogo");
            const termoBusca = img.getAttribute("data-capa");
            const jogo = games.find(g => g.nome === nomeJogo);

            if (jogo && jogo.imagem) {
                img.src = jogo.imagem;
                img.parentElement.classList.remove("carregando");
                return;
            }

            try {
                const resp = await fetch(`/api/capa?nome=${encodeURIComponent(termoBusca)}`);
                const dados = await resp.json();

                if (dados.imagem) {
                    if (jogo) jogo.imagem = dados.imagem;
                    img.src = dados.imagem;
                } else {
                    img.parentElement.classList.remove("carregando");
                }
            } catch (erro) {
                img.parentElement.classList.remove("carregando");
                console.error(`Erro ao carregar capa de ${nomeJogo}:`, erro);
            }
        }));
    }
}

function sortearJogo() {
    const cards = document.querySelectorAll(".block[data-nome]");
    if (cards.length === 0) return;

    cards.forEach(card => card.classList.remove("destaque-roleta"));

    const sorteado = cards[Math.floor(Math.random() * cards.length)];
    sorteado.scrollIntoView({ behavior: "smooth", block: "center" });
    sorteado.classList.add("destaque-roleta");

    setTimeout(() => {
        sorteado.classList.remove("destaque-roleta");
    }, 3000);
}

aplicarFiltros();

function abrirModalTrailer(nomeJogo) {
    const jogo = games.find(g => g.nome === nomeJogo);
    if (!jogo) return;

    const modal = document.getElementById("modalTrailer");
    const titulo = document.getElementById("modalTitulo");
    const midia = document.getElementById("modalMidia");

    titulo.innerText = jogo.nome;

    if (jogo.trailer) {
        midia.innerHTML = `
            <div class="video-wrapper">
                <iframe
                    src="https://www.youtube.com/embed/${jogo.trailer}?autoplay=1"
                    title="Trailer de ${jogo.nome}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                ></iframe>
            </div>
        `;
    } else {
        midia.innerHTML = `
            <div class="trailer-indisponivel">
                🎬 Trailer indisponível para <strong>${jogo.nome}</strong>.
            </div>
        `;
    }

    modal.classList.add("aberto");
}

function fecharModalTrailer() {
    const modal = document.getElementById("modalTrailer");
    const midia = document.getElementById("modalMidia");

    modal.classList.remove("aberto");
    midia.innerHTML = "";
}

function fecharModalFora(event) {
    if (event.target.id === "modalTrailer") {
        fecharModalTrailer();
    }
}