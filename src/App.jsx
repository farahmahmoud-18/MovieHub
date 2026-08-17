import { Routes, Route } from "react-router-dom";
import Movies from "./pages/Movies/Movies";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Movies />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;