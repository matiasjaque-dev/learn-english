import type { ExerciseMode } from "@/app/features/grammar/types/grammar";

export type ExerciseModeOption = {
  id: ExerciseMode;
  label: string;
};

export const EXERCISE_MODE_OPTIONS: ExerciseModeOption[] = [
  { id: "free", label: "Oración libre" },
  { id: "questionAnswer", label: "Pregunta-respuesta" },
  { id: "conversion", label: "Conversión" },
];

export const getExerciseModeLabel = (mode: ExerciseMode): string => {
  const option = EXERCISE_MODE_OPTIONS.find((m) => m.id === mode);
  return option?.label ?? mode;
};
