import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import PredictPage from "./pages/PredictPage";
import DashboardPage from "./pages/DashboardPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./styles/main.css";

function App() {
  return (
    <Router>
      <div className="app-shell">
        <div className="background-art" aria-hidden="true">
          <span className="art-shape shape1" />
          <span className="art-shape shape2" />
          <span className="art-shape shape3" />
          <span className="art-shape shape4" />
          <span className="art-dot dot1" />
          <span className="art-dot dot2" />
          <span className="art-dot dot3" />
          <span className="art-dot dot4" />
        </div>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/predict" element={<PredictPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
