import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import FoodDetails from "./pages/FoodDetails";

function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/food:id" element={<FoodDetails />} />
        </Routes>
      </div>

    </BrowserRouter>

      <div>
        <h2>Out of BrowserRouter</h2>
      </div>
    </>
  );

}

export default App;