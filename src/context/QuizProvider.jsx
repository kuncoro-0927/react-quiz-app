import { QuizContext } from "./QuizContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const QuizProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage("user", null);
  const [questions, setQuestions] = useLocalStorage("questions", []);
  const [currentIndex, setCurrentIndex] = useLocalStorage("currentIndex", 0);
  const [answers, setAnswers] = useLocalStorage("answers", []);
  const [isFinished, setIsFinished] = useLocalStorage("isFinished", false);
  const [endTime, setEndTime] = useLocalStorage("endTime", null);

  const startQuiz = (duration = 60) => {
    const end = Date.now() + duration * 1000;
    setEndTime(end);
    setIsFinished(false);
  };

  const resetQuiz = () => {
    const keys = [
      "user",
      "questions",
      "currentIndex",
      "answers",
      "timeLeft",
      "endTime",
      "isFinished",
    ];
    keys.forEach((key) => localStorage.removeItem(key));

    setUser(null);
    setQuestions([]);
    setCurrentIndex(0);
    setAnswers([]);
    setEndTime(null);
    setIsFinished(false);
  };

  return (
    <QuizContext.Provider
      value={{
        user,
        setUser,
        questions,
        setQuestions,
        currentIndex,
        setCurrentIndex,
        answers,
        setAnswers,
        endTime,
        startQuiz,
        resetQuiz,
        isFinished,
        setIsFinished,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};
