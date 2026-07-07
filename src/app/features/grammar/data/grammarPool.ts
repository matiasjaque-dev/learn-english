import type { GrammarPoolEntry } from "@/app/features/grammar/types/grammar";

/**
 * Pool central de palabras y verbos.
 * Para ampliar: agregar objetos aquí sin tocar la lógica de sesión.
 */
export const GRAMMAR_POOL: GrammarPoolEntry[] = [
  // — Palabras · Tech (10) —
  { id: "w-tech-01", term: "server", translation: "servidor", kind: "word", topic: "tech" },
  { id: "w-tech-02", term: "database", translation: "base de datos", kind: "word", topic: "tech" },
  { id: "w-tech-03", term: "keyboard", translation: "teclado", kind: "word", topic: "tech" },
  { id: "w-tech-04", term: "monitor", translation: "monitor", kind: "word", topic: "tech" },
  { id: "w-tech-05", term: "software", translation: "software", kind: "word", topic: "tech" },
  { id: "w-tech-06", term: "network", translation: "red", kind: "word", topic: "tech" },
  { id: "w-tech-07", term: "password", translation: "contraseña", kind: "word", topic: "tech" },
  { id: "w-tech-08", term: "bug", translation: "error / bug", kind: "word", topic: "tech" },
  { id: "w-tech-09", term: "interface", translation: "interfaz", kind: "word", topic: "tech" },
  { id: "w-tech-10", term: "throughput", translation: "rendimiento / throughput", kind: "word", topic: "tech" },

  // — Palabras · Viajes (10) —
  { id: "w-travel-01", term: "airport", translation: "aeropuerto", kind: "word", topic: "travel" },
  { id: "w-travel-02", term: "passport", translation: "pasaporte", kind: "word", topic: "travel" },
  { id: "w-travel-03", term: "luggage", translation: "equipaje", kind: "word", topic: "travel" },
  { id: "w-travel-04", term: "ticket", translation: "boleto / billete", kind: "word", topic: "travel" },
  { id: "w-travel-05", term: "hotel", translation: "hotel", kind: "word", topic: "travel" },
  { id: "w-travel-06", term: "map", translation: "mapa", kind: "word", topic: "travel" },
  { id: "w-travel-07", term: "suitcase", translation: "maleta", kind: "word", topic: "travel" },
  { id: "w-travel-08", term: "flight", translation: "vuelo", kind: "word", topic: "travel" },
  { id: "w-travel-09", term: "tourist", translation: "turista", kind: "word", topic: "travel" },
  { id: "w-travel-10", term: "beach", translation: "playa", kind: "word", topic: "travel" },

  // — Palabras · Infantil (10) —
  { id: "w-kids-01", term: "toy", translation: "juguete", kind: "word", topic: "kids" },
  { id: "w-kids-02", term: "playground", translation: "patio de juegos", kind: "word", topic: "kids" },
  { id: "w-kids-03", term: "dinosaur", translation: "dinosaurio", kind: "word", topic: "kids" },
  { id: "w-kids-04", term: "balloon", translation: "globo", kind: "word", topic: "kids" },
  { id: "w-kids-05", term: "crayon", translation: "crayón", kind: "word", topic: "kids" },
  { id: "w-kids-06", term: "puzzle", translation: "rompecabezas", kind: "word", topic: "kids" },
  { id: "w-kids-07", term: "puppy", translation: "cachorro", kind: "word", topic: "kids" },
  { id: "w-kids-08", term: "bicycle", translation: "bicicleta", kind: "word", topic: "kids" },
  { id: "w-kids-09", term: "story", translation: "cuento / historia", kind: "word", topic: "kids" },
  { id: "w-kids-10", term: "friend", translation: "amigo / amiga", kind: "word", topic: "kids" },

  // — Palabras · Cocina (10) —
  { id: "w-kitchen-01", term: "apple", translation: "manzana", kind: "word", topic: "kitchen" },
  { id: "w-kitchen-02", term: "table", translation: "mesa", kind: "word", topic: "kitchen" },
  { id: "w-kitchen-03", term: "knife", translation: "cuchillo", kind: "word", topic: "kitchen" },
  { id: "w-kitchen-04", term: "recipe", translation: "receta", kind: "word", topic: "kitchen" },
  { id: "w-kitchen-05", term: "oven", translation: "horno", kind: "word", topic: "kitchen" },
  { id: "w-kitchen-06", term: "spoon", translation: "cuchara", kind: "word", topic: "kitchen" },
  { id: "w-kitchen-07", term: "bowl", translation: "tazón / bol", kind: "word", topic: "kitchen" },
  { id: "w-kitchen-08", term: "tomato", translation: "tomate", kind: "word", topic: "kitchen" },
  { id: "w-kitchen-09", term: "breakfast", translation: "desayuno", kind: "word", topic: "kitchen" },
  { id: "w-kitchen-10", term: "coffee", translation: "café", kind: "word", topic: "kitchen" },

  // — Verbos · Tech (10) —
  { id: "v-tech-01", term: "deploy", translation: "desplegar", kind: "verb", topic: "tech" },
  { id: "v-tech-02", term: "debug", translation: "depurar", kind: "verb", topic: "tech" },
  { id: "v-tech-03", term: "compile", translation: "compilar", kind: "verb", topic: "tech" },
  { id: "v-tech-04", term: "merge", translation: "fusionar / integrar", kind: "verb", topic: "tech" },
  { id: "v-tech-05", term: "install", translation: "instalar", kind: "verb", topic: "tech" },
  { id: "v-tech-06", term: "update", translation: "actualizar", kind: "verb", topic: "tech" },
  { id: "v-tech-07", term: "download", translation: "descargar", kind: "verb", topic: "tech" },
  { id: "v-tech-08", term: "upload", translation: "subir / cargar", kind: "verb", topic: "tech" },
  { id: "v-tech-09", term: "connect", translation: "conectar", kind: "verb", topic: "tech" },
  { id: "v-tech-10", term: "search", translation: "buscar", kind: "verb", topic: "tech" },

  // — Verbos · Viajes (10) —
  { id: "v-travel-01", term: "fly", translation: "volar", kind: "verb", topic: "travel" },
  { id: "v-travel-02", term: "pack", translation: "empacar", kind: "verb", topic: "travel" },
  { id: "v-travel-03", term: "visit", translation: "visitar", kind: "verb", topic: "travel" },
  { id: "v-travel-04", term: "explore", translation: "explorar", kind: "verb", topic: "travel" },
  { id: "v-travel-05", term: "book", translation: "reservar", kind: "verb", topic: "travel" },
  { id: "v-travel-06", term: "arrive", translation: "llegar", kind: "verb", topic: "travel" },
  { id: "v-travel-07", term: "depart", translation: "partir / salir", kind: "verb", topic: "travel" },
  { id: "v-travel-08", term: "navigate", translation: "navegar / orientarse", kind: "verb", topic: "travel" },
  { id: "v-travel-09", term: "rest", translation: "descansar", kind: "verb", topic: "travel" },
  { id: "v-travel-10", term: "photograph", translation: "fotografiar", kind: "verb", topic: "travel" },

  // — Verbos · Infantil (10) —
  { id: "v-kids-01", term: "play", translation: "jugar", kind: "verb", topic: "kids" },
  { id: "v-kids-02", term: "draw", translation: "dibujar", kind: "verb", topic: "kids" },
  { id: "v-kids-03", term: "sing", translation: "cantar", kind: "verb", topic: "kids" },
  { id: "v-kids-04", term: "dance", translation: "bailar", kind: "verb", topic: "kids" },
  { id: "v-kids-05", term: "jump", translation: "saltar", kind: "verb", topic: "kids" },
  { id: "v-kids-06", term: "laugh", translation: "reír", kind: "verb", topic: "kids" },
  { id: "v-kids-07", term: "share", translation: "compartir", kind: "verb", topic: "kids" },
  { id: "v-kids-08", term: "learn", translation: "aprender", kind: "verb", topic: "kids" },
  { id: "v-kids-09", term: "imagine", translation: "imaginar", kind: "verb", topic: "kids" },
  { id: "v-kids-10", term: "build", translation: "construir", kind: "verb", topic: "kids" },

  // — Verbos · Cocina (10) —
  { id: "v-kitchen-01", term: "cook", translation: "cocinar", kind: "verb", topic: "kitchen" },
  { id: "v-kitchen-02", term: "bake", translation: "hornear", kind: "verb", topic: "kitchen" },
  { id: "v-kitchen-03", term: "chop", translation: "picar / cortar", kind: "verb", topic: "kitchen" },
  { id: "v-kitchen-04", term: "boil", translation: "hervir", kind: "verb", topic: "kitchen" },
  { id: "v-kitchen-05", term: "fry", translation: "freír", kind: "verb", topic: "kitchen" },
  { id: "v-kitchen-06", term: "mix", translation: "mezclar", kind: "verb", topic: "kitchen" },
  { id: "v-kitchen-07", term: "taste", translation: "probar / degustar", kind: "verb", topic: "kitchen" },
  { id: "v-kitchen-08", term: "wash", translation: "lavar", kind: "verb", topic: "kitchen" },
  { id: "v-kitchen-09", term: "peel", translation: "pelar", kind: "verb", topic: "kitchen" },
  { id: "v-kitchen-10", term: "serve", translation: "servir", kind: "verb", topic: "kitchen" },
];

export const getPoolByKind = (
  kind: GrammarPoolEntry["kind"],
  topic: GrammarPoolEntry["topic"] | null,
): GrammarPoolEntry[] =>
  GRAMMAR_POOL.filter(
    (entry) =>
      entry.kind === kind && (topic === null || entry.topic === topic),
  );
