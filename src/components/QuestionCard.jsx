function QuestionCard({ question, answers = [], onAnswer }) {
  if (!question) return null;

  return (
    <div className="border border-gray-200 px-4 md:px-8 py-10 rounded-2xl bg-white shadow-sm">
      <h2
        className="2xl:text-xl  font-bold text-gray-800 mb-8 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: question.question }}
      />
      <div className="space-y-4">
        {answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onAnswer(answer)}
            className="group w-full flex items-center justify-between p-4 border-2 border-gray-100 rounded-xl transition-all duration-200 hover:border-purple-100 hover:bg-purple-50 active:scale-[0.98]"
          >
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-purple-900 flex items-center justify-center transition-colors">
                <div className="w-3 h-3 rounded-full bg-transparent group-hover:bg-purple-900 transition-colors" />
              </div>
              <span
                className="text-gray-700 font-medium  transition-colors"
                dangerouslySetInnerHTML={{ __html: answer }}
              />
            </div>
            <span className="text-gray-300 group-hover:text-purple-500 opacity-0 group-hover:opacity-100 transition-all">
              →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
export default QuestionCard;
