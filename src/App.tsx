import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Components/Home";
import About from "./Components/About";
import Gallary from "./Components/Gallary";
import FAQs from "./Components/FAQs";
import Contact from "./Components/Contact";
import Services from "./Components/Services";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Gallary" element={<Gallary />} />
        <Route path="/FAQs" element={<FAQs />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Services" element={<Services />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;