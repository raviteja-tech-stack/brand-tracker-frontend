import { HashRouter, Routes, Route } from "react-router-dom";
import Brands from "./pages/Brands";
import Dashboard from "./pages/Dashboard";
import Compare from "./pages/Compare";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Brands />} />
        <Route path="/brand/:brandId" element={<Dashboard />} />
        <Route path="/compare" element={<Compare />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
