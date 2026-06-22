import type { TenseId } from "@/app/features/grammar/types/grammar";

export type TenseOption = {
  id: TenseId;
  label: string;
};

export const TENSE_OPTIONS: TenseOption[] = [
  { id: "presentSimple", label: "Present Simple" },
  { id: "presentContinuous", label: "Present Continuous" },
  { id: "pastSimple", label: "Past Simple" },
];

export const getTenseLabel = (tenseId: TenseId): string => {
  const option = TENSE_OPTIONS.find((t) => t.id === tenseId);
  return option?.label ?? tenseId;
};
