import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../hooks/useQuiz";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const Login = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const {
    user,
    questions,
    isFinished,
    endTime,
    resetQuiz,
    setUser,
    startQuiz,
  } = useQuiz();

  const [currentTime] = useState(() => Date.now());
  const hasActiveSession =
    user &&
    questions.length > 0 &&
    !isFinished &&
    endTime &&
    endTime > currentTime;

  const handleStartNewQuiz = () => {
    resetQuiz();
    setUser({ name, email }); 
    startQuiz();
    navigate("/quiz"); 
  };

  const handleContinueQuiz = () => {
    navigate("/quiz"); 
  };

  const handleLogin = () => {
    let validationErrors = {};
    if (!name) validationErrors.name = "Nama tidak boleh kosong!";
    if (!email) validationErrors.email = "Email tidak boleh kosong!";
    else if (!/\S+@\S+\.\S+/.test(email))
      validationErrors.email = "Format email salah!";

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    handleStartNewQuiz();
  };

  return (
    <section className="m-8 flex flex-col lg:flex-row min-h-screen justify-center items-center">
      <div>
        <DotLottieReact
          className="w-[300px] md:w-[450px] 2xl:w-[600px]"
          src="/lottie/login.lottie"
          loop
          autoplay
        />
      </div>

      <div className="mt-10 md:mt-0">
        <h1 className="text-3xl md:text-4xl font-bold">
          Selamat Datang di <span className="text-purple-400">Doelingo!</span>
        </h1>
        <p className="text-sm text-gray-500 mb-5 mt-1">
          Uji wawasanmu dengan kuis interaktif yang menantang dan menyenangkan.
        </p>

        {hasActiveSession ? (
          <button
            onClick={handleContinueQuiz}
            className="bg-purple-500 cursor-pointer text-white py-2 px-4 rounded-xl"
          >
            Lanjutkan Kuis
          </button>
        ) : (
          <div>
            <div className="group">
              <label className="text-xs text-gray-400 ml-1">Nama Lengkap</label>
              <input
                type="text"
                className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all ${
                  errors.name
                    ? "border-red-400"
                    : "border-gray-100 focus:border-purple-500"
                }`}
                placeholder="Contoh: Mikel"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors({ ...errors, name: "" });
                }}
              />
              {errors.name && (
                <p className="text-red-500 text-[10px] ml-1 mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="group mt-2">
              <label className="text-xs text-gray-400 ml-1">Email</label>
              <input
                type="email"
                className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all ${
                  errors.email
                    ? "border-red-400"
                    : "border-gray-100 focus:border-purple-500"
                }`}
                placeholder="mikel@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: "" });
                }}
              />
              {errors.email && (
                <p className="text-red-500 text-[10px] ml-1 mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            <button
              className="bg-purple-400 px-4 py-2 rounded-md mt-5 md:mt-10 text-white cursor-pointer"
              onClick={handleLogin}
            >
              Mulai Kuis
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Login;
