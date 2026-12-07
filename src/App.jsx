import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ThoughtsIndexPage from "./pages/ThoughtsIndexPage.jsx";
import ThoughtsPostPage from "./pages/ThoughtsPostPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<AboutPage />} />
        <Route path="/thoughts" element={<ThoughtsIndexPage />} />
        <Route path="/thoughts/:slug" element={<ThoughtsPostPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
