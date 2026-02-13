import { useEffect, useRef } from "react";
import { useQuiz } from "../hooks/useQuiz";
import QuestionCard from "../components/QuestionCard";
import Timer from "../components/Timer";
import { useNavigate } from "react-router-dom";
import { fetchQuestions } from "../utils/api";
import DifficultyLevel from "../components/DifficultyLevel";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
const Quiz = () => {
  const navigate = useNavigate();
  const isLock = useRef(false);
  const {
    questions,
    setQuestions,
    currentIndex,
    setCurrentIndex,
    answers,
    setAnswers,
    user,
    setIsFinished,
  } = useQuiz();

  useEffect(() => {
    if (!user || questions.length > 0 || isLock.current) return;

    const getQuestions = async () => {
      isLock.current = true;
      try {
        const data = await fetchQuestions();
        setQuestions(data);
      } catch (error) {
        console.error(error);
        isLock.current = false;
      }
    };

    getQuestions();
  }, [user, setQuestions, questions.length]);

  useEffect(() => {
    if (questions.length > 0 && answers.length === questions.length) {
      navigate("/result");
    }
  }, [answers.length, questions.length, navigate]);

  const currentQuestion = questions[currentIndex];

  const answersList = currentQuestion
    ? [currentQuestion.correct_answer, ...currentQuestion.incorrect_answers]
    : [];

  const handleAnswer = (answer) => {
    setAnswers([...answers, answer]);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsFinished(true);
      navigate("/result");
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  if (!questions.length || !currentQuestion) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <DotLottieReact
          className="w-[300px] md:w-[500px]"
          src="/lottie/loader.lottie"
          loop
          autoplay
        />
        <p className="text-[#a6a6a6] mt-3 text-sm animate-pulse">
          Memuat Pertanyaan...
        </p>
      </div>
    );
  }

  return (
    <>
      <section className="m-8 md:mx-20 lg:mx-36">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            Kuis - Olahraga
          </h2>
          <Timer />
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
          <div
            className="bg-purple-400 h-2.5 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex items-center justify-between rounded-xl">
          <p className="font-medium text-gray-700 2xl:text-lg">
            Soal No. <span className="">{currentIndex + 1} dari {questions.length}</span>
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">
              Kesulitan:
            </span>

            <DifficultyLevel level={currentQuestion?.difficulty} />
          </div>
        </div>

        <div className="mt-5">
        
          <QuestionCard
            question={currentQuestion}
            answers={answersList}
            onAnswer={handleAnswer}
          />
        </div>
      </section>
    </>
  );
};

export default Quiz;
