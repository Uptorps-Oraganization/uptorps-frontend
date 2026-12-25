import { useGetQuizConfigData } from "@/api/requests/quizqueries";
import { useQuizConfigDisplayContext } from "@/contextproviders/QuizConfigDisplayProvider";
import { useQuizConfigSelectionContext } from "@/contextproviders/QuizConfigSelectionProvider";
import { quizConfigData } from "@/lib/data";
import type { QuizConfigType } from "@/typesnschemas/types/DataTypes";

export const useConfigItemChoiceData = () => {
  const { configQueryData, setselectedConfiguration, clearConfigQueryData } = useQuizConfigDisplayContext();

  const { data: quizConfigData } = useGetQuizConfigData();

  const quizConfigItemData = (() => {
    const { difficulty, level, programme } = configQueryData;

    if (difficulty && level && programme) {
      const refinedData = quizConfigData
        ?.find(({ difficulty: diff }) => diff === difficulty)
        ?.levels.find(({ level: lvl }) => lvl === level)
        ?.programmes.find(({ programme: prog }) => prog === programme)?.courses;

      return refinedData ?? [];
    }

    if (difficulty && level) {
      const refinedData = quizConfigData?.find(({ difficulty: diff }) => diff === difficulty)?.levels.find(({ level: lvl }) => lvl === level)?.programmes;

      return refinedData ?? [];
    }

    if (difficulty) {
      const refinedData = quizConfigData?.find(({ difficulty: diff }) => diff === difficulty)?.levels;
      return refinedData ?? [];
    }

    return quizConfigData;
  })();

  return { quizConfigItemData, configQueryData, clearConfigQueryData, setselectedConfiguration };
};

export const useConfigSelectChoiceData = (configType: QuizConfigType) => {
  const { selectedDifficulty, selectedLevel, selectedProgramme, setSelectedDifficulty, setSelectedLevel, setSelectedProgramme } = useQuizConfigSelectionContext();

  const selectionData = (() => {
    const refinedData = (value: string) => ({ label: value, value });

    if (configType === "difficulty") {
      return quizConfigData.map(({ difficulty }) => refinedData(difficulty));
    }

    const levelData = quizConfigData.find(({ difficulty }) => difficulty === selectedDifficulty)?.levels;
    const programmeData = levelData?.find(({ level }) => level === selectedLevel)?.programmes;
    const courseData = programmeData?.find(({ programme }) => programme === selectedProgramme)?.courses;

    if (configType === "level") {
      return levelData?.map(({ level }) => refinedData(level)) ?? [];
    }

    if (configType === "programme") {
      return programmeData?.map(({ programme }) => refinedData(programme)) ?? [];
    }

    if (configType === "course") {
      return courseData?.map((course) => refinedData(course)) ?? [];
    }
  })();

  return { selectionData, setSelectedDifficulty, setSelectedLevel, setSelectedProgramme };
};
