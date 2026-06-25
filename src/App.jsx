import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Login from "../src/components/login";
import Signup from "../src/components/sign";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;