import { useCallback, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Preloader from "./components/Preloader";
import Header from "./components/Header";
import ProductShowcase from "./components/ProductShowcase/ProductShowcase";
import PantryPage from "./pages/Pantry/PantryPage";
import ProductionPage from "./pages/Production/ProductionPage";
import ExperiencePage from "./pages/Experience/ExperiencePage";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <BrowserRouter>
      {isLoading && (
        <Preloader onComplete={handlePreloaderComplete} />
      )}

      <Header />

      <Routes>
        <Route path="/" element={<ProductShowcase />} />
        <Route path="/pantry" element={<PantryPage />} />
        <Route path="/production" element={<ProductionPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;