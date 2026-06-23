import type { GrammarItem } from "@/app/features/grammar/types/grammar";

export const mockGrammarVerbs: GrammarItem[] = [
  {
    id: "v1",
    term: "deploy",
    translation: "desplegar",
    kind: "verb",
    examples: {
      presentSimple: {
        question: "Do you deploy to production on Fridays?",
        positive: "We deploy to production on Fridays.",
        negative: "We don't deploy to production on Fridays.",
      },
      presentContinuous: {
        question: "Are you deploying the new feature now?",
        positive: "We are deploying the new feature now.",
        negative: "We are not deploying the new feature now.",
      },
      pastSimple: {
        question: "Did you deploy the hotfix yesterday?",
        positive: "We deployed the hotfix yesterday.",
        negative: "We didn't deploy the hotfix yesterday.",
      },
    },
  },
  {
    id: "v2",
    term: "refactor",
    translation: "refactorizar",
    kind: "verb",
    examples: {
      presentSimple: {
        question: "Do you refactor this module before adding features?",
        positive: "We refactor this module before adding features.",
        negative: "We don't refactor this module before adding features.",
      },
      presentContinuous: {
        question: "Are you refactoring the auth service?",
        positive: "We are refactoring the auth service.",
        negative: "We are not refactoring the auth service.",
      },
      pastSimple: {
        question: "Did you refactor the payment module last sprint?",
        positive: "We refactored the payment module last sprint.",
        negative: "We didn't refactor the payment module last sprint.",
      },
    },
  },
  {
    id: "v3",
    term: "debug",
    translation: "depurar",
    kind: "verb",
    examples: {
      presentSimple: {
        question: "Do you debug production issues often?",
        positive: "We debug production issues often.",
        negative: "We don't debug production issues often.",
      },
      presentContinuous: {
        question: "Are you debugging the memory leak?",
        positive: "We are debugging the memory leak.",
        negative: "We are not debugging the memory leak.",
      },
      pastSimple: {
        question: "Did you debug the error yesterday?",
        positive: "We debugged the error yesterday.",
        negative: "We didn't debug the error yesterday.",
      },
    },
  },
  {
    id: "v4",
    term: "merge",
    translation: "fusionar / integrar",
    kind: "verb",
    examples: {
      presentSimple: {
        question: "Do you merge to main every day?",
        positive: "We merge to main every day.",
        negative: "We don't merge to main every day.",
      },
      presentContinuous: {
        question: "Are you merging the feature branch now?",
        positive: "We are merging the feature branch now.",
        negative: "We are not merging the feature branch now.",
      },
      pastSimple: {
        question: "Did you merge the pull request yesterday?",
        positive: "We merged the pull request yesterday.",
        negative: "We didn't merge the pull request yesterday.",
      },
    },
  },
  {
    id: "v5",
    term: "compile",
    translation: "compilar",
    kind: "verb",
    examples: {
      presentSimple: {
        question: "Does the project compile without errors?",
        positive: "The project compiles without errors.",
        negative: "The project doesn't compile without errors.",
      },
      presentContinuous: {
        question: "Is the CI pipeline compiling the app now?",
        positive: "The CI pipeline is compiling the app now.",
        negative: "The CI pipeline is not compiling the app now.",
      },
      pastSimple: {
        question: "Did the build compile successfully last night?",
        positive: "The build compiled successfully last night.",
        negative: "The build didn't compile successfully last night.",
      },
    },
  },
];
