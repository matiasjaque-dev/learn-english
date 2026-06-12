import type { FlashcardItem } from "@/app/features/vocabulary/types/flashcard";

export const mockFlashcards: FlashcardItem[] = [
  {
    id: "1",
    term: "deployment",
    translation: "despliegue",
    category: "DevOps",
    example: "We need a faster deployment pipeline.",
  },
  {
    id: "2",
    term: "refactor",
    translation: "refactorizar",
    category: "Development",
    example: "Let's refactor this module before adding new features.",
  },
  {
    id: "3",
    term: "throughput",
    translation: "rendimiento / capacidad de procesamiento",
    category: "Performance",
    example: "The API throughput dropped after the latest release.",
  },
  {
    id: "4",
    term: "rollback",
    translation: "reversión",
    category: "DevOps",
    example: "We had to rollback the production deployment.",
  },
  {
    id: "5",
    term: "scalability",
    translation: "escalabilidad",
    category: "Architecture",
    example: "Scalability is a key requirement for this microservice.",
  },
];
