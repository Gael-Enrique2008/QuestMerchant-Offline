export const isEnglish = () => typeof window !== "undefined" &&
      /^\/en(?:\/|$)/.test(window.location.pathname)

    export const t = (es, en) => isEnglish() ? en : es

    const words = {
      "Manuales": "Rulebooks", "Dados": "Dice", "Accesorios": "Accessories",
      "Miniaturas": "Miniatures", "Mapas": "Maps",
      "Manual del Jugador": "Player's Handbook",
      "Manual del Dungeon Master": "Dungeon Master's Guide",
      "Set de dados arcanos": "Arcane dice set",
      "Pantalla para Dungeon Master": "Dungeon Master screen",
      "Bolsa para dados": "Dice bag",
      "Miniatura de pícaro": "Rogue miniature",
      "Miniatura de dragón rojo": "Red dragon miniature",
      "Manual esencial con reglas para crear personajes y jugar aventuras de D&D.": "Essential rules for creating characters and playing D&D adventures.",
      "Guía para crear y dirigir campañas, encuentros y mundos de aventura.": "Guide to creating and running campaigns, encounters and adventure worlds.",
      "Set de dados poliédricos para partidas de juegos de rol.": "Polyhedral dice set for role-playing games.",
      "Pantalla para ocultar notas y organizar información durante la partida.": "Screen to hide notes and organize information during play.",
      "Bolsa para guardar y transportar dados y pequeños accesorios.": "Bag for storing and carrying dice and small accessories.",
      "Miniatura de aventurero pícaro para tus encuentros.": "Rogue adventurer miniature for your encounters.",
      "Miniatura de dragón rojo para encuentros y combates de campaña.": "Red dragon miniature for campaign encounters and combat.",
      "Estrella": "Star", "Hoja": "Leaf", "Rueda": "Wheel", "Fuego": "Fire",
      "Copo": "Snowflake", "Máscara": "Mask", "Rosa": "Rose"
    }

    export const translate = (value) => isEnglish() ? (words[value] ?? value) : value
    