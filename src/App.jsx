import Navbar from "./Components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "../src/Pages/Home";  
import AboutUs from "./Pages/AboutUs";
import Footer from "./Components/Footer/Footer";

const App = () => {

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<AboutUs/>} />
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;