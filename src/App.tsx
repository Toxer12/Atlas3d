import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { ModelView } from "./pages/ModelView";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/model/:id" element={<ModelView />} />
      </Routes>
    </BrowserRouter>
  );
}
