import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./layout/MainPage/Landing";
import About from "./pages/About";
import Home from "./pages/Home";
import Academics from "./pages/Academics";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing acts as the layout wrapper */}
        <Route element={<Landing />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
         
        </Route>
      </Routes>
    </Router>
  );
}

export default App;