import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import MovieCard from "./components/MovieCard";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import MovieDetails from "./components/MovieDetails";
import Auth from "./components/Auth";
import { AuthProvider } from "./contexts/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <header>
          <NavBar />
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<MovieCard />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
