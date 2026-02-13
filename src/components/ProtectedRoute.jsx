import { Navigate } from "react-router-dom";
import { useQuiz } from "../hooks/useQuiz";

function ProtectedRoute({ children }) {
  const { user } = useQuiz();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
