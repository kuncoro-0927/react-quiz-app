const DifficultyLevel = ({ level = "medium" }) => {
  const difficultyMap = {
    easy: 1,
    medium: 3,
    hard: 5
  };

  const activeDots = difficultyMap[level.toLowerCase()] || 0;

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full  transition-colors duration-300 
              ${index < activeDots ? 'bg-green-500 shadow-sm' : 'bg-gray-200'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default DifficultyLevel;