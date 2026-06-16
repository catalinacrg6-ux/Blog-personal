import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import About from "./pages/About"
import Blog from "./pages/Blog"
import Login from "./pages/Login"
import Admin from "./pages/Admin"

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route
          path="/blog"
          element={
            localStorage.getItem("user")
              ? <Blog />
              : <Login />
          }
        />

        <Route
          path="/admin"
          element={
            localStorage.getItem("user")
              ? <Admin />
              : <Login />
          }
        />

        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App