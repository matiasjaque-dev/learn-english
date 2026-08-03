import type { Story } from "@/app/features/guided-stories/types/story";

export const STORIES: Story[] = [
  {
    id: "professional-self-intro",
    title: "Professional Self-Introduction",
    description:
      "Practica presentarte como developer: stack, proyectos y fortalezas técnicas.",
    questions: [
      "Tell me your name and what tech stack you usually work with.",
      "What are you currently working on in your projects?",
      "What do you consider your main technical strength?",
    ],
  },
  {
    id: "hobbies-work-life",
    title: "Hobbies & Work-Life Balance",
    description:
      "Habla de tu tiempo libre, aprendizaje continuo y cómo desconectas del trabajo.",
    questions: [
      "What do you usually do in your free time?",
      "Do you have a favorite tech book, blog, or podcast? Why?",
      "How do you disconnect from work after a long coding day?",
    ],
  },
  {
    id: "family-background",
    title: "Family & Background",
    description:
      "Comparte tu origen, familia y cómo perciben tu carrera como developer.",
    questions: [
      "Tell me a bit about your family.",
      "Where are you from, and how would you describe that place?",
      "How does your family view your career as a software developer?",
    ],
  },
];
