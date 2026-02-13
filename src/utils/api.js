import axios from "axios";

const api = axios.create({
  baseURL: "https://opentdb.com",
  timeout: 10000,
});

export const fetchQuestions = async ({
  amount = 5,
  category = 28,
  difficulty = "medium",
  type = "multiple",
} = {}) => {

  const response = await api.get("/api.php", {
    params: {
      amount,
      category,
      difficulty,
      type,
    },
  });

  return response.data.results;
};

export default api;
