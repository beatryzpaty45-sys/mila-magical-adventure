const Levels = {
    data: [
        // 1 — PRIMAVERA
        {
            name: "Primavera Encantada",
            season: "Primavera",
            description: "Um jardim mágico cheio de flores e surpresas!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#bdeaff", accent: "#fce1f0", mountain: "#a9dba8", ground: "#83c98c" },
            platforms: [
                { x: 0, y: 510, width: 650, height: 90 },
                { x: 720, y: 510, width: 500, height: 90 },
                { x: 1300, y: 510, width: 500, height: 90 },
                { x: 1880, y: 510, width: 520, height: 90 },
                { x: 250, y: 410, width: 150, height: 22 },
                { x: 500, y: 340, width: 150, height: 22 },
                { x: 850, y: 420, width: 160, height: 22 },
                { x: 1100, y: 340, width: 150, height: 22 },
                { x: 1450, y: 410, width: 160, height: 22 },
                { x: 1700, y: 330, width: 150, height: 22 },
                { x: 2000, y: 410, width: 150, height: 22 }
            ],
            collectibles: [
                { type: "candy", x: 280, y: 370 },
                { type: "star", x: 530, y: 300 },
                { type: "gift", x: 900, y: 380 },
                { type: "bell", x: 1140, y: 300 },
                { type: "candy", x: 1500, y: 370 },
                { type: "star", x: 1740, y: 290 },
                { type: "gift", x: 2050, y: 370 }
            ],
            enemies: [
                { type: "snowman", x: 430, y: 465 },
                { type: "penguin", x: 1000, y: 465 },
                { type: "snowman", x: 1550, y: 465 }
            ]
        },

        // 2 — VERÃO
        {
            name: "Verão dos Sonhos",
            season: "Verão",
            description: "Uma aventura ensolarada junto ao mar!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#83d9ff", accent: "#fff0b5", mountain: "#70c9b0", ground: "#e9c47d" },
            platforms: [
                { x: 0, y: 510, width: 600, height: 90 },
                { x: 680, y: 510, width: 540, height: 90 },
                { x: 1300, y: 510, width: 500, height: 90 },
                { x: 1880, y: 510, width: 520, height: 90 },
                { x: 230, y: 410, width: 150, height: 22 },
                { x: 480, y: 340, width: 150, height: 22 },
                { x: 800, y: 410, width: 160, height: 22 },
                { x: 1080, y: 330, width: 160, height: 22 },
                { x: 1450, y: 410, width: 150, height: 22 },
                { x: 1690, y: 340, width: 160, height: 22 },
                { x: 2050, y: 410, width: 150, height: 22 }
            ],
            collectibles: [
                { type: "star", x: 270, y: 370 },
                { type: "gift", x: 520, y: 300 },
                { type: "bell", x: 850, y: 370 },
                { type: "star", x: 1130, y: 290 },
                { type: "gift", x: 1500, y: 370 },
                { type: "bell", x: 1740, y: 300 },
                { type: "star", x: 2100, y: 370 }
            ],
            enemies: [
                { type: "penguin", x: 400, y: 465 },
                { type: "snowman", x: 950, y: 465 },
                { type: "penguin", x: 1600, y: 465 }
            ]
        },

        // 3 — OUTONO
        {
            name: "Outono Mágico",
            season: "Outono",
            description: "Folhas douradas, bosques e mistérios!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#ffd4a6", accent: "#f8b5a4", mountain: "#bd8b69", ground: "#b77b4e" },
            platforms: [
                { x: 0, y: 510, width: 620, height: 90 },
                { x: 700, y: 510, width: 520, height: 90 },
                { x: 1300, y: 510, width: 500, height: 90 },
                { x: 1880, y: 510, width: 520, height: 90 },
                { x: 250, y: 410, width: 150, height: 22 },
                { x: 500, y: 330, width: 150, height: 22 },
                { x: 850, y: 410, width: 150, height: 22 },
                { x: 1100, y: 330, width: 150, height: 22 },
                { x: 1450, y: 410, width: 150, height: 22 },
                { x: 1700, y: 330, width: 150, height: 22 },
                { x: 2050, y: 410, width: 150, height: 22 }
            ],
            collectibles: [
                { type: "candy", x: 290, y: 370 },
                { type: "star", x: 540, y: 290 },
                { type: "bell", x: 900, y: 370 },
                { type: "gift", x: 1140, y: 290 },
                { type: "star", x: 1500, y: 370 },
                { type: "bell", x: 1740, y: 290 },
                { type: "gift", x: 2100, y: 370 }
            ],
            enemies: [
                { type: "snowman", x: 450, y: 465 },
                { type: "penguin", x: 1000, y: 465 },
                { type: "snowman", x: 1600, y: 465 }
            ]
        },

        // 4 — INVERNO
        {
            name: "Inverno de Natal",
            season: "Inverno",
            description: "Uma aventura de Natal cheia de magia!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#b7dafa", accent: "#edf5ff", mountain: "#8eafd1", ground: "#dcecff" },
            platforms: [
                { x: 0, y: 510, width: 650, height: 90 },
                { x: 730, y: 510, width: 490, height: 90 },
                { x: 1300, y: 510, width: 500, height: 90 },
                { x: 1880, y: 510, width: 520, height: 90 },
                { x: 250, y: 410, width: 150, height: 22 },
                { x: 500, y: 330, width: 150, height: 22 },
                { x: 850, y: 410, width: 150, height: 22 },
                { x: 1100, y: 330, width: 150, height: 22 },
                { x: 1450, y: 410, width: 150, height: 22 },
                { x: 1700, y: 330, width: 150, height: 22 },
                { x: 2050, y: 410, width: 150, height: 22 }
            ],
            collectibles: [
                { type: "gift", x: 290, y: 370 },
                { type: "star", x: 540, y: 290 },
                { type: "bell", x: 900, y: 370 },
                { type: "gift", x: 1140, y: 290 },
                { type: "star", x: 1500, y: 370 },
                { type: "bell", x: 1740, y: 290 },
                { type: "gift", x: 2100, y: 370 }
            ],
            enemies: [
                { type: "penguin", x: 450, y: 465 },
                { type: "snowman", x: 1000, y: 465 },
                { type: "penguin", x: 1600, y: 465 }
            ]
        },

        // 5 — MUNDO SECRETO
        {
            name: "Pink Neon World",
            season: "Secreto",
            description: "Um mundo rosa secreto cheio de surpresas!",
            secret: true,
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#321044", accent: "#a52b8c", mountain: "#7e3b9e", ground: "#d34db5" },
            platforms: [
                { x: 0, y: 510, width: 650, height: 90 },
                { x: 730, y: 510, width: 490, height: 90 },
                { x: 1300, y: 510, width: 500, height: 90 },
                { x: 1880, y: 510, width: 520, height: 90 },
                { x: 250, y: 410, width: 150, height: 22 },
                { x: 500, y: 330, width: 150, height: 22 },
                { x: 850, y: 410, width: 150, height: 22 },
                { x: 1100, y: 330, width: 150, height: 22 },
                { x: 1450, y: 410, width: 150, height: 22 },
                { x: 1700, y: 330, width: 150, height: 22 },
                { x: 2050, y: 410, width: 150, height: 22 }
            ],
            collectibles: [
                { type: "star", x: 290, y: 370 },
                { type: "gift", x: 540, y: 290 },
                { type: "bell", x: 900, y: 370 },
                { type: "star", x: 1140, y: 290 },
                { type: "gift", x: 1500, y: 370 },
                { type: "bell", x: 1740, y: 290 },
                { type: "star", x: 2100, y: 370 }
            ],
            enemies: [
                { type: "penguin", x: 450, y: 465 },
                { type: "snowman", x: 1000, y: 465 },
                { type: "penguin", x: 1600, y: 465 }
            ]
        },

        // 6 — FLORESTA DOS CRISTAIS
        {
            name: "Floresta dos Cristais",
            season: "Cristal",
            description: "Salta entre plataformas brilhantes e enfrenta novos desafios!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#b9e8f5", accent: "#e8d9ff", mountain: "#91b8d5", ground: "#75b6c4" },
            platforms: [
                { x: 0, y: 510, width: 650, height: 90 },
                { x: 720, y: 510, width: 500, height: 90 },
                { x: 1290, y: 510, width: 500, height: 90 },
                { x: 1860, y: 510, width: 540, height: 90 },
                { x: 180, y: 420, width: 130, height: 22 },
                { x: 390, y: 340, width: 130, height: 22 },
                { x: 680, y: 420, width: 130, height: 22 },
                { x: 900, y: 330, width: 130, height: 22 },
                { x: 1220, y: 420, width: 130, height: 22 },
                { x: 1450, y: 330, width: 130, height: 22 },
                { x: 1790, y: 410, width: 130, height: 22 },
                { x: 2040, y: 320, width: 150, height: 22 }
            ],
            collectibles: [
                { type: "star", x: 220, y: 380 },
                { type: "gift", x: 430, y: 300 },
                { type: "bell", x: 720, y: 380 },
                { type: "candy", x: 940, y: 290 },
                { type: "star", x: 1260, y: 380 },
                { type: "gift", x: 1490, y: 290 },
                { type: "bell", x: 1830, y: 370 },
                { type: "star", x: 2090, y: 280 }
            ],
            enemies: [
                { type: "penguin", x: 450, y: 465 },
                { type: "snowman", x: 780, y: 465 },
                { type: "penguin", x: 1450, y: 465 },
                { type: "snowman", x: 1900, y: 465 }
            ]
        },

        // 7 — MONTANHAS DE ALGODÃO
        {
            name: "Montanhas de Algodão",
            season: "Fantasia",
            description: "Uma subida desafiante por montanhas fofinhas!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#d7d4ff", accent: "#fff0fa", mountain: "#aaa1d8", ground: "#b7a4d8" },
            platforms: [
                { x: 0, y: 510, width: 600, height: 90 },
                { x: 680, y: 510, width: 480, height: 90 },
                { x: 1240, y: 510, width: 480, height: 90 },
                { x: 1800, y: 510, width: 600, height: 90 },
                { x: 150, y: 420, width: 120, height: 22 },
                { x: 350, y: 340, width: 120, height: 22 },
                { x: 610, y: 420, width: 120, height: 22 },
                { x: 820, y: 330, width: 120, height: 22 },
                { x: 1140, y: 420, width: 120, height: 22 },
                { x: 1350, y: 330, width: 120, height: 22 },
                { x: 1680, y: 420, width: 120, height: 22 },
                { x: 1880, y: 330, width: 120, height: 22 },
                { x: 2110, y: 400, width: 150, height: 22 }
            ],
            collectibles: [
                { type: "candy", x: 190, y: 380 },
                { type: "star", x: 390, y: 300 },
                { type: "gift", x: 650, y: 380 },
                { type: "bell", x: 860, y: 290 },
                { type: "star", x: 1180, y: 380 },
                { type: "gift", x: 1390, y: 290 },
                { type: "bell", x: 1720, y: 380 },
                { type: "star", x: 1920, y: 290 },
                { type: "gift", x: 2160, y: 360 }
            ],
            enemies: [
                { type: "snowman", x: 390, y: 465 },
                { type: "penguin", x: 700, y: 465 },
                { type: "snowman", x: 1250, y: 465 },
                { type: "penguin", x: 1750, y: 465 },
                { type: "snowman", x: 2050, y: 465 }
            ]
        },

        // 8 — VALE DAS CEREJEIRAS
        {
            name: "Vale das Cerejeiras",
            season: "Primavera",
            description: "Um caminho florido onde cada salto conta!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#ffd9e9", accent: "#fff2f7", mountain: "#d9a8c4", ground: "#91c68d" },
            platforms: [
                { x: 0, y: 510, width: 550, height: 90 },
                { x: 640, y: 510, width: 470, height: 90 },
                { x: 1190, y: 510, width: 470, height: 90 },
                { x: 1740, y: 510, width: 660, height: 90 },
                { x: 200, y: 410, width: 120, height: 22 },
                { x: 420, y: 320, width: 120, height: 22 },
                { x: 700, y: 400, width: 120, height: 22 },
                { x: 900, y: 310, width: 120, height: 22 },
                { x: 1220, y: 400, width: 120, height: 22 },
                { x: 1430, y: 310, width: 120, height: 22 },
                { x: 1750, y: 410, width: 120, height: 22 },
                { x: 1970, y: 320, width: 120, height: 22 },
                { x: 2180, y: 400, width: 130, height: 22 }
            ],
            collectibles: [
                { type: "star", x: 240, y: 370 },
                { type: "bell", x: 460, y: 280 },
                { type: "gift", x: 740, y: 360 },
                { type: "star", x: 940, y: 270 },
                { type: "candy", x: 1260, y: 360 },
                { type: "bell", x: 1470, y: 270 },
                { type: "gift", x: 1790, y: 370 },
                { type: "star", x: 2010, y: 280 },
                { type: "bell", x: 2220, y: 360 }
            ],
            enemies: [
                { type: "penguin", x: 430, y: 465 },
                { type: "snowman", x: 760, y: 465 },
                { type: "penguin", x: 1300, y: 465 },
                { type: "snowman", x: 1800, y: 465 },
                { type: "penguin", x: 2150, y: 465 }
            ]
        },

        // 9 — PRAIA DAS PÉROLAS
        {
            name: "Praia das Pérolas",
            season: "Verão",
            description: "Cuidado com os obstáculos neste paraíso tropical!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#7bdcff", accent: "#fff0c2", mountain: "#69c5b8", ground: "#e9c47d" },
            platforms: [
                { x: 0, y: 510, width: 520, height: 90 },
                { x: 600, y: 510, width: 470, height: 90 },
                { x: 1150, y: 510, width: 470, height: 90 },
                { x: 1700, y: 510, width: 700, height: 90 },
                { x: 160, y: 410, width: 120, height: 22 },
                { x: 370, y: 320, width: 120, height: 22 },
                { x: 620, y: 410, width: 120, height: 22 },
                { x: 830, y: 320, width: 120, height: 22 },
                { x: 1150, y: 410, width: 120, height: 22 },
                { x: 1360, y: 320, width: 120, height: 22 },
                { x: 1660, y: 410, width: 120, height: 22 },
                { x: 1870, y: 320, width: 120, height: 22 },
                { x: 2100, y: 410, width: 130, height: 22 }
            ],
            collectibles: [
                { type: "gift", x: 200, y: 370 },
                { type: "star", x: 410, y: 280 },
                { type: "bell", x: 660, y: 370 },
                { type: "candy", x: 870, y: 280 },
                { type: "star", x: 1190, y: 370 },
                { type: "gift", x: 1400, y: 280 },
                { type: "bell", x: 1700, y: 370 },
                { type: "star", x: 1910, y: 280 },
                { type: "gift", x: 2140, y: 370 }
            ],
            enemies: [
                { type: "penguin", x: 390, y: 465 },
                { type: "snowman", x: 700, y: 465 },
                { type: "penguin", x: 1230, y: 465 },
                { type: "snowman", x: 1740, y: 465 },
                { type: "penguin", x: 2050, y: 465 }
            ]
        },

        // 10 — BOSQUE DAS SOMBRAS
        {
            name: "Bosque das Sombras",
            season: "Mistério",
            description: "Um bosque misterioso com caminhos cada vez mais difíceis!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#59617d", accent: "#c5a6d9", mountain: "#65658e", ground: "#596d62" },
            platforms: [
                { x: 0, y: 510, width: 500, height: 90 },
                { x: 580, y: 510, width: 460, height: 90 },
                { x: 1120, y: 510, width: 460, height: 90 },
                { x: 1660, y: 510, width: 740, height: 90 },
                { x: 130, y: 410, width: 110, height: 22 },
                { x: 330, y: 320, width: 110, height: 22 },
                { x: 620, y: 410, width: 110, height: 22 },
                { x: 820, y: 310, width: 110, height: 22 },
                { x: 1160, y: 410, width: 110, height: 22 },
                { x: 1360, y: 310, width: 110, height: 22 },
                { x: 1700, y: 410, width: 110, height: 22 },
                { x: 1900, y: 310, width: 110, height: 22 },
                { x: 2110, y: 400, width: 130, height: 22 },
                { x: 2260, y: 310, width: 120, height: 22 }
            ],
            collectibles: [
                { type: "star", x: 160, y: 370 },
                { type: "gift", x: 360, y: 280 },
                { type: "bell", x: 650, y: 370 },
                { type: "star", x: 850, y: 270 },
                { type: "candy", x: 1190, y: 370 },
                { type: "gift", x: 1390, y: 270 },
                { type: "bell", x: 1730, y: 370 },
                { type: "star", x: 1930, y: 270 },
                { type: "gift", x: 2140, y: 360 },
                { type: "bell", x: 2300, y: 270 }
            ],
            enemies: [
                { type: "snowman", x: 400, y: 465 },
                { type: "penguin", x: 700, y: 465 },
                { type: "snowman", x: 1250, y: 465 },
                { type: "penguin", x: 1750, y: 465 },
                { type: "snowman", x: 1950, y: 465 },
                { type: "penguin", x: 2200, y: 465 }
            ]
        },

        // 11 — CASTELO DE DOCES
        {
            name: "Castelo de Doces",
            season: "Fantasia",
            description: "Salta pelas torres e conquista o castelo!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#f6d5f2", accent: "#fff0d9", mountain: "#c58bc5", ground: "#bd83b6" },
            platforms: [
                { x: 0, y: 510, width: 470, height: 90 },
                { x: 550, y: 510, width: 460, height: 90 },
                { x: 1090, y: 510, width: 460, height: 90 },
                { x: 1630, y: 510, width: 770, height: 90 },
                { x: 110, y: 410, width: 110, height: 22 },
                { x: 300, y: 320, width: 110, height: 22 },
                { x: 580, y: 410, width: 110, height: 22 },
                { x: 770, y: 310, width: 110, height: 22 },
                { x: 1120, y: 410, width: 110, height: 22 },
                { x: 1310, y: 310, width: 110, height: 22 },
                { x: 1660, y: 410, width: 110, height: 22 },
                { x: 1850, y: 310, width: 110, height: 22 },
                { x: 2050, y: 400, width: 110, height: 22 },
                { x: 2220, y: 300, width: 130, height: 22 }
            ],
            collectibles: [
                { type: "candy", x: 140, y: 370 },
                { type: "star", x: 330, y: 280 },
                { type: "gift", x: 610, y: 370 },
                { type: "bell", x: 800, y: 270 },
                { type: "star", x: 1150, y: 370 },
                { type: "gift", x: 1340, y: 270 },
                { type: "bell", x: 1690, y: 370 },
                { type: "star", x: 1880, y: 270 },
                { type: "gift", x: 2080, y: 360 },
                { type: "bell", x: 2260, y: 260 }
            ],
            enemies: [
                { type: "penguin", x: 350, y: 465 },
                { type: "snowman", x: 650, y: 465 },
                { type: "penguin", x: 1190, y: 465 },
                { type: "snowman", x: 1700, y: 465 },
                { type: "penguin", x: 1930, y: 465 },
                { type: "snowman", x: 2200, y: 465 }
            ]
        },

        // 12 — DESERTO DAS ESTRELAS
        {
            name: "Deserto das Estrelas",
            season: "Aventura",
            description: "Um percurso quente cheio de saltos e perigos!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#ffc98f", accent: "#fff0bc", mountain: "#d99b76", ground: "#bd8754" },
            platforms: [
                { x: 0, y: 510, width: 490, height: 90 },
                { x: 570, y: 510, width: 460, height: 90 },
                { x: 1110, y: 510, width: 460, height: 90 },
                { x: 1650, y: 510, width: 750, height: 90 },
                { x: 120, y: 410, width: 100, height: 22 },
                { x: 310, y: 310, width: 100, height: 22 },
                { x: 600, y: 410, width: 100, height: 22 },
                { x: 790, y: 300, width: 100, height: 22 },
                { x: 1140, y: 410, width: 100, height: 22 },
                { x: 1330, y: 300, width: 100, height: 22 },
                { x: 1680, y: 410, width: 100, height: 22 },
                { x: 1870, y: 300, width: 100, height: 22 },
                { x: 2070, y: 400, width: 100, height: 22 },
                { x: 2250, y: 300, width: 120, height: 22 }
            ],
            collectibles: [
                { type: "star", x: 150, y: 370 },
                { type: "gift", x: 340, y: 270 },
                { type: "bell", x: 630, y: 370 },
                { type: "candy", x: 820, y: 260 },
                { type: "star", x: 1170, y: 370 },
                { type: "gift", x: 1360, y: 260 },
                { type: "bell", x: 1710, y: 370 },
                { type: "star", x: 1900, y: 260 },
                { type: "gift", x: 2100, y: 360 },
                { type: "bell", x: 2290, y: 260 }
            ],
            enemies: [
                { type: "snowman", x: 350, y: 465 },
                { type: "penguin", x: 650, y: 465 },
                { type: "snowman", x: 1190, y: 465 },
                { type: "penguin", x: 1720, y: 465 },
                { type: "snowman", x: 1960, y: 465 },
                { type: "penguin", x: 2220, y: 465 }
            ]
        },

        // 13 — REINO CONGELADO
        {
            name: "Reino Congelado",
            season: "Inverno",
            description: "Plataformas geladas e desafios para verdadeiras aventureiras!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#b5d7f5", accent: "#f4faff", mountain: "#91aeca", ground: "#b6d2e8" },
            platforms: [
                { x: 0, y: 510, width: 480, height: 90 },
                { x: 560, y: 510, width: 460, height: 90 },
                { x: 1100, y: 510, width: 460, height: 90 },
                { x: 1640, y: 510, width: 760, height: 90 },
                { x: 100, y: 410, width: 100, height: 22 },
                { x: 290, y: 300, width: 100, height: 22 },
                { x: 590, y: 410, width: 100, height: 22 },
                { x: 780, y: 300, width: 100, height: 22 },
                { x: 1130, y: 410, width: 100, height: 22 },
                { x: 1320, y: 300, width: 100, height: 22 },
                { x: 1670, y: 410, width: 100, height: 22 },
                { x: 1860, y: 300, width: 100, height: 22 },
                { x: 2060, y: 400, width: 100, height: 22 },
                { x: 2240, y: 290, width: 130, height: 22 }
            ],
            collectibles: [
                { type: "gift", x: 130, y: 370 },
                { type: "star", x: 320, y: 260 },
                { type: "bell", x: 620, y: 370 },
                { type: "candy", x: 810, y: 260 },
                { type: "star", x: 1160, y: 370 },
                { type: "gift", x: 1350, y: 260 },
                { type: "bell", x: 1700, y: 370 },
                { type: "star", x: 1890, y: 260 },
                { type: "gift", x: 2090, y: 360 },
                { type: "bell", x: 2280, y: 250 }
            ],
            enemies: [
                { type: "penguin", x: 350, y: 465 },
                { type: "snowman", x: 650, y: 465 },
                { type: "penguin", x: 1190, y: 465 },
                { type: "snowman", x: 1720, y: 465 },
                { type: "penguin", x: 1950, y: 465 },
                { type: "snowman", x: 2220, y: 465 }
            ]
        },

        // 14 — TORRE DAS ESTRELAS
        {
            name: "Torre das Estrelas",
            season: "Desafio",
            description: "Uma subida exigente até ao topo da torre!",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#443c75", accent: "#e3c9ff", mountain: "#7663a5", ground: "#62518a" },
            platforms: [
                { x: 0, y: 510, width: 460, height: 90 },
                { x: 540, y: 510, width: 460, height: 90 },
                { x: 1080, y: 510, width: 460, height: 90 },
                { x: 1620, y: 510, width: 780, height: 90 },
                { x: 100, y: 410, width: 100, height: 22 },
                { x: 280, y: 300, width: 100, height: 22 },
                { x: 570, y: 410, width: 100, height: 22 },
                { x: 750, y: 290, width: 100, height: 22 },
                { x: 1110, y: 410, width: 100, height: 22 },
                { x: 1290, y: 290, width: 100, height: 22 },
                { x: 1650, y: 410, width: 100, height: 22 },
                { x: 1830, y: 290, width: 100, height: 22 },
                { x: 2020, y: 390, width: 100, height: 22 },
                { x: 2200, y: 280, width: 120, height: 22 }
            ],
            collectibles: [
                { type: "star", x: 130, y: 370 },
                { type: "bell", x: 310, y: 260 },
                { type: "gift", x: 600, y: 370 },
                { type: "star", x: 780, y: 250 },
                { type: "bell", x: 1140, y: 370 },
                { type: "gift", x: 1320, y: 250 },
                { type: "star", x: 1680, y: 370 },
                { type: "bell", x: 1860, y: 250 },
                { type: "gift", x: 2050, y: 350 },
                { type: "star", x: 2230, y: 240 }
            ],
            enemies: [
                { type: "snowman", x: 350, y: 465 },
                { type: "penguin", x: 650, y: 465 },
                { type: "snowman", x: 1190, y: 465 },
                { type: "penguin", x: 1720, y: 465 },
                { type: "snowman", x: 1950, y: 465 },
                { type: "penguin", x: 2220, y: 465 }
            ]
        },

        // 15 — ÚLTIMO DESAFIO
        {
            name: "O Último Desafio",
            season: "Final",
            description: "O maior desafio de Mila. Consegues chegar ao fim?",
            worldWidth: 2400,
            worldHeight: 540,
            background: { sky: "#39244f", accent: "#ffb9e6", mountain: "#80528e", ground: "#a34f91" },
            platforms: [
                { x: 0, y: 510, width: 430, height: 90 },
                { x: 510, y: 510, width: 430, height: 90 },
                { x: 1020, y: 510, width: 430, height: 90 },
                { x: 1530, y: 510, width: 870, height: 90 },
                { x: 80, y: 410, width: 100, height: 22 },
                { x: 240, y: 300, width: 100, height: 22 },
                { x: 540, y: 410, width: 100, height: 22 },
                { x: 700, y: 280, width: 100, height: 22 },
                { x: 1050, y: 410, width: 100, height: 22 },
                { x: 1210, y: 280, width: 100, height: 22 },
                { x: 1560, y: 410, width: 100, height: 22 },
                { x: 1720, y: 280, width: 100, height: 22 },
                { x: 1890, y: 390, width: 100, height: 22 },
                { x: 2050, y: 270, width: 100, height: 22 },
                { x: 2230, y: 390, width: 130, height: 22 }
            ],
            collectibles: [
                { type: "star", x: 110, y: 370 },
                { type: "gift", x: 270, y: 260 },
                { type: "bell", x: 570, y: 370 },
                { type: "star", x: 730, y: 240 },
                { type: "gift", x: 1080, y: 370 },
                { type: "bell", x: 1240, y: 240 },
                { type: "star", x: 1590, y: 370 },
                { type: "gift", x: 1750, y: 240 },
                { type: "bell", x: 1920, y: 350 },
                { type: "star", x: 2080, y: 230 },
                { type: "gift", x: 2260, y: 350 }
            ],
            enemies: [
                { type: "snowman", x: 350, y: 465 },
                { type: "penguin", x: 650, y: 465 },
                { type: "snowman", x: 1190, y: 465 },
                { type: "penguin", x: 1640, y: 465 },
                { type: "snowman", x: 1850, y: 465 },
                { type: "penguin", x: 2100, y: 465 },
                { type: "snowman", x: 2300, y: 465 }
            ]
        },

        // 16 A 35 — NOVOS MUNDOS
        ...(() => {
            const worlds = [
                {
                    name: "Reino dos Unicórnios",
                    season: "Fantasia",
                    description: "Um reino encantado de arco-íris e magia!",
                    colors: ["#d9c8ff", "#ffe1f5", "#b69bdc", "#d9a9dc"],
                    enemies: ["cloud", "star", "cherry"]
                },
                {
                    name: "Jardim das Borboletas",
                    season: "Primavera",
                    description: "Um jardim colorido cheio de caminhos escondidos!",
                    colors: ["#c9f5e6", "#ffe6f2", "#a9d8bd", "#7fc58d"],
                    enemies: ["cherry", "cloud", "crystal"]
                },
                {
                    name: "Cidade dos Brinquedos",
                    season: "Fantasia",
                    description: "Brinquedos ganharam vida nesta cidade maluca!",
                    colors: ["#b9dfff", "#ffe0a8", "#8baed9", "#d98cae"],
                    enemies: ["candy", "star", "crab"]
                },
                {
                    name: "Lago das Sereias",
                    season: "Água",
                    description: "Atravessa um mundo aquático cheio de mistérios!",
                    colors: ["#9be9ef", "#d4faff", "#69b9c9", "#65b9b5"],
                    enemies: ["crab", "cloud", "crystal"]
                },
                {
                    name: "Vulcão de Cristal",
                    season: "Aventura",
                    description: "Cuidado com os caminhos quentes e as pedras preciosas!",
                    colors: ["#ffb39e", "#ffe0a8", "#c77d87", "#b65d62"],
                    enemies: ["cactus", "crystal", "shadow"]
                },
                {
                    name: "Labirinto de Espelhos",
                    season: "Mistério",
                    description: "Nem todos os caminhos são aquilo que parecem!",
                    colors: ["#c8d5ff", "#f0d7ff", "#969acb", "#8c83b5"],
                    enemies: ["shadow", "crystal", "star"]
                },
                {
                    name: "Floresta dos Cogumelos",
                    season: "Fantasia",
                    description: "Uma floresta gigante com plataformas escondidas!",
                    colors: ["#d4f0c2", "#ffe1d7", "#9ebd8a", "#a16d85"],
                    enemies: ["cherry", "cactus", "cloud"]
                },
                {
                    name: "Reino dos Doces Gelados",
                    season: "Inverno",
                    description: "Um mundo doce, escorregadio e cheio de surpresas!",
                    colors: ["#c7edff", "#fff0fa", "#a4cce5", "#e7b6dc"],
                    enemies: ["candy", "snowman", "penguin"]
                },
                {
                    name: "Céu dos Balões",
                    season: "Fantasia",
                    description: "Salta por plataformas suspensas nas nuvens!",
                    colors: ["#a9ddff", "#ffe5f3", "#9bb9e5", "#a9d6d1"],
                    enemies: ["cloud", "star", "cherry"]
                },
                {
                    name: "Gruta dos Diamantes",
                    season: "Cristal",
                    description: "Uma gruta brilhante com passagens estreitas!",
                    colors: ["#8dbbd7", "#d9caff", "#6486b2", "#597b9b"],
                    enemies: ["crystal", "shadow", "star"]
                },
                {
                    name: "Ilha dos Dragões",
                    season: "Aventura",
                    description: "Uma ilha misteriosa onde cada salto é importante!",
                    colors: ["#ffcfad", "#ffe5b5", "#bd967c", "#8d9c70"],
                    enemies: ["cactus", "crab", "shadow"]
                },
                {
                    name: "Relógio Encantado",
                    season: "Mistério",
                    description: "O tempo está a correr! Não percas o ritmo!",
                    colors: ["#d8c6ff", "#ffe3b5", "#9a85ba", "#9a779d"],
                    enemies: ["star", "shadow", "crystal"]
                },
                {
                    name: "Pântano Luminoso",
                    season: "Mistério",
                    description: "Luzes misteriosas escondem perigos pelo caminho!",
                    colors: ["#a5d5b6", "#d8e9ae", "#789b86", "#637e70"],
                    enemies: ["shadow", "cherry", "cactus"]
                },
                {
                    name: "Palácio das Nuvens",
                    season: "Fantasia",
                    description: "Um palácio nas alturas espera por Mila!",
                    colors: ["#d9eaff", "#fff0fa", "#b4c5e8", "#c5b4df"],
                    enemies: ["cloud", "star", "penguin"]
                },
                {
                    name: "Mina das Estrelas",
                    season: "Cristal",
                    description: "Uma mina profunda repleta de tesouros!",
                    colors: ["#45456f", "#c4a9ed", "#7772a5", "#655b8a"],
                    enemies: ["crystal", "star", "shadow"]
                },
                {
                    name: "Dimensão Neon",
                    season: "Secreto",
                    description: "Uma dimensão brilhante onde tudo pode acontecer!",
                    colors: ["#30134e", "#e65acb", "#7444a5", "#c43aaf"],
                    enemies: ["shadow", "star", "candy"]
                },
                {
                    name: "Ruínas da Lua",
                    season: "Mistério",
                    description: "Explora ruínas antigas sob a luz da lua!",
                    colors: ["#34385e", "#c4c9f4", "#72749e", "#74728e"],
                    enemies: ["shadow", "crystal", "cloud"]
                },
                {
                    name: "Templo das Fadas",
                    season: "Fantasia",
                    description: "Um templo mágico protegido por criaturas encantadas!",
                    colors: ["#e8caff", "#ffe4f2", "#b99acb", "#9c86bd"],
                    enemies: ["cherry", "star", "cloud"]
                },
                {
                    name: "Portal do Caos",
                    season: "Desafio",
                    description: "Um percurso imprevisível para as aventureiras mais corajosas!",
                    colors: ["#48335f", "#ff9fce", "#8b5c9e", "#754a85"],
                    enemies: ["shadow", "cactus", "crystal"]
                },
                {
                    name: "A Coroa Mágica",
                    season: "Final",
                    description: "A última aventura de Mila para conquistar a coroa mágica!",
                    colors: ["#39244f", "#ffd477", "#9a6baf", "#bd78a7"],
                    enemies: ["shadow", "crystal", "star"]
                }
            ];

            return worlds.map((world, index) => {
                const difficulty = index + 1;
                const worldWidth = 3000;

                const groundWidth = Math.max(350, 470 - difficulty * 5);
                const gap = Math.min(105, 55 + difficulty * 2.5);
                const platforms = [];

                let groundX = 0;

                // Caminho principal
                for (let i = 0; i < 6; i++) {
                    platforms.push({
                        x: groundX,
                        y: 510,
                        width: groundWidth,
                        height: 90
                    });

                    groundX += groundWidth + gap;
                }

                // Plataformas elevadas
                const platformWidth = Math.max(88, 135 - difficulty * 2);
                const heights = [420, 350, 405, 325, 390, 310, 400, 330, 380, 300];

                for (let i = 0; i < 10; i++) {
                    const segment = i % 5;
                    const x = 130 + segment * (groundWidth + gap) + (i >= 5 ? 90 : 0);

                    platforms.push({
                        x: Math.min(x, worldWidth - platformWidth - 30),
                        y: heights[i],
                        width: platformWidth,
                        height: 22
                    });
                }

                // Colecionáveis
                const collectibleTypes = ["star", "gift", "bell", "candy"];
                const collectibles = [];

                for (let i = 0; i < 10; i++) {
                    const platform = platforms[6 + i];

                    collectibles.push({
                        type: collectibleTypes[(i + index) % collectibleTypes.length],
                        x: platform.x + platform.width / 2,
                        y: platform.y - 40
                    });
                }

                // Inimigos
                const enemies = [];
                const enemyCount = Math.min(9, 3 + Math.floor(difficulty / 2));

                for (let i = 0; i < enemyCount; i++) {
                    const segment = i % 6;
                    const segmentStart = segment * (groundWidth + gap);

                    enemies.push({
                        type: world.enemies[i % world.enemies.length],
                        x: segmentStart + groundWidth * (0.45 + (i % 2) * 0.25),
                        y: 465
                    });
                }

                return {
                    name: world.name,
                    season: world.season,
                    description: world.description,
                    worldWidth,
                    worldHeight: 540,
                    background: {
                        sky: world.colors[0],
                        accent: world.colors[1],
                        mountain: world.colors[2],
                        ground: world.colors[3]
                    },
                    platforms,
                    collectibles,
                    enemies
                };
            });
        })()
    ],

    currentLevel: 0,

    getCurrent() {
        return this.data[this.currentLevel];
    },

    getLevel(index) {
        return this.data[index] || null;
    },

    getTotalLevels() {
        return this.data.length;
    },

    select(index) {
        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= this.data.length
        ) {
            return false;
        }

        this.currentLevel = index;
        return true;
    },

    load(index) {
        if (!this.select(index)) return null;

        const level = this.getCurrent();

        Collectibles.init();
        Enemies.init();

        level.collectibles.forEach(item => {
            Collectibles.create(item.type, item.x, item.y);
        });

        level.enemies.forEach(enemy => {
            Enemies.create(enemy.type, enemy.x, enemy.y);
        });

        return level;
    },

    getNextLevel() {
        if (this.currentLevel + 1 >= this.data.length) {
            return null;
        }

        return this.data[this.currentLevel + 1];
    }
};