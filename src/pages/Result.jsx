import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../hooks/useQuiz";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { TbTargetArrow } from "react-icons/tb";
import { FaCheckSquare, FaBomb } from "react-icons/fa";

const Result = () => {
  const { questions, answers, user, resetQuiz, isFinished } = useQuiz();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/", { replace: true });
    }

    if (!isFinished) {
      navigate("/quiz", { replace: true });
    }
  }, [user, isFinished, navigate]);
  let correct = 0;

  questions.forEach((q, index) => {
    if (q.correct_answer === answers[index]) {
      correct++;
    }
  });

  const handleLogout = () => {
    resetQuiz();
    navigate("/", { replace: true });
  };

  return (
    <>
      <section className="m-8 md:mb-20">
        <div className="flex justify-center ">
          <DotLottieReact
            className="w-[800px]"
            src="/lottie/result.lottie"
            loop
            autoplay
          />
        </div>
        <h2 className="font-bold text-3xl md:text-4xl text-center text-purple-400">
          Kuis Selesai!
        </h2>

        <div className="flex items-center justify-center gap-3 mt-5">
          <div className="bg-purple-400 flex flex-col text-center text-sm w-[150px] px-1 py-0.5 rounded-xl ">
            <span className="text-white font-semibold">Jumlah Jawab</span>
            <span className="bg-white my-0.5 px-3 py-2 rounded-xl flex items-center justify-center gap-1 text-xl font-bold text-purple-400">
              {" "}
              <FaCheckSquare className="mt-0.5" />
              {answers.length}
            </span>
          </div>

          <div className="bg-[#78C841] flex flex-col text-center text-sm w-[150px] px-1 py-0.5 rounded-xl">
            <span className="text-white font-semibold">Jumlah Benar</span>
            <span className="bg-white my-0.5 px-3 py-2 rounded-xl flex items-center justify-center gap-1 text-xl font-bold text-[#78C841]">
              {" "}
              <TbTargetArrow className="mt-0.5" />
              {correct}
            </span>
          </div>

          <div className="bg-[#DA3D20] flex flex-col text-center text-sm w-[150px] px-1 py-0.5 rounded-xl">
            <span className="text-white font-semibold">Jumlah Salah</span>
            <span className="bg-white my-0.5 px-3 py-2 rounded-xl flex items-center justify-center gap-1 text-xl font-bold text-[#DA3D20]">
              {" "}
              <FaBomb className="mt-0.5" />
              {answers.length - correct}
            </span>
          </div>
        </div>

        <div className="flex justify-center w-full mt-6">
          <button
            className="px-4 py-2 rounded-xl bg-[#DA3D20] text-white font-bold cursor-pointer hover:bg-red-600 duration-300"
            onClick={handleLogout}
          >
            Keluar
          </button>
        </div>
      </section>
    </>
  );
};

export default Result;
