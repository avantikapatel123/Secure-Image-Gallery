import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Gallery from "./Pages/Gallery";
import Favorite from "./Pages/Favorite";
import ImageDetail from "./Pages/ImageDetail";
import Login from "./Pages/Login";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/favorites" element={<Favorite />} />
          <Route path="/image/:id" element={<ImageDetail />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
