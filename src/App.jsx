import { BrowserRouter } from "react-router-dom";
import { QuizProvider } from "./context/QuizProvider";
import Navbar from "./components/NavBar";
import AppRoutes from "./routes/AppRoute";

function App() {
  return (
    <QuizProvider>
      <BrowserRouter>
        <Navbar />
        <AppRoutes />
      </BrowserRouter>
    </QuizProvider>
  );
}

export default App;
