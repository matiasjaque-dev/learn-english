import type { TopicCategory } from "@/app/features/grammar/types/grammar";

export type TopicOption = {
  id: TopicCategory;
  label: string;
};

/** Temáticas disponibles; agregar entradas aquí para ampliar el catálogo. */
export const TOPIC_OPTIONS: TopicOption[] = [
  { id: "tech", label: "Tech" },
  { id: "travel", label: "Viajes" },
  { id: "kids", label: "Infantil" },
  { id: "kitchen", label: "Cocina" },
];

export const getTopicLabel = (topic: TopicCategory): string => {
  const option = TOPIC_OPTIONS.find((t) => t.id === topic);
  return option?.label ?? topic;
};
