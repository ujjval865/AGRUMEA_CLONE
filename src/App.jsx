
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Preloader from "./components/Preloader";
import Header from "./components/Header";
import ProductShowcase from "./components/ProductShowcase/ProductShowcase";

const App = () => {
  return (
    <BrowserRouter>
    <Preloader />
    <Header />
  
    <Routes>
      <Route path="/" element={<ProductShowcase />} />
    </Routes>
  </BrowserRouter>
  );
};

export default App;
