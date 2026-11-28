import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Preloader from "./components/Preloader";
import Header from "./components/Header";

import ProductShowcase from "./components/ProductShowcase/ProductShowcase";
import PantryPage from "./pages/Pantry/PantryPage";

const App = () => {
  return (
    <BrowserRouter>
      <Preloader />
      <Header />

      <Routes>
        <Route path="/" element={<ProductShowcase />} />
        
        <Route path="/pantry" element={<PantryPage />} />
        
      </Routes>
    </BrowserRouter>
  );
};

export default App;